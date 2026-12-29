var Park3D=(()=>{var Qc=Object.defineProperty;var Pp=Object.getOwnPropertyDescriptor;var Lp=Object.getOwnPropertyNames;var Dp=Object.prototype.hasOwnProperty;var Np=(i,t)=>{for(var e in t)Qc(i,e,{get:t[e],enumerable:!0})},Up=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Lp(t))!Dp.call(i,s)&&s!==e&&Qc(i,s,{get:()=>t[s],enumerable:!(n=Pp(t,s))||n.enumerable});return i};var Fp=i=>Up(Qc({},"__esModule",{value:!0}),i);var ry={};Np(ry,{stadium:()=>sy});var Gf=0,kh=1,Vf=2;var la=1,Hf=2,to=3,ks=0,Tn=1,Le=2,rr=0,bs=1,yi=2,Gh=3,Vh=4,Wf=5;var or=100,Xf=101,qf=102,Yf=103,Zf=104,Jf=200,$f=201,Kf=202,Qf=203,Hh=204,Wh=205,jf=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,xl=0,_l=1,yl=2,Ur=3,Ml=4,vl=5,Sl=6,bl=7,Xh=0,ld=1,cd=2,ss=0,qh=1,Yh=2,Zh=3,ca=4,Jh=5,$h=6,Kh=7;var Qh=300,Ts=301,Gs=302,ha=303,ua=304,Rn=1e3,$i=1001,Tl=1002,Dn=1003,Ql=1004;var jh=1005;var oi=1006,hd=1007;var ar=1008;var ci=1009,tu=1010,eu=1011,eo=1012,jl=1013,zi=1014,li=1015,ki=1016,tc=1017,ec=1018,lr=1020,nu=35902,iu=35899,su=1021,ru=1022,Gi=1023,ji=1026,rs=1027,nc=1028,ic=1029,Vs=1030,sc=1031;var rc=1033,fa=33776,da=33777,pa=33778,ma=33779,oc=35840,ac=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37488,pc=37489,ga=37490,mc=37491,gc=37808,xc=37809,_c=37810,yc=37811,Mc=37812,vc=37813,Sc=37814,bc=37815,Tc=37816,wc=37817,Ac=37818,Ec=37819,Rc=37820,Cc=37821,Ic=36492,Pc=36494,Lc=36495,Dc=36283,Nc=36284,xa=36285,Uc=36286;var Ro=2300,wl=2301,ml=2302,Rh=2303,Ch=2400,Ih=2401,Ph=2402;var ud=3200;var Fc=0,fd=1,Vi="",Yn="srgb",Co="srgb-linear",Io="linear",gn="srgb";var gl=7680;var dd=519,pd=512,md=513,gd=514,ou=515,xd=516,_d=517,au=518,lu=519,cu=35044,_a=35048;var hu="300 es",bi=2e3,Fr=2001;function Op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bp.Float16Array=Float16Array);function zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){let i=Po("canvas");return i.style.display="block",i}var Ku={},Or=null;function Lo(...i){let t="THREE."+i.shift();Or?Or("log",t,...i):console.log(t,...i)}function Md(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qe(...i){i=Md(i);let t="THREE."+i.shift();if(Or)Or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xe(...i){i=Md(i);let t="THREE."+i.shift();if(Or)Or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ki(...i){let t=i.join(" ");t in Ku||(Ku[t]=!0,qe(...i))}function vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sd={[xl]:xl,[yl]:Sl,[Ml]:Ml,[Ur]:vl,[_l]:_l,[Sl]:yl,[bl]:bl,[vl]:Ur},ts=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jc=Math.PI/180,Do=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function on(i,t,e){return Math.max(t,Math.min(e,i))}function kp(i,t){return(i%t+t)%t}function th(i,t,e){return(1-e)*i+e*t}function Oc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Td(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var me=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=on(this.x,t.x,e.x),this.y=on(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=on(this.x,t,e),this.y=on(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==m){let g=l*u+c*d+h*m+f*v;g<0&&(u=-u,d=-d,m=-m,v=-v,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),R=Math.sin(y);p=Math.sin(p*y)/R,a=Math.sin(a*y)/R,l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+v*a}else{l=l*p+u*a,c=c*p+d*a,h=h*p+m*a,f=f*p+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(on(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=on(this.x,t.x,e.x),this.y=on(this.y,t.y,e.y),this.z=on(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=on(this.x,t,e),this.y=on(this.y,t,e),this.z=on(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eh.copy(this).projectOnVector(t),this.sub(eh)}reflect(t){return this.sub(eh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(on(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eh=new nt,Qu=new Gn,Ke=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],R=s[4],b=s[7],O=s[2],I=s[5],x=s[8];return r[0]=o*v+a*y+l*O,r[3]=o*g+a*R+l*I,r[6]=o*p+a*b+l*x,r[1]=c*v+h*y+f*O,r[4]=c*g+h*R+f*I,r[7]=c*p+h*b+f*x,r[2]=u*v+d*y+m*O,r[5]=u*g+d*R+m*I,r[8]=u*p+d*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return Ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return Ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nh=new Ke,ju=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let i={enabled:!0,workingColorSpace:Co,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gn&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gn&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Co]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:ju,fromXYZ:tf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:n,transfer:gn,toXYZ:ju,fromXYZ:tf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),i}var un=Gp();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,Al=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=Po("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Po("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var Hp=0,sh=new nt,ai=class i extends ts{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$i,s=$i,r=oi,o=ar,a=Gi,l=ci,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Hs(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Qh;ai.DEFAULT_ANISOTROPY=1;var An=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=on(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,b=(d+1)/2,O=(p+1)/2,I=(h+u)/4,x=(f+v)/4,E=(m+g)/4;return R>b&&R>O?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=I/n,r=x/n):b>O?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=I/s,r=E/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=x/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=on(this.x,t.x,e.x),this.y=on(this.y,t.y,e.y),this.z=on(this.z,t.z,e.z),this.w=on(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=on(this.x,t,e),this.y=on(this.y,t,e),this.z=on(this.z,t,e),this.w=on(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(on(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new An(0,0,t,e),this.scissorTest=!1,this.viewport=new An(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends El{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var We=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,v=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wp,t,Xp)}lookAt(t,e,n){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Rs.crossVectors(n,ui),Rs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Rs.crossVectors(n,ui)),Rs.normalize(),Na.crossVectors(ui,Rs),s[0]=Rs.x,s[4]=Na.x,s[8]=ui.x,s[1]=Rs.y,s[5]=Na.y,s[9]=ui.y,s[2]=Rs.z,s[6]=Na.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],R=n[7],b=n[11],O=n[15],I=s[0],x=s[4],E=s[8],Q=s[12],B=s[1],dt=s[5],yt=s[9],ft=s[13],Pt=s[2],mt=s[6],Tt=s[10],xt=s[14],qt=s[3],at=s[7],N=s[11],k=s[15];return r[0]=o*I+a*B+l*Pt+c*qt,r[4]=o*x+a*dt+l*mt+c*at,r[8]=o*E+a*yt+l*Tt+c*N,r[12]=o*Q+a*ft+l*xt+c*k,r[1]=h*I+f*B+u*Pt+d*qt,r[5]=h*x+f*dt+u*mt+d*at,r[9]=h*E+f*yt+u*Tt+d*N,r[13]=h*Q+f*ft+u*xt+d*k,r[2]=m*I+v*B+g*Pt+p*qt,r[6]=m*x+v*dt+g*mt+p*at,r[10]=m*E+v*yt+g*Tt+p*N,r[14]=m*Q+v*ft+g*xt+p*k,r[3]=y*I+R*B+b*Pt+O*qt,r[7]=y*x+R*dt+b*mt+O*at,r[11]=y*E+R*yt+b*Tt+O*N,r[15]=y*Q+R*ft+b*xt+O*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15],y=l*d-c*u,R=a*d-c*f,b=a*u-l*f,O=o*d-c*h,I=o*u-l*h,x=o*f-a*h;return e*(v*y-g*R+p*b)-n*(m*y-g*O+p*I)+s*(m*R-v*O+p*x)-r*(m*b-v*I+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=e*a-n*o,R=e*l-s*o,b=e*c-r*o,O=n*l-s*a,I=n*c-r*a,x=s*c-r*l,E=h*v-f*m,Q=h*g-u*m,B=h*p-d*m,dt=f*g-u*v,yt=f*p-d*v,ft=u*p-d*g,Pt=y*ft-R*yt+b*dt+O*B-I*Q+x*E;if(Pt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let mt=1/Pt;return t[0]=(a*ft-l*yt+c*dt)*mt,t[1]=(s*yt-n*ft-r*dt)*mt,t[2]=(v*x-g*I+p*O)*mt,t[3]=(u*I-f*x-d*O)*mt,t[4]=(l*B-o*ft-c*Q)*mt,t[5]=(e*ft-s*B+r*Q)*mt,t[6]=(g*b-m*x-p*R)*mt,t[7]=(h*x-u*b+d*R)*mt,t[8]=(o*yt-a*B+c*E)*mt,t[9]=(n*B-e*yt-r*E)*mt,t[10]=(m*I-v*b+p*y)*mt,t[11]=(f*b-h*I-d*y)*mt,t[12]=(a*Q-o*dt-l*E)*mt,t[13]=(e*dt-n*Q+s*E)*mt,t[14]=(v*R-m*O-g*y)*mt,t[15]=(h*O-f*R+u*y)*mt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,v=o*h,g=o*f,p=a*f,y=l*c,R=l*h,b=l*f,O=n.x,I=n.y,x=n.z;return s[0]=(1-(v+p))*O,s[1]=(d+b)*O,s[2]=(m-R)*O,s[3]=0,s[4]=(d-b)*I,s[5]=(1-(u+p))*I,s[6]=(g+y)*I,s[7]=0,s[8]=(m+R)*x,s[9]=(g-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let c=1/o,h=1/a,f=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=h,Li.elements[5]*=h,Li.elements[6]*=h,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,e.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=bi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===bi)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Fr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===bi)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Fr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xr=new nt,Li=new We,Wp=new nt(0,0,0),Xp=new nt(1,1,1),Rs=new nt,Na=new nt,ui=new nt,ef=new We,nf=new Gn,Fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-on(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(on(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ef.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ef,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nf.setFromEuler(this),this.setFromQuaternion(nf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qp=0,sf=new nt,_r=new Gn,ps=new We,Ua=new nt,mo=new nt,Yp=new nt,Zp=new Gn,rf=new nt(1,0,0),of=new nt(0,1,0),af=new nt(0,0,1),lf={type:"added"},Jp={type:"removed"},yr={type:"childadded",child:null},rh={type:"childremoved",child:null},oh=!0,ah=!0,On=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Fi,n=new Gn,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new Ke}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=oh,this.matrixWorldAutoUpdate=ah,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(rf,t)}rotateY(t){return this.rotateOnAxis(of,t)}rotateZ(t){return this.rotateOnAxis(af,t)}translateOnAxis(t,e){return sf.copy(t).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rf,t)}translateY(t){return this.translateOnAxis(of,t)}translateZ(t){return this.translateOnAxis(af,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(mo,Ua,this.up):ps.lookAt(Ua,mo,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(ps),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lf),yr.child=t,this.dispatchEvent(yr),yr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),rh.child=t,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lf),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,t,Yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ah=t}};On.DEFAULT_UP=new nt(0,1,0);var Fn=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($p)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},$s={h:0,s:0,l:0};function lh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var He=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,un.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=un.workingColorSpace){return this.r=t,this.g=e,this.b=n,un.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=un.workingColorSpace){if(t=kp(t,1),e=on(e,0,1),n=on(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=lh(o,r,t+1/3),this.g=lh(o,r,t),this.b=lh(o,r,t-1/3)}return un.colorSpaceToWorking(this,s),this}setStyle(t,e=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&qe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let n=wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return un.workingToColorSpace(Kn.copy(this),t),Math.round(on(Kn.r*255,0,255))*65536+Math.round(on(Kn.g*255,0,255))*256+Math.round(on(Kn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=un.workingColorSpace){un.workingToColorSpace(Kn.copy(this),e);let n=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=un.workingColorSpace){return un.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=Yn){un.workingToColorSpace(Kn.copy(this),t);let e=Kn.r,n=Kn.g,s=Kn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL($s),Di.s===0&&(Di.h=$s.h),$s.s===0&&($s.h=Di.h);let n=th(Di.h,$s.h,e),s=th(Di.s,$s.s,e),r=th(Di.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new He;He.NAMES=wd;var kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fo=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new nt,ms=new nt,ch=new nt,gs=new nt,Mr=new nt,vr=new nt,cf=new nt,hh=new nt,uh=new nt,fh=new nt,dh=new An,ph=new An,mh=new An,Gr=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ni.subVectors(s,e),ms.subVectors(n,e),ch.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(ms),l=Ni.dot(ch),c=ms.dot(ms),h=ms.dot(ch),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(o,gs.y),l.addScaledVector(a,gs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return dh.setScalar(0),ph.setScalar(0),mh.setScalar(0),dh.fromBufferAttribute(t,e),ph.fromBufferAttribute(t,n),mh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dh,r.x),o.addScaledVector(ph,r.y),o.addScaledVector(mh,r.z),o}static isFrontFacing(t,e,n,s){return Ni.subVectors(n,e),ms.subVectors(t,e),Ni.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ni.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),vr.subVectors(r,n),hh.subVectors(t,n);let l=Mr.dot(hh),c=vr.dot(hh);if(l<=0&&c<=0)return e.copy(n);uh.subVectors(t,s);let h=Mr.dot(uh),f=vr.dot(uh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Mr,o);fh.subVectors(t,r);let d=Mr.dot(fh),m=vr.dot(fh);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(vr,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return cf.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(cf,a);let p=1/(g+v+u);return o=v*p,a=u*p,e.copy(n).addScaledVector(Mr,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(go),Oa.subVectors(this.max,go),Sr.subVectors(t.a,go),br.subVectors(t.b,go),Tr.subVectors(t.c,go),!gh(Kp,Sr,br,Tr,Oa)))return!1;Cs.subVectors(br,Sr),Is.subVectors(Tr,br),Ks.subVectors(Sr,Tr);let e=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-Ks.z,Ks.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,Ks.z,0,-Ks.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-Ks.y,Ks.x,0];return gh(e,Sr,br,Tr,Oa)?(Ba.crossVectors(Cs,Is),e=[Ba.x,Ba.y,Ba.z],gh(e,Sr,br,Tr,Oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ui=new nt,Fa=new mi,Sr=new nt,br=new nt,Tr=new nt,Cs=new nt,Is=new nt,Ks=new nt,go=new nt,Oa=new nt,Ba=new nt,Qs=new nt,Kp=[1,0,0,0,1,0,0,0,1];function gh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qs.fromArray(i,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zn=new nt,za=new me,Qp=0,wn=class extends ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix3(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Td(t,this.array)}};var Vr=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ve=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},jp=new mi,xo=new nt,xh=new nt,es=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xo.subVectors(t,this.center);let e=xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xo.copy(t.center).add(xh)),this.expandByPoint(xo.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tm=0,Si=new We,_h=new On,wr=new nt,fi=new mi,_o=new mi,Zi=new nt,ka=new nt,Ga=new nt,hn=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?Hr:Vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return _h.lookAt(t),_h.updateMatrix(),this.applyMatrix4(_h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(ka.addVectors(this.boundingBox.min,fi.min),Ga.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(ka.addVectors(fi.min,_o.min),Ga.addVectors(fi.max,_o.max),fi.expandByPoint(ka),fi.expandByPoint(Ga)):(fi.expandByPoint(_o.min),fi.expandByPoint(_o.max))}fi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Zi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Zi.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(t,c),Zi.add(wr)),s=Math.max(s,n.distanceToSquared(Zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)a[Q]=new nt,l[Q]=new nt;let h=new nt,f=new nt,u=new nt,d=new me,m=new me,v=new me,g=new nt,p=new nt;function y(Q,B,dt){c[Q]=c[B]=c[dt]=1,h.fromBufferAttribute(n,Q),f.fromBufferAttribute(n,B),u.fromBufferAttribute(n,dt),d.fromBufferAttribute(r,Q),m.fromBufferAttribute(r,B),v.fromBufferAttribute(r,dt),f.sub(h),u.sub(h),m.sub(d),v.sub(d);let yt=1/(m.x*v.y-v.x*m.y);isFinite(yt)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(yt),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(yt),a[Q].add(g),a[B].add(g),a[dt].add(g),l[Q].add(p),l[B].add(p),l[dt].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let Q=0,B=R.length;Q<B;++Q){let dt=R[Q],yt=dt.start,ft=dt.count;for(let Pt=yt,mt=Math.min(t.count,yt+ft);Pt<mt;Pt+=3)y(t.getX(Pt+0),t.getX(Pt+1),t.getX(Pt+2))}let b=new nt,O=new nt,I=new nt,x=new nt;function E(Q){I.fromBufferAttribute(s,Q),x.copy(I);let B=a[Q];b.copy(B),b.sub(I.multiplyScalar(I.dot(B))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),O.crossVectors(x,B);let yt=O.dot(l[Q])<0?-1:1;o.setXYZW(Q,b.x,b.y,b.z,yt)}for(let Q=0,B=n.count;Q<B;++Q)c[Q]&&E(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new nt,r=new nt,o=new nt,a=new nt,l=new nt,c=new nt,h=new nt,f=new nt;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zi.fromBufferAttribute(t,e),Zi.normalize(),t.setXYZ(e,Zi.x,Zi.y,Zi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new wn(u,h,f)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=Hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=hf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ri=new nt,Wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Td(t,this.data.array)}},yh=new nt,em=new nt,nm=new Ke,di=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yh.subVectors(n,e).cross(em.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nm.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},im=0,Oi=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=bs,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Wh,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new He().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ms=class extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ar,yo=new nt,Er=new nt,Rr=new nt,Cr=new me,Mo=new me,Ad=new We,Va=new nt,vo=new nt,Ha=new nt,uf=new me,Mh=new me,ff=new me,Ls=class extends On{constructor(t=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new hn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Oo(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new Wr(n,3,0,!1)),Ar.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new me(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),Ad.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Wa(Va.set(-.5,-.5,0),Rr,o,Er,s,r),Wa(vo.set(.5,-.5,0),Rr,o,Er,s,r),Wa(Ha.set(.5,.5,0),Rr,o,Er,s,r),uf.set(0,0),Mh.set(1,0),ff.set(1,1);let a=t.ray.intersectTriangle(Va,vo,Ha,!1,yo);if(a===null&&(Wa(vo.set(-.5,.5,0),Rr,o,Er,s,r),Mh.set(0,1),a=t.ray.intersectTriangle(Va,Ha,vo,!1,yo),a===null))return;let l=t.ray.origin.distanceTo(yo);l<t.near||l>t.far||e.push({distance:l,point:yo.clone(),uv:Gr.getInterpolation(yo,Va,vo,Ha,uf,Mh,ff,new me),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Wa(i,t,e,n,s,r){Cr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Mo.x=r*Cr.x-s*Cr.y,Mo.y=s*Cr.x+r*Cr.y):Mo.copy(Cr),i.copy(t),i.x+=Mo.x,i.y+=Mo.y,i.applyMatrix4(Ad)}var _s=new nt,vh=new nt,Xa=new nt,qa=new nt,Xr=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vh.copy(t).add(e).multiplyScalar(.5),Xa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(vh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xa),a=qa.dot(this.direction),l=-qa.dot(Xa),c=qa.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vh).addScaledVector(Xa,u),d}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,m=e.x-o.x,v=e.y-o.y,g=e.z-o.z,p=n.x-o.x,y=n.y-o.y,R=n.z-o.z,b=Math.abs(l),O=Math.abs(c),I=Math.abs(h),x,E,Q,B,dt,yt,ft,Pt,mt,Tt,xt,qt;if(b>=O&&b>=I?(Q=l,yt=f,mt=m,qt=p,l>=0?(x=c,E=h,B=u,dt=d,ft=v,Pt=g,Tt=y,xt=R):(x=h,E=c,B=d,dt=u,ft=g,Pt=v,Tt=R,xt=y)):O>=I?(Q=c,yt=u,mt=v,qt=y,c>=0?(x=h,E=l,B=d,dt=f,ft=g,Pt=m,Tt=R,xt=p):(x=l,E=h,B=f,dt=d,ft=m,Pt=g,Tt=p,xt=R)):(Q=h,yt=d,mt=g,qt=R,h>=0?(x=l,E=c,B=f,dt=u,ft=m,Pt=v,Tt=p,xt=y):(x=c,E=l,B=u,dt=f,ft=v,Pt=m,Tt=y,xt=p)),Q===0)return null;let at=x/Q,N=E/Q,k=1/Q,ot=B-at*yt,F=dt-N*yt,L=ft-at*mt,_=Pt-N*mt,A=Tt-at*qt,M=xt-N*qt,P=A*_-M*L,C=ot*M-F*A,W=L*F-_*ot;if(s){if(P<0||C<0||W<0)return null}else if((P<0||C<0||W<0)&&(P>0||C>0||W>0))return null;let V=P+C+W;if(V===0)return null;let H=k*(P*yt+C*mt+W*qt);return(V>0?H<0:H>0)?null:this.at(H/V,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},df=new We,js=new Xr,Ya=new es,pf=new nt,Za=new nt,Ja=new nt,$a=new nt,mf=new nt,gf=new nt,xf=new nt,Ka=new me,Qa=new me,ja=new me,Sh=new An,tl=new An,_f=new nt,el=new nt,Oe=class extends On{constructor(t=new hn,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){tl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Sh.fromBufferAttribute(o[c],e),a?tl.addScaledVector(Sh,f):tl.addScaledVector(Sh.sub(n),f))}n.add(tl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),js.copy(t.ray).recast(t.near),!(Ya.containsPoint(js.origin)===!1&&(js.intersectSphere(Ya,pf)===null||js.origin.distanceToSquared(pf)>(t.far-t.near)**2))&&(df.copy(r).invert(),js.copy(t.ray).applyMatrix4(df),!(n.boundingBox!==null&&js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),R=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,O=R;b<O;b+=3){let I=a.getX(b),x=a.getX(b+1),E=a.getX(b+2);s=nl(this,p,t,n,c,h,f,I,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=a.getX(g),R=a.getX(g+1),b=a.getX(g+2);s=nl(this,o,t,n,c,h,f,y,R,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),R=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,O=R;b<O;b+=3){let I=b,x=b+1,E=b+2;s=nl(this,p,t,n,c,h,f,I,x,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=g,R=g+1,b=g+2;s=nl(this,o,t,n,c,h,f,y,R,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function sm(i,t,e,n,s,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ks,a),l===null)return null;el.copy(a),el.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(el);return c<e.near||c>e.far?null:{distance:c,point:el.clone(),object:i}}function nl(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Za),i.getVertexAttribute("position",l,Ja),i.getVertexAttribute("position",c,$a);let h=sm(i,t,e,n,Za,Ja,$a,_f);if(h){let f=new nt;Gr.getBarycoord(_f,Za,Ja,$a,f),s&&(i.getVertexAttribute("uv",a,Ka),i.getVertexAttribute("uv",l,Qa),i.getVertexAttribute("uv",c,ja),h.uv=new me().addScaledVector(Ka,f.x).addScaledVector(Qa,f.y).addScaledVector(ja,f.z)),r&&(i.getVertexAttribute("uv1",a,Ka),i.getVertexAttribute("uv1",l,Qa),i.getVertexAttribute("uv1",c,ja),h.uv1=new me().addScaledVector(Ka,f.x).addScaledVector(Qa,f.y).addScaledVector(ja,f.z)),o&&(i.getVertexAttribute("normal",a,mf),i.getVertexAttribute("normal",l,gf),i.getVertexAttribute("normal",c,xf),h.normal=new nt().addScaledVector(mf,f.x).addScaledVector(gf,f.y).addScaledVector(xf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new nt,materialIndex:0};Gr.getNormal(Za,Ja,$a,u.normal),h.face=u,h.barycoord=f}return h}var Bo=class extends ai{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Dn,h=Dn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends wn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new We,yf=new We,il=[],Mf=new mi,rm=new We,So=new Oe,bo=new es,jn=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Mf.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Mf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),bo.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),yf.multiplyMatrices(n,Ir),So.matrixWorld=yf,So.raycast(t,il);for(let o=0,a=il.length;o<a;o++){let l=il[o];l.instanceId=r,l.object=this,e.push(l)}il.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(s*this.count),s,this.count,nc,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tr=new es,om=new me(.5,.5),sl=new nt,Ds=class{constructor(t=new di,e=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],y=r[12],R=r[13],b=r[14],O=r[15];if(s[0].setComponents(c-o,d-h,p-m,O-y).normalize(),s[1].setComponents(c+o,d+h,p+m,O+y).normalize(),s[2].setComponents(c+a,d+f,p+v,O+R).normalize(),s[3].setComponents(c-a,d-f,p-v,O-R).normalize(),n)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,d-u,p-g,O-b).normalize();else if(s[4].setComponents(c-l,d-u,p-g,O-b).normalize(),e===bi)s[5].setComponents(c+l,d+u,p+g,O+b).normalize();else if(e===Fr)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=om.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vf=new We,Cl=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(vf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yr=class extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Il=new nt,Pl=new nt,Sf=new We,To=new Xr,rl=new es,bh=new nt,bf=new nt,Ll=class extends On{constructor(t=new hn,e=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Il.fromBufferAttribute(e,s-1),Pl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Il.distanceTo(Pl);t.setAttribute("lineDistance",new Ve(n,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;Sf.copy(s).invert(),To.copy(t.ray).applyMatrix4(Sf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){let p=h.getX(v),y=h.getX(v+1),R=ol(this,t,To,l,p,y,v);R&&e.push(R)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=ol(this,t,To,l,v,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=c){let p=ol(this,t,To,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=ol(this,t,To,l,m-1,d,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ol(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Il.fromBufferAttribute(a,s),Pl.fromBufferAttribute(a,r),e.distanceSqToSegment(Il,Pl,bh,bf)>n)return;bh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bh);if(!(c<t.near||c>t.far))return{distance:c,point:bf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Tf=new nt,wf=new nt,zo=class extends Ll{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Tf.fromBufferAttribute(e,s),wf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tf.distanceTo(wf);t.setAttribute("lineDistance",new Ve(n,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bi=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Af=new We,Lh=new Xr,al=new es,ll=new nt,ns=class extends On{constructor(t=new hn,e=new Bi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;Af.copy(s).invert(),Lh.copy(t.ray).applyMatrix4(Af);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,v=d;m<v;m++){let g=c.getX(m);ll.fromBufferAttribute(f,g),Ef(ll,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,v=d;m<v;m++)ll.fromBufferAttribute(f,m),Ef(ll,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ef(i,t,e,n,s,r,o){let a=Lh.distanceSqToPoint(i);if(a<e){let l=new nt;Lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ko=class extends ai{constructor(t=[],e=Ts,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zr=class extends ai{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends ai{constructor(t,e,n=zi,s,r,o,a=Dn,l=Dn,c,h=ji,f=1){if(h!==ji&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends vs{constructor(t,e=zi,n=Ts,s,r,o=Dn,a=Dn,l,c=ji){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vo=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends hn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(f,2));function m(v,g,p,y,R,b,O,I,x,E,Q){let B=b/x,dt=O/E,yt=b/2,ft=O/2,Pt=I/2,mt=x+1,Tt=E+1,xt=0,qt=0,at=new nt;for(let N=0;N<Tt;N++){let k=N*dt-ft;for(let ot=0;ot<mt;ot++){let F=ot*B-yt;at[v]=F*y,at[g]=k*R,at[p]=Pt,c.push(at.x,at.y,at.z),at[v]=0,at[g]=0,at[p]=I>0?1:-1,h.push(at.x,at.y,at.z),f.push(ot/x),f.push(1-N/E),xt+=1}}for(let N=0;N<E;N++)for(let k=0;k<x;k++){let ot=u+k+mt*N,F=u+k+mt*(N+1),L=u+(k+1)+mt*(N+1),_=u+(k+1)+mt*N;l.push(ot,F,_),l.push(F,L,_),qt+=6}a.addGroup(d,qt,Q),d+=qt,u+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ns=class i extends hn{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,m=n*2+r,v=s+1,g=new nt,p=new nt;for(let y=0;y<=m;y++){let R=0,b=0,O=0,I=0;if(y<=n){let Q=y/n,B=Q*Math.PI/2;b=-h-t*Math.cos(B),O=t*Math.sin(B),I=-t*Math.cos(B),R=Q*f}else if(y<=n+r){let Q=(y-n)/r;b=-h+Q*e,O=t,I=0,R=f+Q*u}else{let Q=(y-n-r)/n,B=Q*Math.PI/2;b=h+t*Math.sin(B),O=t*Math.cos(B),I=t*Math.sin(B),R=f+u+Q*f}let x=Math.max(0,Math.min(1,R/d)),E=0;y===0?E=-.5/s:y===m&&(E=.5/s);for(let Q=0;Q<=s;Q++){let B=Q/s,dt=B*Math.PI*2,yt=Math.sin(dt),ft=Math.cos(dt);p.x=-O*ft,p.y=b,p.z=O*yt,a.push(p.x,p.y,p.z),g.set(-O*ft,I,O*yt),g.normalize(),l.push(g.x,g.y,g.z),c.push(B+E,x)}if(y>0){let Q=(y-1)*v;for(let B=0;B<s;B++){let dt=Q+B,yt=Q+B+1,ft=y*v+B,Pt=y*v+B+1;o.push(dt,yt,ft),o.push(yt,Pt,ft)}}}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},is=class i extends hn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new nt,h=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class i extends hn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,v=[],g=n/2,p=0;y(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function y(){let b=new nt,O=new nt,I=0,x=(e-t)/n;for(let E=0;E<=r;E++){let Q=[],B=E/r,dt=B*(e-t)+t;for(let yt=0;yt<=s;yt++){let ft=yt/s,Pt=ft*l+a,mt=Math.sin(Pt),Tt=Math.cos(Pt);O.x=dt*mt,O.y=-B*n+g,O.z=dt*Tt,f.push(O.x,O.y,O.z),b.set(mt,x,Tt).normalize(),u.push(b.x,b.y,b.z),d.push(ft,1-B),Q.push(m++)}v.push(Q)}for(let E=0;E<s;E++)for(let Q=0;Q<r;Q++){let B=v[Q][E],dt=v[Q+1][E],yt=v[Q+1][E+1],ft=v[Q][E+1];(t>0||Q!==0)&&(h.push(B,dt,ft),I+=3),(e>0||Q!==r-1)&&(h.push(dt,yt,ft),I+=3)}c.addGroup(p,I,0),p+=I}function R(b){let O=m,I=new me,x=new nt,E=0,Q=b===!0?t:e,B=b===!0?1:-1;for(let yt=1;yt<=s;yt++)f.push(0,g*B,0),u.push(0,B,0),d.push(.5,.5),m++;let dt=m;for(let yt=0;yt<=s;yt++){let Pt=yt/s*l+a,mt=Math.cos(Pt),Tt=Math.sin(Pt);x.x=Q*Tt,x.y=g*B,x.z=Q*mt,f.push(x.x,x.y,x.z),u.push(0,B,0),I.x=mt*.5+.5,I.y=Tt*.5*B+.5,d.push(I.x,I.y),m++}for(let yt=0;yt<s;yt++){let ft=O+yt,Pt=dt+yt;b===!0?h.push(Pt,Pt+1,ft):h.push(Pt+1,Pt,ft),E+=3}c.addGroup(p,E,b===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},er=class i extends ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ho=class i extends hn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let R=new nt,b=new nt,O=new nt;for(let I=0;I<e.length;I+=3)d(e[I+0],R),d(e[I+1],b),d(e[I+2],O),l(R,b,O,y)}function l(y,R,b,O){let I=O+1,x=[];for(let E=0;E<=I;E++){x[E]=[];let Q=y.clone().lerp(b,E/I),B=R.clone().lerp(b,E/I),dt=I-E;for(let yt=0;yt<=dt;yt++)yt===0&&E===I?x[E][yt]=Q:x[E][yt]=Q.clone().lerp(B,yt/dt)}for(let E=0;E<I;E++)for(let Q=0;Q<2*(I-E)-1;Q++){let B=Math.floor(Q/2);Q%2===0?(u(x[E][B+1]),u(x[E+1][B]),u(x[E][B])):(u(x[E][B+1]),u(x[E+1][B+1]),u(x[E+1][B]))}}function c(y){let R=new nt;for(let b=0;b<r.length;b+=3)R.x=r[b+0],R.y=r[b+1],R.z=r[b+2],R.normalize().multiplyScalar(y),r[b+0]=R.x,r[b+1]=R.y,r[b+2]=R.z}function h(){let y=new nt;for(let R=0;R<r.length;R+=3){y.x=r[R+0],y.y=r[R+1],y.z=r[R+2];let b=g(y)/2/Math.PI+.5,O=p(y)/Math.PI+.5;o.push(b,1-O)}m(),f()}function f(){for(let y=0;y<o.length;y+=6){let R=o[y+0],b=o[y+2],O=o[y+4],I=Math.max(R,b,O),x=Math.min(R,b,O);I>.9&&x<.1&&(R<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),O<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,R){let b=y*3;R.x=t[b+0],R.y=t[b+1],R.z=t[b+2]}function m(){let y=new nt,R=new nt,b=new nt,O=new nt,I=new me,x=new me,E=new me;for(let Q=0,B=0;Q<r.length;Q+=9,B+=6){y.set(r[Q+0],r[Q+1],r[Q+2]),R.set(r[Q+3],r[Q+4],r[Q+5]),b.set(r[Q+6],r[Q+7],r[Q+8]),I.set(o[B+0],o[B+1]),x.set(o[B+2],o[B+3]),E.set(o[B+4],o[B+5]),O.copy(y).add(R).add(b).divideScalar(3);let dt=g(O);v(I,B+0,y,dt),v(x,B+2,R,dt),v(E,B+4,b,dt)}}function v(y,R,b,O){O<0&&y.x===1&&(o[R]=y.x-1),b.x===0&&b.z===0&&(o[R]=O/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},gi=class i extends Ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new me:new nt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,s=[],r=[],o=[],a=new nt,l=new We;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new nt)}r[0]=new nt,o[0]=new nt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(on(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(on(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Jr=class extends xi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new me){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dl=class extends Jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Rf=new nt,Cf=new nt,Th=new uu,wh=new uu,Ah=new uu,Ss=class extends xi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new nt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Cf.subVectors(s[0],s[1]).add(s[0]),c=Cf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Rf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Th.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,g),wh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,g),Ah.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ah.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Th.calc(l),wh.calc(l),Ah.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function If(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function am(i,t){let e=1-i;return e*e*t}function lm(i,t){return 2*(1-i)*i*t}function cm(i,t){return i*i*t}function Ao(i,t,e,n){return am(i,t)+lm(i,e)+cm(i,n)}function hm(i,t){let e=1-i;return e*e*e*t}function um(i,t){let e=1-i;return 3*e*e*i*t}function fm(i,t){return 3*(1-i)*i*i*t}function dm(i,t){return i*i*i*t}function Eo(i,t,e,n,s){return hm(i,t)+um(i,e)+fm(i,n)+dm(i,s)}var Wo=class extends xi{constructor(t=new me,e=new me,n=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new me){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Nl=class extends xi{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(t,s.x,r.x,o.x,a.x),Eo(t,s.y,r.y,o.y,a.y),Eo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends xi{constructor(t=new me,e=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new me){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new me){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ul=class extends xi{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends xi{constructor(t=new me,e=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new me){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends xi{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y),Ao(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new me){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(If(a,l.x,c.x,h.x,f.x),If(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new me().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Ss,CubicBezierCurve:Wo,CubicBezierCurve3:Nl,EllipseCurve:Jr,LineCurve:Xo,LineCurve3:Ul,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Yo,SplineCurve:Zo}),Ol=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jo=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new me,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xo(this.currentPoint.clone(),new me(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qo(this.currentPoint.clone(),new me(t,e),new me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Wo(this.currentPoint.clone(),new me(t,e),new me(n,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Jr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Us=class extends Jo{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jo().fromJSON(s))}return this}};function pm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ed(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=ym(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return $o(r,o,e,a,l,c,0),o}function Ed(i,t,e,n,s){let r;if(s===Im(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Pf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Pf(o/n|0,i[o],i[o+1],r);return r&&$r(r,r.next)&&(Qo(r),r=r.next),r}function nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($r(e,e.next)||Ln(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Tm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gm(i,n,s,r):mm(i)){t.push(l.i,i.i,c.i),Qo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=xm(nr(i),t),$o(i,t,e,n,s,r,2)):o===2&&_m(i,t,e,n,s,r):$o(nr(i),t,e,n,s,r,1);break}}}function mm(i){let t=i.prev,e=i,n=i.next;if(Ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&wo(s,a,r,l,o,c,m.x,m.y)&&Ln(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function gm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),v=Math.max(a,l,c),g=Math.max(h,f,u),p=Dh(d,m,t,e,n),y=Dh(v,g,t,e,n),R=i.prevZ,b=i.nextZ;for(;R&&R.z>=p&&b&&b.z<=y;){if(R.x>=d&&R.x<=v&&R.y>=m&&R.y<=g&&R!==s&&R!==o&&wo(a,h,l,f,c,u,R.x,R.y)&&Ln(R.prev,R,R.next)>=0||(R=R.prevZ,b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&wo(a,h,l,f,c,u,b.x,b.y)&&Ln(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;R&&R.z>=p;){if(R.x>=d&&R.x<=v&&R.y>=m&&R.y<=g&&R!==s&&R!==o&&wo(a,h,l,f,c,u,R.x,R.y)&&Ln(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==o&&wo(a,h,l,f,c,u,b.x,b.y)&&Ln(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function xm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!$r(n,s)&&Cd(n,e,e.next,s)&&Ko(n,s)&&Ko(s,n)&&(t.push(n.i,e.i,s.i),Qo(e),Qo(e.next),e=i=s),e=e.next}while(e!==i);return nr(e)}function _m(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Em(o,a)){let l=Id(o,a);o=nr(o,o.next),l=nr(l,l.next),$o(o,t,e,n,s,r,0),$o(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ym(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ed(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Am(c))}s.sort(Mm);for(let r=0;r<s.length;r++)e=vm(s[r],e);return e}function Mm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function vm(i,t){let e=Sm(i,t);if(!e)return t;let n=Id(e,i);return nr(n,n.next),nr(e,e.next)}function Sm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if($r(i,e))return e;do{if($r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Rd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ko(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&bm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function bm(i,t){return Ln(i.prev,i,t.prev)<0&&Ln(t.next,i,i.next)<0}function Tm(i,t,e,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wm(s)}function wm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Am(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Rd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function wo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Rd(i,t,e,n,s,r,o,a)}function Em(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rm(i,t)&&(Ko(i,t)&&Ko(t,i)&&Cm(i,t)&&(Ln(i.prev,i,t.prev)||Ln(i,t.prev,t))||$r(i,t)&&Ln(i.prev,i,i.next)>0&&Ln(t.prev,t,t.next)>0)}function Ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $r(i,t){return i.x===t.x&&i.y===t.y}function Cd(i,t,e,n){let s=hl(Ln(i,t,e)),r=hl(Ln(i,t,n)),o=hl(Ln(e,n,i)),a=hl(Ln(e,n,t));return!!(s!==r&&o!==a||s===0&&cl(i,e,t)||r===0&&cl(i,n,t)||o===0&&cl(e,i,n)||a===0&&cl(e,t,n))}function cl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function hl(i){return i>0?1:i<0?-1:0}function Rm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ko(i,t){return Ln(i.prev,i,i.next)<0?Ln(i,t,i.next)>=0&&Ln(i,i.prev,t)>=0:Ln(i,t,i.prev)<0||Ln(i,i.next,t)<0}function Cm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Id(i,t){let e=Nh(i.i,i.x,i.y),n=Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pf(i,t,e,n){let s=Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Im(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Uh=class{static triangulate(t,e,n=2){return pm(t,e,n)}},Qi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Lf(t),Df(n,t);let o=t.length;e.forEach(Lf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Df(n,e[l]);let a=Uh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Lf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Df(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var jo=class i extends hn{constructor(t=new Us([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ve(s,3)),this.setAttribute("uv",new Ve(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Pm,R,b=!1,O,I,x,E;if(p){R=p.getSpacedPoints(h),b=!0,u=!1;let X=p.isCatmullRomCurve3?p.closed:!1;O=p.computeFrenetFrames(h,X),I=new nt,x=new nt,E=new nt}u||(g=0,d=0,m=0,v=0);let Q=a.extractPoints(c),B=Q.shape,dt=Q.holes;!Qi.isClockWise(B)&&(B=B.reverse());for(let X=0,tt=dt.length;X<tt;X++){let Y=dt[X];Qi.isClockWise(Y)&&(dt[X]=Y.reverse())}function ft(X){let Y=10000000000000001e-36,wt=X[0];for(let Mt=1;Mt<=X.length;Mt++){let Ht=Mt%X.length,kt=X[Ht],te=kt.x-wt.x,lt=kt.y-wt.y,j=te*te+lt*lt,U=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(wt.x),Math.abs(wt.y)),Dt=Y*U*U;if(j<=Dt){X.splice(Ht,1),Mt--;continue}wt=kt}}ft(B),dt.forEach(ft);let Pt=dt.length,mt=B;for(let X=0;X<Pt;X++){let tt=dt[X];B=B.concat(tt)}function Tt(X,tt,Y){return tt||Xe("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(tt,Y)}let xt=B.length;function qt(X,tt,Y){let wt,Mt,Ht,kt=X.x-tt.x,te=X.y-tt.y,lt=Y.x-X.x,j=Y.y-X.y,U=kt*kt+te*te,Dt=kt*j-te*lt;if(Math.abs(Dt)>Number.EPSILON){let Rt=Math.sqrt(U),Bt=Math.sqrt(lt*lt+j*j),_t=tt.x-te/Rt,Ct=tt.y+kt/Rt,Xt=Y.x-j/Bt,Jt=Y.y+lt/Bt,D=((Xt-_t)*j-(Jt-Ct)*lt)/(kt*j-te*lt);wt=_t+kt*D-X.x,Mt=Ct+te*D-X.y;let w=wt*wt+Mt*Mt;if(w<=2)return new me(wt,Mt);Ht=Math.sqrt(w/2)}else{let Rt=!1;kt>Number.EPSILON?lt>Number.EPSILON&&(Rt=!0):kt<-Number.EPSILON?lt<-Number.EPSILON&&(Rt=!0):Math.sign(te)===Math.sign(j)&&(Rt=!0),Rt?(wt=-te,Mt=kt,Ht=Math.sqrt(U)):(wt=kt,Mt=te,Ht=Math.sqrt(U/2))}return new me(wt/Ht,Mt/Ht)}let at=[];for(let X=0,tt=mt.length,Y=tt-1,wt=X+1;X<tt;X++,Y++,wt++)Y===tt&&(Y=0),wt===tt&&(wt=0),at[X]=qt(mt[X],mt[Y],mt[wt]);let N=[],k,ot=at.concat();for(let X=0,tt=Pt;X<tt;X++){let Y=dt[X];k=[];for(let wt=0,Mt=Y.length,Ht=Mt-1,kt=wt+1;wt<Mt;wt++,Ht++,kt++)Ht===Mt&&(Ht=0),kt===Mt&&(kt=0),k[wt]=qt(Y[wt],Y[Ht],Y[kt]);N.push(k),ot=ot.concat(k)}let F;if(g===0)F=Qi.triangulateShape(mt,dt);else{let X=[],tt=[];for(let Y=0;Y<g;Y++){let wt=Y/g,Mt=d*Math.cos(wt*Math.PI/2),Ht=m*Math.sin(wt*Math.PI/2)+v;for(let kt=0,te=mt.length;kt<te;kt++){let lt=Tt(mt[kt],at[kt],Ht);C(lt.x,lt.y,-Mt),wt===0&&X.push(lt)}for(let kt=0,te=Pt;kt<te;kt++){let lt=dt[kt];k=N[kt];let j=[];for(let U=0,Dt=lt.length;U<Dt;U++){let Rt=Tt(lt[U],k[U],Ht);C(Rt.x,Rt.y,-Mt),wt===0&&j.push(Rt)}wt===0&&tt.push(j)}}F=Qi.triangulateShape(X,tt)}let L=F.length,_=m+v;for(let X=0;X<xt;X++){let tt=u?Tt(B[X],ot[X],_):B[X];b?(x.copy(O.normals[0]).multiplyScalar(tt.x),I.copy(O.binormals[0]).multiplyScalar(tt.y),E.copy(R[0]).add(x).add(I),C(E.x,E.y,E.z)):C(tt.x,tt.y,0)}for(let X=1;X<=h;X++)for(let tt=0;tt<xt;tt++){let Y=u?Tt(B[tt],ot[tt],_):B[tt];b?(x.copy(O.normals[X]).multiplyScalar(Y.x),I.copy(O.binormals[X]).multiplyScalar(Y.y),E.copy(R[X]).add(x).add(I),C(E.x,E.y,E.z)):C(Y.x,Y.y,f/h*X)}for(let X=g-1;X>=0;X--){let tt=X/g,Y=d*Math.cos(tt*Math.PI/2),wt=m*Math.sin(tt*Math.PI/2)+v;for(let Mt=0,Ht=mt.length;Mt<Ht;Mt++){let kt=Tt(mt[Mt],at[Mt],wt);C(kt.x,kt.y,f+Y)}for(let Mt=0,Ht=dt.length;Mt<Ht;Mt++){let kt=dt[Mt];k=N[Mt];for(let te=0,lt=kt.length;te<lt;te++){let j=Tt(kt[te],k[te],wt);b?C(j.x,j.y+R[h-1].y,R[h-1].x+Y):C(j.x,j.y,f+Y)}}}A(),M();function A(){let X=s.length/3;if(u){let tt=0,Y=xt*tt;for(let wt=0;wt<L;wt++){let Mt=F[wt];W(Mt[2]+Y,Mt[1]+Y,Mt[0]+Y)}tt=h+g*2,Y=xt*tt;for(let wt=0;wt<L;wt++){let Mt=F[wt];W(Mt[0]+Y,Mt[1]+Y,Mt[2]+Y)}}else{for(let tt=0;tt<L;tt++){let Y=F[tt];W(Y[2],Y[1],Y[0])}for(let tt=0;tt<L;tt++){let Y=F[tt];W(Y[0]+xt*h,Y[1]+xt*h,Y[2]+xt*h)}}n.addGroup(X,s.length/3-X,0)}function M(){let X=s.length/3,tt=0;P(mt,tt),tt+=mt.length;for(let Y=0,wt=dt.length;Y<wt;Y++){let Mt=dt[Y];P(Mt,tt),tt+=Mt.length}n.addGroup(X,s.length/3-X,1)}function P(X,tt){let Y=X.length;for(;--Y>=0;){let wt=Y,Mt=Y-1;Mt<0&&(Mt=X.length-1);for(let Ht=0,kt=h+g*2;Ht<kt;Ht++){let te=xt*Ht,lt=xt*(Ht+1),j=tt+wt+te,U=tt+Mt+te,Dt=tt+Mt+lt,Rt=tt+wt+lt;V(j,U,Dt,Rt)}}}function C(X,tt,Y){l.push(X),l.push(tt),l.push(Y)}function W(X,tt,Y){H(X),H(tt),H(Y);let wt=s.length/3,Mt=y.generateTopUV(n,s,wt-3,wt-2,wt-1);st(Mt[0]),st(Mt[1]),st(Mt[2])}function V(X,tt,Y,wt){H(X),H(tt),H(wt),H(tt),H(Y),H(wt);let Mt=s.length/3,Ht=y.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);st(Ht[0]),st(Ht[1]),st(Ht[3]),st(Ht[1]),st(Ht[2]),st(Ht[3])}function H(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function st(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fl[s.type]().fromJSON(s)),new i(n,t.options)}},Pm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new me(r,o),new me(a,l),new me(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-f),new me(u,1-m),new me(v,1-p)]:[new me(a,1-l),new me(h,1-f),new me(d,1-m),new me(g,1-p)]}};function Lm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fs=class i extends Ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ta=class i extends hn{constructor(t=[new me(0,-.5),new me(.5,0),new me(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=on(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new nt,u=new me,d=new nt,m=new nt,v=new nt,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=e;y++){let R=n+y*h*s,b=Math.sin(R),O=Math.cos(R);for(let I=0;I<=t.length-1;I++){f.x=t[I].x*b,f.y=t[I].y,f.z=t[I].x*O,o.push(f.x,f.y,f.z),u.x=y/e,u.y=I/(t.length-1),a.push(u.x,u.y);let x=l[3*I+0]*b,E=l[3*I+1],Q=l[3*I+0]*O;c.push(x,E,Q)}}for(let y=0;y<e;y++)for(let R=0;R<t.length-1;R++){let b=R+y*t.length,O=b,I=b+t.length,x=b+t.length+1,E=b+1;r.push(O,I,E),r.push(x,E,I)}this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Sn=class i extends hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let y=p*u-o;for(let R=0;R<c;R++){let b=R*f-r;m.push(b,-y,0),v.push(0,0,1),g.push(R/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let R=y+c*p,b=y+c*(p+1),O=y+1+c*(p+1),I=y+1+c*p;d.push(R,b,I),d.push(b,O,I)}this.setIndex(d),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ea=class i extends hn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new nt,m=new me;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let v=0;v<s;v++){let g=v*(n+1);for(let p=0;p<n;p++){let y=p+g,R=y,b=y+n+1,O=y+n+2,I=y+1;a.push(R,b,I),a.push(b,O,I)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},na=class i extends hn{constructor(t=new Us([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,m=u.holes;Qi.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];Qi.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=Qi.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,p=v.length;g<p;g++){let y=v[g],R=y[0]+f,b=y[1]+f,O=y[2]+f;n.push(R,b,O),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Dm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Dm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var bn=class i extends hn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new nt,u=new nt,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],R=p/n,b=o+R*a,O=t*Math.cos(b),I=Math.sqrt(t*t-O*O),x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let Q=E/e,B=s+Q*r;f.x=-I*Math.cos(B),f.y=O,f.z=I*Math.sin(B),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(Q+x,1-R),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let R=h[p][y+1],b=h[p][y],O=h[p+1][y],I=h[p+1][y+1];(p!==0||o>0)&&d.push(R,b,I),(p!==n-1||l<Math.PI)&&d.push(b,O,I)}this.setIndex(d),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ir=class i extends hn{constructor(t=new Yo(new nt(-1,-1,0),new nt(-1,1,0),new nt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new nt,l=new nt,c=new me,h=new nt,f=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function v(){for(let R=0;R<e;R++)g(R);g(r===!1?e:0),y(),p()}function g(R){h=t.getPointAt(R/e,h);let b=o.normals[R],O=o.binormals[R];for(let I=0;I<=s;I++){let x=I/s*Math.PI*2,E=Math.sin(x),Q=-Math.cos(x);l.x=Q*b.x+E*O.x,l.y=Q*b.y+E*O.y,l.z=Q*b.z+E*O.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let R=1;R<=e;R++)for(let b=1;b<=s;b++){let O=(s+1)*(R-1)+(b-1),I=(s+1)*R+(b-1),x=(s+1)*R+b,E=(s+1)*(R-1)+b;m.push(O,I,E),m.push(I,x,E)}}function y(){for(let R=0;R<=e;R++)for(let b=0;b<=s;b++)c.x=R/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function cr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nf(s))s.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ti(i){let t={};for(let e=0;e<i.length;e++){let n=cr(i[e]);for(let s in n)t[s]=n[s]}return t}function Nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:un.workingColorSpace}var Pd={clone:cr,merge:ti},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ti=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new An().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bl=class extends Ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zl=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends Os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,a=2*e-n;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ih:o=t,l=2*n-e;break;case Ph:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,R=(-1-d)*g+(1.5+d)*v+.5*m,b=d*g-d*v;for(let O=0;O!==a;++O)r[O]=p*o[h+O]+y*o[c+O]+R*o[l+O]+b*o[f+O];return r}},Vl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},Hl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wl=class extends Os{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*m;return r}let u=a*2,d=t-1;for(let m=0;m!==a;++m){let v=o[c+m],g=o[l+m],p=d*u+m*2,y=f[p],R=f[p+1],b=t*u+m*2,O=h[b],I=h[b+1],x=Bm(n,e,y,O,s);r[m]=Ld(x,v,R,I,g)}return r}};function Ld(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Om(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Ld(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Om(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var _i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ul(t.settings)&&(n.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ul(this.settings)&&(Uf(this.settings.inTangents,t),Uf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ul(this.settings)&&(Ff(this.settings.inTangents,t),Ff(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[u+m]||v!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=wl;var Bs=class extends _i{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Ro;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="color";var ql=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="number";var Yl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ia=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends _i{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ro;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dd=new Jl,$l=class{constructor(t){this.manager=t!==void 0?t:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends On{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new He(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qr=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eh=new We,Of=new nt,Bf=new nt,sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new An(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Fr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fl=new nt,dl=new Gn,Ji=new nt,ra=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fl,dl,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fl,dl,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fl,dl,Ji.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ps=new nt,zf=new me,kf=new me,Qn=class extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,zf,kf),e.subVectors(kf,zf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fh=class extends sa{constructor(){super(new Qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Do*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},oa=class extends Kr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var aa=class extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oh=class extends sa{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Lr=-90,Dr=1,jr=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new Qn(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new Qn(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new Qn(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let l=new Qn(Lr,Dr,t,e);l.layers=this.layers,this.add(l);let c=new Qn(Lr,Dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kl=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var du="\\[\\]\\.:\\/",zm=new RegExp("["+du+"]","g"),pu="[^"+du+"]",km="[^"+du.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",pu),Vm=/(WCOD+)?/.source.replace("WCOD",km),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Xm=new RegExp("^"+Gm+Vm+Hm+Wm+"$"),qm=["material","materials","bones","map"],pl=["__proto__","constructor","prototype"],Bh=class{constructor(t,e,n){let s=n||Cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Cn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let e=Xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(pl.includes(n)||pl.includes(e.objectIndex)||pl.includes(s)||pl.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Cn.Composite=Bh;Cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Cn.prototype.GetterByBindingType=[Cn.prototype._getValue_direct,Cn.prototype._getValue_array,Cn.prototype._getValue_arrayElement,Cn.prototype._getValue_toArray];Cn.prototype.SetterByBindingTypeAndVersioning=[[Cn.prototype._setValue_direct,Cn.prototype._setValue_direct_setNeedsUpdate,Cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_array,Cn.prototype._setValue_array_setNeedsUpdate,Cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_arrayElement,Cn.prototype._setValue_arrayElement_setNeedsUpdate,Cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Cn.prototype._setValue_fromArray,Cn.prototype._setValue_fromArray_setNeedsUpdate,Cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ay=new Float32Array(1);var zh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mu(i,t,e,n){let s=Ym(n);switch(e){case su:return i*t;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case Vs:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case ru:return i*t*3/s.components*s.byteLength;case Gi:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case fa:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:case cc:return Math.max(i,16)*Math.max(t,8)/4;case oc:case lc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:case dc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:case ga:case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ic:case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xa:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case ci:case tu:return{byteLength:1,components:1};case eo:case eu:case ki:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case zi:case jl:case li:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ep(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let v=u[d],g=u[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let m=0,v=u.length;m<v;m++){let g=u[m];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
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
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d0=`#ifdef USE_IRIDESCENCE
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
#endif`,p0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b0=`#define PI 3.141592653589793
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
} // validated`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",I0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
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
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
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
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,K0=`uniform sampler2D dfgLUT;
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
}`,Q0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform float backgroundBlurriness;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,v1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,w1=`#define TOON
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
}`,A1=`#define TOON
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
}`,E1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,sn={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:h0,beginnormal_vertex:u0,bsdfs:f0,iridescence_fragment:d0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:x0,clipping_planes_vertex:_0,color_fragment:y0,color_pars_fragment:M0,color_pars_vertex:v0,color_vertex:S0,common:b0,defaultnormal_vertex:T0,displacementmap_pars_vertex:w0,displacementmap_vertex:A0,emissivemap_fragment:E0,emissivemap_pars_fragment:R0,colorspace_fragment:C0,colorspace_pars_fragment:I0,envmap_fragment:P0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:F0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:z0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:G0,lights_lambert_fragment:V0,lights_lambert_pars_fragment:H0,lights_pars_begin:W0,lights_toon_fragment:q0,lights_toon_pars_fragment:Y0,lights_phong_fragment:Z0,lights_phong_pars_fragment:J0,lights_physical_fragment:$0,lights_physical_pars_fragment:K0,lights_fragment_begin:Q0,lights_fragment_maps:j0,lights_fragment_end:tg,lightprobes_pars_fragment:eg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:og,map_pars_fragment:ag,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:hg,metalnessmap_pars_fragment:ug,morphinstance_vertex:fg,morphcolor_vertex:dg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:xg,normal_fragment_maps:_g,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:vg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Ag,opaque_fragment:Eg,packing:Rg,premultiplied_alpha_fragment:Cg,project_vertex:Ig,dithering_fragment:Pg,dithering_pars_fragment:Lg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Fg,shadowmap_vertex:Og,shadowmask_pars_fragment:Bg,skinbase_vertex:zg,skinning_pars_vertex:kg,skinning_vertex:Gg,skinnormal_vertex:Vg,specularmap_fragment:Hg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:qg,transmission_fragment:Yg,transmission_pars_fragment:Zg,uv_pars_fragment:Jg,uv_pars_vertex:$g,uv_vertex:Kg,worldpos_vertex:Qg,background_vert:jg,background_frag:t1,backgroundCube_vert:e1,backgroundCube_frag:n1,cube_vert:i1,cube_frag:s1,depth_vert:r1,depth_frag:o1,distance_vert:a1,distance_frag:l1,equirect_vert:c1,equirect_frag:h1,linedashed_vert:u1,linedashed_frag:f1,meshbasic_vert:d1,meshbasic_frag:p1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:x1,meshmatcap_frag:_1,meshnormal_vert:y1,meshnormal_frag:M1,meshphong_vert:v1,meshphong_frag:S1,meshphysical_vert:b1,meshphysical_frag:T1,meshtoon_vert:w1,meshtoon_frag:A1,points_vert:E1,points_frag:R1,shadow_vert:C1,shadow_frag:I1,sprite_vert:P1,sprite_frag:L1},va=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ko(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new Ti({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:rr});r.uniforms.tEquirect.value=e;let o=new Oe(s,r),a=e.minFilter;return e.minFilter===ar&&(e.minFilter=oi),new jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jr(1,10,null),this._boxMesh=new Oe(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ts||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vc(i,t,e){return new va(i,{minFilter:ar,generateMipmaps:t,type:ki,colorSpace:Co,depthBuffer:e})}function io(i,t,e){return new Ti({name:i,uniforms:t,vertexShader:sn.cube_vert,fragmentShader:e,side:Tn,blending:rr,depthTest:!1,depthWrite:!1})}function Nd(i){return io(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ud(i){return io(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D1=256,Fd=256,N1=512,_u=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Oc(6/r),16),D1),a=Math.min(2*o,Fd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Vc(o,!1,!1),n.texture.minFilter=oi);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=U1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ts||t.mapping===Gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oc(s),Fd),N1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function U1(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},as={basic:{uniforms:ti([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:sn.meshbasic_vert,fragmentShader:sn.meshbasic_frag},lambert:{uniforms:ti([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:sn.meshlambert_vert,fragmentShader:sn.meshlambert_frag},phong:{uniforms:ti([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sn.meshphong_vert,fragmentShader:sn.meshphong_frag},standard:{uniforms:ti([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sn.meshphysical_vert,fragmentShader:sn.meshphysical_frag},toon:{uniforms:ti([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new He(0)}}]),vertexShader:sn.meshtoon_vert,fragmentShader:sn.meshtoon_frag},matcap:{uniforms:ti([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:sn.meshmatcap_vert,fragmentShader:sn.meshmatcap_frag},points:{uniforms:ti([Ee.points,Ee.fog]),vertexShader:sn.points_vert,fragmentShader:sn.points_frag},dashed:{uniforms:ti([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sn.linedashed_vert,fragmentShader:sn.linedashed_frag},depth:{uniforms:ti([Ee.common,Ee.displacementmap]),vertexShader:sn.depth_vert,fragmentShader:sn.depth_frag},normal:{uniforms:ti([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:sn.meshnormal_vert,fragmentShader:sn.meshnormal_frag},sprite:{uniforms:ti([Ee.sprite,Ee.fog]),vertexShader:sn.sprite_vert,fragmentShader:sn.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sn.background_vert,fragmentShader:sn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:sn.backgroundCube_vert,fragmentShader:sn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sn.cube_vert,fragmentShader:sn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sn.equirect_vert,fragmentShader:sn.equirect_frag},distance:{uniforms:ti([Ee.common,Ee.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sn.distance_vert,fragmentShader:sn.distance_frag},shadow:{uniforms:ti([Ee.lights,Ee.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:sn.shadow_vert,fragmentShader:sn.shadow_frag}};as.physical={uniforms:ti([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:sn.meshphysical_vert,fragmentShader:sn.meshphysical_frag};var zc={r:0,b:0,g:0},F1=new We,np=new Ke;np.set(-1,0,0,0,1,0,0,0,1);function O1(i,t,e,n,s,r){let o=new He(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function v(O){let I=O.isScene===!0?O.background:null;if(I&&I.isTexture){let x=I.mapping;(x===Ts||x===Gs||x===ha||x===ua)&&O.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=g(O):I=t.get(I)}return I}function g(O){let I=O.background,x=d.get(O);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(O,x));let E=O.backgroundBlurriness;if(x.texture!==I||x.version!==I.pmremVersion||x.blurriness!==E){let Q=I.image;if(!(Q&&(I.isCubeTexture===!0?Q.length===6&&Q.includes(void 0)===!1:Q.height>0)))return null;m===null&&(m=new _u(i)),x.renderTarget=m.fromTexture(I,E,x.renderTarget),x.texture!==I&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),I.addEventListener("dispose",x.onTextureDispose),x.texture=I),x.version=I.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function p(O){let I=!1,x=v(O);x===null?R(o,a):x&&x.isColor&&(R(x,1),I=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(O,I){let x=v(I);x&&x.isCubeTexture?(c===void 0&&(c=new Oe(new fn(1,1,1),new Ti({name:"BackgroundCubeMaterial",uniforms:cr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,Q,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(I.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(np),c.material.toneMapped=un.getTransfer(x.colorSpace)!==gn,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),O.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Oe(new Sn(2,2),new Ti({name:"BackgroundMaterial",uniforms:cr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=un.getTransfer(x.colorSpace)!==gn,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),O.unshift(l,l.geometry,l.material,0,0,null))}function R(O,I){O.getRGB(zc,fu(i)),e.buffers.color.setClear(zc.r,zc.g,zc.b,I,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(O,I=1){o.set(O),a=I,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(O){a=O,R(o,a)},render:p,addToRenderList:y,dispose:b}}function B1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(dt,yt,ft,Pt,mt){let Tt=!1,xt=f(dt,Pt,ft,yt);r!==xt&&(r=xt,c(r.object)),Tt=d(dt,Pt,ft,mt),Tt&&m(dt,Pt,ft,mt),mt!==null&&t.update(mt,i.ELEMENT_ARRAY_BUFFER),(Tt||o)&&(o=!1,b(dt,yt,ft,Pt),mt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(mt).buffer))}function l(){return i.createVertexArray()}function c(dt){return i.bindVertexArray(dt)}function h(dt){return i.deleteVertexArray(dt)}function f(dt,yt,ft,Pt){let mt=Pt.wireframe===!0,Tt=n[yt.id];Tt===void 0&&(Tt={},n[yt.id]=Tt);let xt=dt.isInstancedMesh===!0?dt.id:0,qt=Tt[xt];qt===void 0&&(qt={},Tt[xt]=qt);let at=qt[ft.id];at===void 0&&(at={},qt[ft.id]=at);let N=at[mt];return N===void 0&&(N=u(l()),at[mt]=N),N}function u(dt){let yt=[],ft=[],Pt=[];for(let mt=0;mt<e;mt++)yt[mt]=0,ft[mt]=0,Pt[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:yt,enabledAttributes:ft,attributeDivisors:Pt,object:dt,attributes:{},index:null}}function d(dt,yt,ft,Pt){let mt=r.attributes,Tt=yt.attributes,xt=0,qt=ft.getAttributes();for(let at in qt)if(qt[at].location>=0){let k=mt[at],ot=Tt[at];if(ot===void 0&&(at==="instanceMatrix"&&dt.instanceMatrix&&(ot=dt.instanceMatrix),at==="instanceColor"&&dt.instanceColor&&(ot=dt.instanceColor)),k===void 0||k.attribute!==ot||ot&&k.data!==ot.data)return!0;xt++}return r.attributesNum!==xt||r.index!==Pt}function m(dt,yt,ft,Pt){let mt={},Tt=yt.attributes,xt=0,qt=ft.getAttributes();for(let at in qt)if(qt[at].location>=0){let k=Tt[at];k===void 0&&(at==="instanceMatrix"&&dt.instanceMatrix&&(k=dt.instanceMatrix),at==="instanceColor"&&dt.instanceColor&&(k=dt.instanceColor));let ot={};ot.attribute=k,k&&k.data&&(ot.data=k.data),mt[at]=ot,xt++}r.attributes=mt,r.attributesNum=xt,r.index=Pt}function v(){let dt=r.newAttributes;for(let yt=0,ft=dt.length;yt<ft;yt++)dt[yt]=0}function g(dt){p(dt,0)}function p(dt,yt){let ft=r.newAttributes,Pt=r.enabledAttributes,mt=r.attributeDivisors;ft[dt]=1,Pt[dt]===0&&(i.enableVertexAttribArray(dt),Pt[dt]=1),mt[dt]!==yt&&(i.vertexAttribDivisor(dt,yt),mt[dt]=yt)}function y(){let dt=r.newAttributes,yt=r.enabledAttributes;for(let ft=0,Pt=yt.length;ft<Pt;ft++)yt[ft]!==dt[ft]&&(i.disableVertexAttribArray(ft),yt[ft]=0)}function R(dt,yt,ft,Pt,mt,Tt,xt){xt===!0?i.vertexAttribIPointer(dt,yt,ft,mt,Tt):i.vertexAttribPointer(dt,yt,ft,Pt,mt,Tt)}function b(dt,yt,ft,Pt){v();let mt=Pt.attributes,Tt=ft.getAttributes(),xt=yt.defaultAttributeValues;for(let qt in Tt){let at=Tt[qt];if(at.location>=0){let N=mt[qt];if(N===void 0&&(qt==="instanceMatrix"&&dt.instanceMatrix&&(N=dt.instanceMatrix),qt==="instanceColor"&&dt.instanceColor&&(N=dt.instanceColor)),N!==void 0){let k=N.normalized,ot=N.itemSize,F=t.get(N);if(F===void 0)continue;let L=F.buffer,_=F.type,A=F.bytesPerElement,M=_===i.INT||_===i.UNSIGNED_INT||N.gpuType===jl;if(N.isInterleavedBufferAttribute){let P=N.data,C=P.isInterleavedBuffer===!0?P.stride:P.itemSize,W=N.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let V=0;V<at.locationSize;V++)p(at.location+V,P.meshPerAttribute);dt.isInstancedMesh!==!0&&Pt._maxInstanceCount===void 0&&(Pt._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let V=0;V<at.locationSize;V++)g(at.location+V);i.bindBuffer(i.ARRAY_BUFFER,L);for(let V=0;V<at.locationSize;V++)R(at.location+V,ot/at.locationSize,_,k,C*A,(W+ot/at.locationSize*V)*A,M)}else{if(N.isInstancedBufferAttribute){for(let P=0;P<at.locationSize;P++)p(at.location+P,N.meshPerAttribute);dt.isInstancedMesh!==!0&&Pt._maxInstanceCount===void 0&&(Pt._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let P=0;P<at.locationSize;P++)g(at.location+P);i.bindBuffer(i.ARRAY_BUFFER,L);for(let P=0;P<at.locationSize;P++)R(at.location+P,ot/at.locationSize,_,k,ot*A,ot/at.locationSize*P*A,M)}}else if(xt!==void 0){let k=xt[qt];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(at.location,k);break;case 3:i.vertexAttrib3fv(at.location,k);break;case 4:i.vertexAttrib4fv(at.location,k);break;default:i.vertexAttrib1fv(at.location,k)}}}}y()}function O(){Q();for(let dt in n){let yt=n[dt];for(let ft in yt){let Pt=yt[ft];for(let mt in Pt){let Tt=Pt[mt];for(let xt in Tt)h(Tt[xt].object),delete Tt[xt];delete Pt[mt]}}delete n[dt]}}function I(dt){if(n[dt.id]===void 0)return;let yt=n[dt.id];for(let ft in yt){let Pt=yt[ft];for(let mt in Pt){let Tt=Pt[mt];for(let xt in Tt)h(Tt[xt].object),delete Tt[xt];delete Pt[mt]}}delete n[dt.id]}function x(dt){for(let yt in n){let ft=n[yt];for(let Pt in ft){let mt=ft[Pt];if(mt[dt.id]===void 0)continue;let Tt=mt[dt.id];for(let xt in Tt)h(Tt[xt].object),delete Tt[xt];delete mt[dt.id]}}}function E(dt){for(let yt in n){let ft=n[yt],Pt=dt.isInstancedMesh===!0?dt.id:0,mt=ft[Pt];if(mt!==void 0){for(let Tt in mt){let xt=mt[Tt];for(let qt in xt)h(xt[qt].object),delete xt[qt];delete mt[Tt]}delete ft[Pt],Object.keys(ft).length===0&&delete n[yt]}}}function Q(){B(),o=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:Q,resetDefaultState:B,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function z1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function k1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Gi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let E=x===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ci&&x!==li&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:b,maxSamples:O,samples:I}}function G1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new di,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,R=y*4,b=p.clippingState||null;l.value=b,b=h(m,u,R,d);for(let O=0;O!==R;++O)b[O]=e[O];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,b=d;R!==v;++R,b+=4)o.copy(f[R]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Od=256,V1=3,H1=20,ip=256,sp=16,W1=3,X1=new nt,q1=new He,Hc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=X1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(q1));let g=new jr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Od,Oc(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===Gs?this._setSize(t.image.length===0?Od:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vc(t,!1,!1),n=Math.log2(t)-V1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Y1(),this._integrationMaterial=Z1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-W1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ip*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=J1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Y1(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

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
	`)}function Z1(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sp}},`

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
	`)}function J1(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H1}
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
	`)}function $1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ha||d===ua)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new va(m.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===ha||d===ua,v=d===Ts||d===Gs;if(m||v){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Hc(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Hc(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,d){return d===ha?u.mapping=Ts:d===ua&&(u.mapping=Gs),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function K1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ki("WebGLRenderer: "+n+" extension not supported."),s}}}function Q1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function f(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,R=g.count>=65535?Hr:Vr,b=new R(Math.ceil(y/3)*6,1),O=b.array;if(v!==null){let x=v.array;p=v.version;for(let E=0,Q=0;E<y;E+=3){let B=x[E+0],dt=x[E+1],yt=x[E+2];O[Q++]=B,O[Q++]=dt,O[Q++]=dt,O[Q++]=yt,O[Q++]=yt,O[Q++]=B}}else{p=g.version;for(let x=0,E=0;x<y;x+=3){let Q=x+0,B=x+1,dt=x+2;O[E++]=Q,O[E++]=B,O[E++]=B,O[E++]=dt,O[E++]=dt,O[E++]=Q}}b.version=p;let I=r.get(m);I&&t.remove(I),r.set(m,b)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function j1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ex(i,t,e){let n=new WeakMap,s=new An;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let Q=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",Q)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],R=0;d===!0&&(R=1),m===!0&&(R=2),v===!0&&(R=3);let b=a.attributes.position.count*R,O=1;b>t.maxTextureSize&&(O=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let I=new Float32Array(b*O*4*f),x=new No(I,b,O,f);x.type=li,x.needsUpdate=!0;let E=R*4;for(let B=0;B<f;B++){let dt=g[B],yt=p[B],ft=y[B],Pt=b*O*4*B;for(let mt=0;mt<dt.count;mt++){let Tt=mt*E;d===!0&&(s.fromBufferAttribute(dt,mt),I[Pt+Tt+0]=s.x,I[Pt+Tt+1]=s.y,I[Pt+Tt+2]=s.z,I[Pt+Tt+3]=0),m===!0&&(s.fromBufferAttribute(yt,mt),I[Pt+Tt+4]=s.x,I[Pt+Tt+5]=s.y,I[Pt+Tt+6]=s.z,I[Pt+Tt+7]=0),v===!0&&(s.fromBufferAttribute(ft,mt),I[Pt+Tt+8]=s.x,I[Pt+Tt+9]=s.y,I[Pt+Tt+10]=s.z,I[Pt+Tt+11]=ft.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new me(b,O)},n.set(a,u),a.addEventListener("dispose",Q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function nx(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ix={[qh]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[Zh]:"CINEON_TONE_MAPPING",[ca]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function sx(i,t,e,n,s,r){let o=new pi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new hn;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let f=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(h,f),d=new aa(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,y=null,R=[],b=!1,O=performance.now();this.setSize=function(I,x){o.setSize(I,x),a!==null&&a.setSize(I,x),l!==null&&l.setSize(I,x);for(let E=0;E<R.length;E++){let Q=R[E];Q.setSize&&Q.setSize(I,x)}},this.setEffects=function(I){R=I,b=R.length>0&&R[0].isRenderPass===!0;let x=o.width,E=o.height;R.length>0&&a===null&&(a=new pi(x,E,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new pi(x,E,{type:ki,depthBuffer:!1,stencilBuffer:!1}));let Q=s===!0&&R.some(B=>B.needsDepthTexture===!0);Q!==(o.depthTexture!==null)&&(Q===!0&&c===null&&(c=new vs(x,E),r===!0&&(c.format=rs,c.type=lr)),o.dispose(),o.depthTexture=Q?c:null,o.resolveDepthBuffer=Q,o.storeMultisampledDepthBuffer=Q);for(let B=0;B<R.length;B++){let dt=R[B];dt.setSize&&dt.setSize(x,E),Q&&dt.needsDepthTexture===!0&&dt.setDepthTexture&&dt.setDepthTexture(c)}},this.begin=function(I,x){if(g||I.toneMapping===ss&&R.length===0)return!1;if(y=x,x!==null){let E=x.width,Q=x.height;(o.width!==E||o.height!==Q)&&this.setSize(E,Q)}return b===!1&&I.setRenderTarget(o),p=I.toneMapping,I.toneMapping=ss,!0},this.hasRenderPass=function(){return b},this.end=function(I){I.toneMapping=p,g=!0;let x=performance.now(),E=(x-O)/1e3;O=x;let Q=o,B=a;for(let dt=0;dt<R.length;dt++){let yt=R[dt];yt.enabled!==!1&&(yt.render(I,B,Q,E),yt.needsSwap!==!1&&(Q=B,B=B===a?l:a))}if(m!==I.outputColorSpace||v!==I.toneMapping){m=I.outputColorSpace,v=I.toneMapping,f.defines={},un.getTransfer(m)===gn&&(f.defines.SRGB_TRANSFER="");let dt=ix[v];dt&&(f.defines[dt]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=Q.texture,I.setRenderTarget(y),I.render(u,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var rp=new ai,op=new vs(1,1),ap=new Go(1),lp=new No,cp=new Rl,hp=new ko,Bd=[],zd=[],kd=new Float32Array(16),Gd=new Float32Array(9),Vd=new Float32Array(4);function so(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bd[s];if(r===void 0&&(r=new Float32Array(s),Bd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xc(i,t){let e=zd[t];e===void 0&&(e=new Int32Array(t),zd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2fv(this.addr,t),Hn(e,t)}}function ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;i.uniform3fv(this.addr,t),Hn(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4fv(this.addr,t),Hn(e,t)}}function cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),Hn(e,n)}}function hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,n))return;Gd.set(n),i.uniformMatrix3fv(this.addr,!1,Gd),Hn(e,n)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),Hn(e,n)}}function fx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2iv(this.addr,t),Hn(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3iv(this.addr,t),Hn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4iv(this.addr,t),Hn(e,t)}}function gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2uiv(this.addr,t),Hn(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3uiv(this.addr,t),Hn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4uiv(this.addr,t),Hn(e,t)}}function qc(i){return i.version===0&&(i.compareFunction=lu,i.needsUpdate=!0),i}function Mx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qc(op):r=rp,e.setTexture2D(t||r,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cp,s)}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qc(ap):r=hp,e.setTextureCube(t||r,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lp,s)}function Tx(i){switch(i){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}function wx(i,t){i.uniform1fv(this.addr,t)}function Ax(i,t){let e=so(t,this.size,2);i.uniform2fv(this.addr,e)}function Ex(i,t){let e=so(t,this.size,3);i.uniform3fv(this.addr,e)}function Rx(i,t){let e=so(t,this.size,4);i.uniform4fv(this.addr,e)}function Cx(i,t){let e=so(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ix(i,t){let e=so(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Px(i,t){let e=so(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lx(i,t){i.uniform1iv(this.addr,t)}function Dx(i,t){i.uniform2iv(this.addr,t)}function Nx(i,t){i.uniform3iv(this.addr,t)}function Ux(i,t){i.uniform4iv(this.addr,t)}function Fx(i,t){i.uniform1uiv(this.addr,t)}function Ox(i,t){i.uniform2uiv(this.addr,t)}function Bx(i,t){i.uniform3uiv(this.addr,t)}function zx(i,t){i.uniform4uiv(this.addr,t)}function kx(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=qc(op):o=rp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Gx(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||cp,r[o])}function Vx(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=qc(ap):o=hp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Hx(i,t,e){let n=this.cache,s=t.length,r=Xc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||lp,r[o])}function Wx(i){switch(i){case 5126:return wx;case 35664:return Ax;case 35665:return Ex;case 35666:return Rx;case 35674:return Cx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}var yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}},Mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wx(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function Hd(i,t){i.seq.push(t),i.map[t.id]=t}function Xx(i,t,e){let n=i.name,s=n.length;for(gu.lastIndex=0;;){let r=gu.exec(n),o=gu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hd(e,c===void 0?new yu(a,i,t):new Mu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new vu(a),Hd(e,f)),e=f}}}var no=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Xx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qx=37297,Yx=0;function Zx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Xd=new Ke;function Jx(i){un._getMatrix(Xd,un.workingColorSpace,i);let t=`mat3( ${Xd.elements.map(e=>e.toFixed(4))} )`;switch(un.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case gn:return[t,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function qd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Zx(i.getShaderSource(t),a)}else return r}function $x(i,t){let e=Jx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Kx={[qh]:"Linear",[Yh]:"Reinhard",[Zh]:"Cineon",[ca]:"ACESFilmic",[$h]:"AgX",[Kh]:"Neutral",[Jh]:"Custom"};function Qx(i,t){let e=Kx[t];return e===void 0?(qe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new nt;function jx(){un.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function e_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ma(i){return i!==""}function Yd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(i){return i.replace(i_,s_)}function s_(i,t){let e=sn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Su(e)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jd(i){return i.replace(r_,o_)}function o_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var a_={[la]:"SHADOWMAP_TYPE_PCF",[to]:"SHADOWMAP_TYPE_VSM"};function l_(i){return a_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c_={[Gs]:"ENVMAP_MODE_REFRACTION"};function h_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u_={[Xh]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function f_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u_[i.combine]||"ENVMAP_BLENDING_NONE"}function d_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=l_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h_(e),f=f_(e),u=t_(e),d=e_(r),m=s.createProgram(),v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ma).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ma).join(`
`),g.length>0&&(g+=`
`)):(v=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),g=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ss?"#define TONE_MAPPING":"",e.toneMapping!==ss?sn.tonemapping_pars_fragment:"",e.toneMapping!==ss?Qx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",sn.colorspace_pars_fragment,$x("linearToOutputTexel",e.outputColorSpace),jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),o=Su(o),o=Yd(o,e),o=Zd(o,e),a=Su(a),a=Yd(a,e),a=Zd(a,e),o=Jd(o),a=Jd(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+v+o,R=p+g+a,b=Wd(s,s.VERTEX_SHADER,y),O=Wd(s,s.FRAGMENT_SHADER,R);s.attachShader(m,b),s.attachShader(m,O),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function I(B){if(i.debug.checkShaderErrors){let dt=s.getProgramInfoLog(m)||"",yt=s.getShaderInfoLog(b)||"",ft=s.getShaderInfoLog(O)||"",Pt=dt.trim(),mt=yt.trim(),Tt=ft.trim(),xt=!0,qt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(xt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,O);else{let at=qd(s,b,"vertex"),N=qd(s,O,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Pt+`
`+at+`
`+N)}else Pt!==""?qe("WebGLProgram: Program Info Log:",Pt):(mt===""||Tt==="")&&(qt=!1);qt&&(B.diagnostics={runnable:xt,programLog:Pt,vertexShader:{log:mt,prefix:v},fragmentShader:{log:Tt,prefix:g}})}s.deleteShader(b),s.deleteShader(O),x=new no(s,m),E=n_(s,m)}let x;this.getUniforms=function(){return x===void 0&&I(this),x};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(m,qx)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=O,this}var p_=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tu(t),e.set(t,n)),n}},Tu=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(i){return i===Vs||i===ga||i===xa}function g_(i,t,e,n,s,r){let o=new Uo,a=new bu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,E,Q,B,dt,yt){let ft=B.fog,Pt=dt.geometry,mt=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,Tt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,xt=t.get(x.envMap||mt,Tt),qt=u[x.type],at=n.precision;x.precision!==null&&(at=n.getMaxPrecision(x.precision),at!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",at,"instead."));let N=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,k=N!==void 0?N.length:0,ot=0;Pt.morphAttributes.position!==void 0&&(ot=1),Pt.morphAttributes.normal!==void 0&&(ot=2),Pt.morphAttributes.color!==void 0&&(ot=3);let F,L,_,A;if(qt){let ve=as[qt];F=ve.vertexShader,L=ve.fragmentShader}else{F=x.vertexShader,L=x.fragmentShader;let ve=a.getVertexShaderStage(x),Fe=a.getFragmentShaderStage(x);a.update(x,ve,Fe),_=ve.id,A=Fe.id}let M=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),C=dt.isInstancedMesh===!0,W=dt.isBatchedMesh===!0,V=!!x.map,H=!!x.matcap,st=!!xt,X=st&&xt.isPMREMTexture===!0,tt=!!x.aoMap,Y=!!x.lightMap,wt=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,Ht=!!x.displacementMap,kt=!!x.emissiveMap,te=!!x.metalnessMap,lt=!!x.roughnessMap,j=x.anisotropy>0,U=x.clearcoat>0,Dt=x.diffuseRoughness>0,Rt=x.dispersion>0,Bt=x.retroreflectivity>0,_t=x.iridescence>0,Ct=x.sheen>0,Xt=x.transmission>0,Jt=j&&!!x.anisotropyMap,D=U&&!!x.clearcoatMap,w=U&&!!x.clearcoatNormalMap,J=U&&!!x.clearcoatRoughnessMap,It=Dt&&!!x.diffuseRoughnessMap,Ut=_t&&!!x.iridescenceMap,ae=_t&&!!x.iridescenceThicknessMap,re=Ct&&!!x.sheenColorMap,vt=Ct&&!!x.sheenRoughnessMap,Nt=!!x.specularMap,Qt=!!x.specularColorMap,he=!!x.specularIntensityMap,$=Xt&&!!x.transmissionMap,Ft=Xt&&!!x.thicknessMap,bt=!!x.gradientMap,Wt=!!x.alphaMap,$t=x.alphaTest>0,se=!!x.alphaHash,we=!!x.extensions,ee=ss;x.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ee=i.toneMapping);let Ge=X?xt.isCompressedCubeTexture?xt.image[0].mipmaps:xt.mipmaps:null,Ne={shaderID:qt,shaderType:x.type,shaderName:x.name,vertexShader:F,fragmentShader:L,defines:x.defines,customVertexShaderID:_,customFragmentShaderID:A,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:at,batching:W,batchingColor:W&&dt._colorsTexture!==null,instancing:C,instancingColor:C&&dt.instanceColor!==null,instancingMorph:C&&dt.morphTexture!==null,outputColorSpace:M===null?i.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:un.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:V,matcap:H,envMap:st,envMapMode:st&&xt.mapping,envMapPMREM:X,envMapMaxLod:X?Ge.length-1:null,envMapSize:X?Ge[0].width:null,aoMap:tt,lightMap:Y,bumpMap:wt,normalMap:Mt,displacementMap:Ht,emissiveMap:kt,normalMapObjectSpace:Mt&&x.normalMapType===fd,normalMapTangentSpace:Mt&&x.normalMapType===Fc,packedNormalMap:Mt&&x.normalMapType===Fc&&m_(x.normalMap.format),metalnessMap:te,roughnessMap:lt,anisotropy:j,anisotropyMap:Jt,clearcoat:U,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:Dt,diffuseRoughnessMap:It,dispersion:Rt,retroreflection:Bt,iridescence:_t,iridescenceMap:Ut,iridescenceThicknessMap:ae,sheen:Ct,sheenColorMap:re,sheenRoughnessMap:vt,specularMap:Nt,specularColorMap:Qt,specularIntensityMap:he,transmission:Xt,transmissionMap:$,thicknessMap:Ft,gradientMap:bt,opaque:x.transparent===!1&&x.blending===bs&&x.alphaToCoverage===!1,alphaMap:Wt,alphaTest:$t,alphaHash:se,combine:x.combine,mapUv:V&&d(x.map.channel),aoMapUv:tt&&d(x.aoMap.channel),lightMapUv:Y&&d(x.lightMap.channel),bumpMapUv:wt&&d(x.bumpMap.channel),normalMapUv:Mt&&d(x.normalMap.channel),displacementMapUv:Ht&&d(x.displacementMap.channel),emissiveMapUv:kt&&d(x.emissiveMap.channel),metalnessMapUv:te&&d(x.metalnessMap.channel),roughnessMapUv:lt&&d(x.roughnessMap.channel),anisotropyMapUv:Jt&&d(x.anisotropyMap.channel),clearcoatMapUv:D&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:It&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Ut&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:re&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:vt&&d(x.sheenRoughnessMap.channel),specularMapUv:Nt&&d(x.specularMap.channel),specularColorMapUv:Qt&&d(x.specularColorMap.channel),specularIntensityMapUv:he&&d(x.specularIntensityMap.channel),transmissionMapUv:$&&d(x.transmissionMap.channel),thicknessMapUv:Ft&&d(x.thicknessMap.channel),alphaMapUv:Wt&&d(x.alphaMap.channel),vertexTangents:!!Pt.attributes.tangent&&(Mt||j),vertexNormals:!!Pt.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,pointsUvs:dt.isPoints===!0&&!!Pt.attributes.uv&&(V||Wt),fog:!!ft,useFog:x.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Pt.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:P,skinning:dt.isSkinnedMesh===!0,hasPositionAttribute:Pt.attributes.position!==void 0,morphTargets:Pt.morphAttributes.position!==void 0,morphNormals:Pt.morphAttributes.normal!==void 0,morphColors:Pt.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ot,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:yt.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:V&&x.map.isVideoTexture===!0&&un.getTransfer(x.map.colorSpace)===gn,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&un.getTransfer(x.emissiveMap.colorSpace)===gn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Le,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:we&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&x.extensions.multiDraw===!0||W)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Q in x.defines)E.push(Q),E.push(x.defines[Q]);return x.isRawShaderMaterial===!1&&(g(E,x),p(E,x)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function p(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let E=u[x.type],Q;if(E){let B=as[E];Q=Pd.clone(B.uniforms)}else Q=x.uniforms;return Q}function R(x,E){let Q=h.get(E);return Q!==void 0?++Q.usedTimes:(Q=new d_(i,E,x,s),c.push(Q),h.set(E,Q)),Q}function b(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function O(x){a.remove(x)}function I(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:R,releaseProgram:b,releaseShaderCache:O,programs:c,dispose:I}}function x_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function __(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,v,g,p){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=m,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=p),t++,y}function l(u,d,m,v,g,p,y){y.reversedDepth===!0&&(g=-g);let R=a(u,d,m,v,g,p);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):e.push(R)}function c(u,d,m,v,g,p){let y=a(u,d,m,v,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||__),n.length>1&&n.sort(d||Kd),s.length>1&&s.sort(d||Kd)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function y_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Qd,i.set(n,[o])):s>=r.length?(o=new Qd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function M_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new He};break;case"SpotLight":e={position:new nt,direction:new nt,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new He,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new He,groundColor:new He};break;case"RectAreaLight":e={color:new He,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function v_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var S_=0;function b_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T_(i){let t=new M_,e=v_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new We,o=new We;function a(c){let h=0,f=0,u=0,d=0,m=0,v=0,g=0,p=0,y=0,R=0,b=0,O=0,I=0,x=0,E=0,Q=0;c.sort(b_);for(let dt=0,yt=c.length;dt<yt;dt++){let ft=c[dt],Pt=ft.color,mt=ft.intensity,Tt=ft.distance,xt=null;if(ft.shadow&&ft.shadow.map&&(ft.shadow.map.texture.format===Vs?xt=ft.shadow.map.texture:xt=ft.shadow.map.depthTexture||ft.shadow.map.texture),ft.isAmbientLight)h+=Pt.r*mt,f+=Pt.g*mt,u+=Pt.b*mt;else if(ft.isSunLight){let qt=t.get(ft);if(qt.color.copy(ft.color).multiplyScalar(ft.intensity),ft.castShadow){let at=ft.shadow,N=e.get(ft);N.shadowIntensity=at.intensity,N.shadowBias=at.bias,N.shadowNormalBias=at.normalBias,N.shadowRadius=at.radius,N.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),n.sunShadow[m]=N,n.sunShadowMap[m]=xt;let k=at.getViewportCount();for(let ot=0;ot<k;ot++)n.sunShadowMatrix[v+ot]=at.getMatrix(ot),n.sunShadowCascade[v+ot]=at._cascadeData[ot];v+=k,m++}n.sun[d]=qt,d++}else if(ft.isDirectionalLight){let qt=t.get(ft);if(qt.color.copy(ft.color).multiplyScalar(ft.intensity),ft.castShadow){let at=ft.shadow,N=e.get(ft);N.shadowIntensity=at.intensity,N.shadowBias=at.bias,N.shadowNormalBias=at.normalBias,N.shadowRadius=at.radius,N.shadowMapSize=at.mapSize,n.directionalShadow[g]=N,n.directionalShadowMap[g]=xt,n.directionalShadowMatrix[g]=ft.shadow.matrix,O++}n.directional[g]=qt,g++}else if(ft.isSpotLight){let qt=t.get(ft);qt.position.setFromMatrixPosition(ft.matrixWorld),qt.color.copy(Pt).multiplyScalar(mt),qt.distance=Tt,qt.coneCos=Math.cos(ft.angle),qt.penumbraCos=Math.cos(ft.angle*(1-ft.penumbra)),qt.decay=ft.decay,n.spot[y]=qt;let at=ft.shadow;if(ft.map&&(n.spotLightMap[E]=ft.map,E++,at.updateMatrices(ft),ft.castShadow&&Q++),n.spotLightMatrix[y]=at.matrix,ft.castShadow){let N=e.get(ft);N.shadowIntensity=at.intensity,N.shadowBias=at.bias,N.shadowNormalBias=at.normalBias,N.shadowRadius=at.radius,N.shadowMapSize=at.mapSize,n.spotShadow[y]=N,n.spotShadowMap[y]=xt,x++}y++}else if(ft.isRectAreaLight){let qt=t.get(ft);qt.color.copy(Pt).multiplyScalar(mt),qt.halfWidth.set(ft.width*.5,0,0),qt.halfHeight.set(0,ft.height*.5,0),n.rectArea[R]=qt,R++}else if(ft.isPointLight){let qt=t.get(ft);if(qt.color.copy(ft.color).multiplyScalar(ft.intensity),qt.distance=ft.distance,qt.decay=ft.decay,ft.castShadow){let at=ft.shadow,N=e.get(ft);N.shadowIntensity=at.intensity,N.shadowBias=at.bias,N.shadowNormalBias=at.normalBias,N.shadowRadius=at.radius,N.shadowMapSize=at.mapSize,N.shadowCameraNear=at.camera.near,N.shadowCameraFar=at.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=xt,n.pointShadowMatrix[p]=ft.shadow.matrix,I++}n.point[p]=qt,p++}else if(ft.isHemisphereLight){let qt=t.get(ft);qt.skyColor.copy(ft.color).multiplyScalar(mt),qt.groundColor.copy(ft.groundColor).multiplyScalar(mt),n.hemi[b]=qt,b++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let B=n.hash;(B.sunLength!==d||B.directionalLength!==g||B.pointLength!==p||B.spotLength!==y||B.rectAreaLength!==R||B.hemiLength!==b||B.numSunShadows!==m||B.numDirectionalShadows!==O||B.numPointShadows!==I||B.numSpotShadows!==x||B.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=R,n.point.length=p,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-Q,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=Q,B.sunLength=d,B.directionalLength=g,B.pointLength=p,B.spotLength=y,B.rectAreaLength=R,B.hemiLength=b,B.numSunShadows=m,B.numDirectionalShadows=O,B.numPointShadows=I,B.numSpotShadows=x,B.numSpotMaps=E,n.version=S_++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0,g=0,p=h.matrixWorldInverse;for(let y=0,R=c.length;y<R;y++){let b=c[y];if(b.isSunLight){let O=n.sun[f];O.direction.setFromMatrixPosition(b.matrixWorld),O.direction.transformDirection(p),f++}else if(b.isDirectionalLight){let O=n.directional[u];O.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(p),u++}else if(b.isSpotLight){let O=n.spot[m];O.position.setFromMatrixPosition(b.matrixWorld),O.position.applyMatrix4(p),O.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let O=n.rectArea[v];O.position.setFromMatrixPosition(b.matrixWorld),O.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),O.halfWidth.applyMatrix4(o),O.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let O=n.point[d];O.position.setFromMatrixPosition(b.matrixWorld),O.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let O=n.hemi[g];O.direction.setFromMatrixPosition(b.matrixWorld),O.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function jd(i){let t=new T_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function w_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new jd(i),t.set(s,[a])):r>=o.length?(a=new jd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,R_=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],C_=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],tp=new We,ya=new nt,xu=new nt;function I_(i,t,e){let n=new Ds,s=new me,r=new me,o=new An,a=new zl,l=new kl,c={},h=e.maxTextureSize,f={[ks]:Tn,[Tn]:ks,[Le]:Le},u=new Ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:A_,fragmentShader:E_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new hn;m.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=la;let p=this.type;this.render=function(I,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;this.type===Hf&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=la);let Q=i.getRenderTarget(),B=i.getActiveCubeFace(),dt=i.getActiveMipmapLevel(),yt=i.state;yt.setBlending(rr),yt.buffers.depth.getReversed()===!0?yt.buffers.color.setClear(0,0,0,0):yt.buffers.color.setClear(1,1,1,1),yt.buffers.depth.setTest(!0),yt.setScissorTest(!1);let ft=p!==this.type;ft&&x.traverse(function(Pt){Pt.material&&(Array.isArray(Pt.material)?Pt.material.forEach(mt=>mt.needsUpdate=!0):Pt.material.needsUpdate=!0)});for(let Pt=0,mt=I.length;Pt<mt;Pt++){let Tt=I[Pt],xt=Tt.shadow;if(xt===void 0){qe("WebGLShadowMap:",Tt,"has no shadow.");continue}if(xt.autoUpdate===!1&&xt.needsUpdate===!1)continue;s.copy(xt.mapSize);let qt=xt.getFrameExtents();s.multiply(qt),r.copy(xt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/qt.x),s.x=r.x*qt.x,xt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/qt.y),s.y=r.y*qt.y,xt.mapSize.y=r.y));let at=i.state.buffers.depth.getReversed();if(xt.camera._reversedDepth=at,xt.map===null||ft===!0){if(xt.map!==null&&(xt.map.depthTexture!==null&&(xt.map.depthTexture.dispose(),xt.map.depthTexture=null),xt.map.dispose()),this.type===to){if(Tt.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}xt.map=new pi(s.x,s.y,{format:Vs,type:ki,minFilter:oi,magFilter:oi,generateMipmaps:!1}),xt.map.texture.name=Tt.name+".shadowMap",xt.map.depthTexture=new vs(s.x,s.y,li),xt.map.depthTexture.name=Tt.name+".shadowMapDepth",xt.map.depthTexture.format=ji,xt.map.depthTexture.compareFunction=null,xt.map.depthTexture.minFilter=Dn,xt.map.depthTexture.magFilter=Dn}else Tt.isPointLight?(xt.map=new va(s.x),xt.map.depthTexture=new Go(s.x,zi)):(xt.map=new pi(s.x,s.y),xt.map.depthTexture=new vs(s.x,s.y,zi)),xt.map.depthTexture.name=Tt.name+".shadowMap",xt.map.depthTexture.format=ji,this.type===la?(xt.map.depthTexture.compareFunction=at?au:ou,xt.map.depthTexture.minFilter=oi,xt.map.depthTexture.magFilter=oi):(xt.map.depthTexture.compareFunction=null,xt.map.depthTexture.minFilter=Dn,xt.map.depthTexture.magFilter=Dn);xt.camera.updateProjectionMatrix()}xt.map.isWebGLCubeRenderTarget!==!0&&(xt.map.width!==s.x||xt.map.height!==s.y)&&xt.map.setSize(s.x,s.y);let N=xt.map.isWebGLCubeRenderTarget?6:xt.getViewportCount();Tt.isPointLight!==!0&&xt.updateMatrices(Tt,E);let k=(xt.camera.layers.mask&4294967294)!==0?xt.camera.layers:E.layers;for(let ot=0;ot<N;ot++){let F=xt.getCamera(ot);if(Tt.isPointLight){let L=xt.camera,_=xt.matrix,A=Tt.distance||L.far;A!==L.far&&(L.far=A,L.updateProjectionMatrix()),ya.setFromMatrixPosition(Tt.matrixWorld),L.position.copy(ya),xu.copy(L.position),xu.add(R_[ot]),L.up.copy(C_[ot]),L.lookAt(xu),L.updateMatrixWorld(),_.makeTranslation(-ya.x,-ya.y,-ya.z),tp.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),xt._frustum.setFromProjectionMatrix(tp,L.coordinateSystem,L.reversedDepth)}if(xt.map.isWebGLCubeRenderTarget)i.setRenderTarget(xt.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(xt.map),i.clear());let L=xt.getViewport(ot);o.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),yt.viewport(o)}n=xt.getFrustum(ot),b(x,E,F,Tt,k,this.type)}xt.isPointLightShadow!==!0&&this.type===to&&y(xt,E),xt.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(Q,B,dt)};function y(I,x){let E=t.update(v);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null?I.mapPass=new pi(s.x,s.y,{format:Vs,type:ki}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),u.uniforms.shadow_pass.value=I.map.depthTexture,u.uniforms.resolution.value.set(I.map.width,I.map.height),u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(x,null,E,u,v,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(x,null,E,d,v,null)}function R(I,x,E,Q){let B=null,dt=E.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(dt!==void 0)B=dt;else if(B=E.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let yt=B.uuid,ft=x.uuid,Pt=c[yt];Pt===void 0&&(Pt={},c[yt]=Pt);let mt=Pt[ft];mt===void 0&&(mt=B.clone(),Pt[ft]=mt,x.addEventListener("dispose",O)),B=mt}if(B.visible=x.visible,B.wireframe=x.wireframe,Q===to?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:f[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,E.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let yt=i.properties.get(B);yt.light=E}return B}function b(I,x,E,Q,B,dt){if(I.visible===!1)return;if(I.layers.test(B)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&dt===to)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,I.matrixWorld);let Pt=t.update(I),mt=I.material;if(Array.isArray(mt)){let Tt=Pt.groups;for(let xt=0,qt=Tt.length;xt<qt;xt++){let at=Tt[xt],N=mt[at.materialIndex];if(N&&N.visible){let k=R(I,N,Q,dt);I.onBeforeShadow(i,I,x,E,Pt,k,at),i.renderBufferDirect(E,null,Pt,k,I,at),I.onAfterShadow(i,I,x,E,Pt,k,at)}}}else if(mt.visible){let Tt=R(I,mt,Q,dt);I.onBeforeShadow(i,I,x,E,Pt,Tt,null),i.renderBufferDirect(E,null,Pt,Tt,I,null),I.onAfterShadow(i,I,x,E,Pt,Tt,null)}}let ft=I.children;for(let Pt=0,mt=ft.length;Pt<mt;Pt++)b(ft[Pt],x,E,Q,B,dt)}function O(I){I.target.removeEventListener("dispose",O);for(let E in c){let Q=c[E],B=I.target.uuid;B in Q&&(Q[B].dispose(),delete Q[B])}}}function P_(i,t){function e(){let $=!1,Ft=new An,bt=null,Wt=new An(0,0,0,0);return{setMask:function($t){bt!==$t&&!$&&(i.colorMask($t,$t,$t,$t),bt=$t)},setLocked:function($t){$=$t},setClear:function($t,se,we,ee,Ge){Ge===!0&&($t*=ee,se*=ee,we*=ee),Ft.set($t,se,we,ee),Wt.equals(Ft)===!1&&(i.clearColor($t,se,we,ee),Wt.copy(Ft))},reset:function(){$=!1,bt=null,Wt.set(-1,0,0,0)}}}function n(){let $=!1,Ft=!1,bt=null,Wt=null,$t=null;return{setReversed:function(se){if(Ft!==se){let we=t.get("EXT_clip_control");se?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),Ft=se;let ee=$t;$t=null,this.setClear(ee)}},getReversed:function(){return Ft},setTest:function(se){se?P(i.DEPTH_TEST):C(i.DEPTH_TEST)},setMask:function(se){bt!==se&&!$&&(i.depthMask(se),bt=se)},setFunc:function(se){if(Ft&&(se=Sd[se]),Wt!==se){switch(se){case xl:i.depthFunc(i.NEVER);break;case _l:i.depthFunc(i.ALWAYS);break;case yl:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=se}},setLocked:function(se){$=se},setClear:function(se){$t!==se&&($t=se,Ft&&(se=1-se),i.clearDepth(se))},reset:function(){$=!1,bt=null,Wt=null,$t=null,Ft=!1}}}function s(){let $=!1,Ft=null,bt=null,Wt=null,$t=null,se=null,we=null,ee=null,Ge=null;return{setTest:function(Ne){$||(Ne?P(i.STENCIL_TEST):C(i.STENCIL_TEST))},setMask:function(Ne){Ft!==Ne&&!$&&(i.stencilMask(Ne),Ft=Ne)},setFunc:function(Ne,ve,Fe){(bt!==Ne||Wt!==ve||$t!==Fe)&&(i.stencilFunc(Ne,ve,Fe),bt=Ne,Wt=ve,$t=Fe)},setOp:function(Ne,ve,Fe){(se!==Ne||we!==ve||ee!==Fe)&&(i.stencilOp(Ne,ve,Fe),se=Ne,we=ve,ee=Fe)},setLocked:function(Ne){$=Ne},setClear:function(Ne){Ge!==Ne&&(i.clearStencil(Ne),Ge=Ne)},reset:function(){$=!1,Ft=null,bt=null,Wt=null,$t=null,se=null,we=null,ee=null,Ge=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],v=null,g=!1,p=null,y=null,R=null,b=null,O=null,I=null,x=null,E=new He(0,0,0),Q=0,B=!1,dt=null,yt=null,ft=null,Pt=null,mt=null,Tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xt=!1,qt=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(qt=parseFloat(/^WebGL (\d)/.exec(at)[1]),xt=qt>=1):at.indexOf("OpenGL ES")!==-1&&(qt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),xt=qt>=2);let N=null,k={},ot=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),L=new An().fromArray(ot),_=new An().fromArray(F);function A($,Ft,bt,Wt){let $t=new Uint8Array(4),se=i.createTexture();i.bindTexture($,se),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<bt;we++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,$t):i.texImage2D(Ft+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$t);return se}let M={};M[i.TEXTURE_2D]=A(i.TEXTURE_2D,i.TEXTURE_2D,1),M[i.TEXTURE_CUBE_MAP]=A(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),M[i.TEXTURE_2D_ARRAY]=A(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),M[i.TEXTURE_3D]=A(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),P(i.DEPTH_TEST),o.setFunc(Ur),Mt(!1),Ht(kh),P(i.CULL_FACE),Y(rr);function P($){h[$]!==!0&&(i.enable($),h[$]=!0)}function C($){h[$]!==!1&&(i.disable($),h[$]=!1)}function W($,Ft){return $===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Ft&&u[i.READ_FRAMEBUFFER]===Ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Ft),u[i.DRAW_FRAMEBUFFER]=Ft,u[i.READ_FRAMEBUFFER]=Ft,!0):u[$]===Ft?!1:(i.bindFramebuffer($,Ft),u[$]=Ft,!0)}function V($){return $===i.FRAMEBUFFER&&($=i.DRAW_FRAMEBUFFER),u[$]||null}function H($,Ft){let bt=m,Wt=!1;if($){bt=d.get(Ft),bt===void 0&&(bt=[],d.set(Ft,bt));let $t=$.textures;if(bt.length!==$t.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let se=0,we=$t.length;se<we;se++)bt[se]=i.COLOR_ATTACHMENT0+se;bt.length=$t.length,Wt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(bt)}function st($){return v!==$?(i.useProgram($),v=$,!0):!1}let X={[or]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};X[Yf]=i.MIN,X[Zf]=i.MAX;let tt={[Jf]:i.ZERO,[$f]:i.ONE,[Kf]:i.SRC_COLOR,[Hh]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[jf]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[Wh]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[od]:i.CONSTANT_ALPHA,[ad]:i.ONE_MINUS_CONSTANT_ALPHA};function Y($,Ft,bt,Wt,$t,se,we,ee,Ge,Ne){if($===rr){g===!0&&(C(i.BLEND),g=!1);return}if(g===!1&&(P(i.BLEND),g=!0),$!==Wf){if($!==p||Ne!==B){if((y!==or||O!==or)&&(i.blendEquation(i.FUNC_ADD),y=or,O=or),Ne)switch($){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",$);break}else switch($){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",$);break}R=null,b=null,I=null,x=null,E.set(0,0,0),Q=0,p=$,B=Ne}return}$t=$t||Ft,se=se||bt,we=we||Wt,(Ft!==y||$t!==O)&&(i.blendEquationSeparate(X[Ft],X[$t]),y=Ft,O=$t),(bt!==R||Wt!==b||se!==I||we!==x)&&(i.blendFuncSeparate(tt[bt],tt[Wt],tt[se],tt[we]),R=bt,b=Wt,I=se,x=we),(ee.equals(E)===!1||Ge!==Q)&&(i.blendColor(ee.r,ee.g,ee.b,Ge),E.copy(ee),Q=Ge),p=$,B=!1}function wt($,Ft){$.side===Le?C(i.CULL_FACE):P(i.CULL_FACE);let bt=$.side===Tn;Ft&&(bt=!bt),Mt(bt),$.blending===bs&&$.transparent===!1?Y(rr):Y($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Wt=$.stencilWrite;a.setTest(Wt),Wt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),te($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):C(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt($){dt!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),dt=$)}function Ht($){$!==Gf?(P(i.CULL_FACE),$!==yt&&($===kh?i.cullFace(i.BACK):$===Vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):C(i.CULL_FACE),yt=$}function kt($){$!==ft&&(xt&&i.lineWidth($),ft=$)}function te($,Ft,bt){$?(P(i.POLYGON_OFFSET_FILL),(Pt!==Ft||mt!==bt)&&(Pt=Ft,mt=bt,o.getReversed()&&(Ft=-Ft,bt=-bt),i.polygonOffset(Ft,bt))):C(i.POLYGON_OFFSET_FILL)}function lt($){$?P(i.SCISSOR_TEST):C(i.SCISSOR_TEST)}function j($){$===void 0&&($=i.TEXTURE0+Tt-1),N!==$&&(i.activeTexture($),N=$)}function U($,Ft,bt){bt===void 0&&(N===null?bt=i.TEXTURE0+Tt-1:bt=N);let Wt=k[bt];Wt===void 0&&(Wt={type:void 0,texture:void 0},k[bt]=Wt),(Wt.type!==$||Wt.texture!==Ft)&&(N!==bt&&(i.activeTexture(bt),N=bt),i.bindTexture($,Ft||M[$]),Wt.type=$,Wt.texture=Ft)}function Dt(){let $=k[N];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Rt(){try{i.compressedTexImage2D(...arguments)}catch($){Xe("WebGLState:",$)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch($){Xe("WebGLState:",$)}}function _t(){try{i.texSubImage2D(...arguments)}catch($){Xe("WebGLState:",$)}}function Ct(){try{i.texSubImage3D(...arguments)}catch($){Xe("WebGLState:",$)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch($){Xe("WebGLState:",$)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch($){Xe("WebGLState:",$)}}function D(){try{i.texStorage2D(...arguments)}catch($){Xe("WebGLState:",$)}}function w(){try{i.texStorage3D(...arguments)}catch($){Xe("WebGLState:",$)}}function J(){try{i.texImage2D(...arguments)}catch($){Xe("WebGLState:",$)}}function It(){try{i.texImage3D(...arguments)}catch($){Xe("WebGLState:",$)}}function Ut($){return f[$]!==void 0?f[$]:i.getParameter($)}function ae($,Ft){f[$]!==Ft&&(i.pixelStorei($,Ft),f[$]=Ft)}function re($){L.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),L.copy($))}function vt($){_.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),_.copy($))}function Nt($,Ft){let bt=c.get(Ft);bt===void 0&&(bt=new WeakMap,c.set(Ft,bt));let Wt=bt.get($);Wt===void 0&&(Wt=i.getUniformBlockIndex(Ft,$.name),i.uniformBlockBinding(Ft,Wt,Wt),bt.set($,Wt))}function Qt($,Ft,bt){let $t=c.get(Ft).get($);l[$t]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,$t,bt),l[$t]=bt)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},N=null,k={},u={},l={},d=new WeakMap,m=[],v=null,g=!1,p=null,y=null,R=null,b=null,O=null,I=null,x=null,E=new He(0,0,0),Q=0,B=!1,dt=null,yt=null,ft=null,Pt=null,mt=null,L.set(0,0,i.canvas.width,i.canvas.height),_.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:P,disable:C,bindFramebuffer:W,getBoundFramebuffer:V,drawBuffers:H,useProgram:st,setBlending:Y,setMaterial:wt,setFlipSided:Mt,setCullFace:Ht,setLineWidth:kt,setPolygonOffset:te,setScissorTest:lt,activeTexture:j,bindTexture:U,unbindTexture:Dt,compressedTexImage2D:Rt,compressedTexImage3D:Bt,texImage2D:J,texImage3D:It,pixelStorei:ae,getParameter:Ut,updateUBOMapping:Nt,uniformBlockBinding:Qt,texStorage2D:D,texStorage3D:w,texSubImage2D:_t,texSubImage3D:Ct,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Jt,scissor:re,viewport:vt,reset:he}}function L_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(D=>m.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,w){return g?new OffscreenCanvas(D,w):Po("canvas")}function y(D,w,J){let It=1,Ut=Jt(D);if((Ut.width>J||Ut.height>J)&&(It=J/Math.max(Ut.width,Ut.height)),It<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ae=Math.floor(It*Ut.width),re=Math.floor(It*Ut.height);u===void 0&&(u=p(ae,re));let vt=w?p(ae,re):u;return vt.width=ae,vt.height=re,vt.getContext("2d").drawImage(D,0,0,ae,re),qe("WebGLRenderer: Texture has been resized from ("+Ut.width+"x"+Ut.height+") to ("+ae+"x"+re+")."),vt}else return"data"in D&&qe("WebGLRenderer: Image in DataTexture is too big ("+Ut.width+"x"+Ut.height+")."),D;return D}function R(D){return D.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function b(D){i.generateMipmap(D)}function O(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(D,w,J,It,Ut,ae=!1){if(D!==null){if(i[D]!==void 0)return i[D];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let re;It&&(re=t.get("EXT_texture_norm16"),re||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let vt=w;if(w===i.RED&&(J===i.FLOAT&&(vt=i.R32F),J===i.HALF_FLOAT&&(vt=i.R16F),J===i.UNSIGNED_BYTE&&(vt=i.R8),J===i.UNSIGNED_SHORT&&re&&(vt=re.R16_EXT),J===i.SHORT&&re&&(vt=re.R16_SNORM_EXT)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(vt=i.R8UI),J===i.UNSIGNED_SHORT&&(vt=i.R16UI),J===i.UNSIGNED_INT&&(vt=i.R32UI),J===i.BYTE&&(vt=i.R8I),J===i.SHORT&&(vt=i.R16I),J===i.INT&&(vt=i.R32I)),w===i.RG&&(J===i.FLOAT&&(vt=i.RG32F),J===i.HALF_FLOAT&&(vt=i.RG16F),J===i.UNSIGNED_BYTE&&(vt=i.RG8),J===i.UNSIGNED_SHORT&&re&&(vt=re.RG16_EXT),J===i.SHORT&&re&&(vt=re.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(vt=i.RG8UI),J===i.UNSIGNED_SHORT&&(vt=i.RG16UI),J===i.UNSIGNED_INT&&(vt=i.RG32UI),J===i.BYTE&&(vt=i.RG8I),J===i.SHORT&&(vt=i.RG16I),J===i.INT&&(vt=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),J===i.UNSIGNED_INT&&(vt=i.RGB32UI),J===i.BYTE&&(vt=i.RGB8I),J===i.SHORT&&(vt=i.RGB16I),J===i.INT&&(vt=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),J===i.UNSIGNED_INT&&(vt=i.RGBA32UI),J===i.BYTE&&(vt=i.RGBA8I),J===i.SHORT&&(vt=i.RGBA16I),J===i.INT&&(vt=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_SHORT&&re&&(vt=re.RGB16_EXT),J===i.SHORT&&re&&(vt=re.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(vt=i.R11F_G11F_B10F)),w===i.RGBA){let Nt=ae?Io:un.getTransfer(Ut);J===i.FLOAT&&(vt=i.RGBA32F),J===i.HALF_FLOAT&&(vt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(vt=Nt===gn?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&re&&(vt=re.RGBA16_EXT),J===i.SHORT&&re&&(vt=re.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function x(D,w){let J;return D?w===null||w===zi||w===lr?J=i.DEPTH24_STENCIL8:w===li?J=i.DEPTH32F_STENCIL8:w===eo&&(J=i.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===zi||w===lr?J=i.DEPTH_COMPONENT24:w===li?J=i.DEPTH_COMPONENT32F:w===eo&&(J=i.DEPTH_COMPONENT16),J}function E(D,w){return R(D)===!0||D.isFramebufferTexture&&D.minFilter!==Dn&&D.minFilter!==oi?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function Q(D){let w=new WeakRef(D);n.get(D).__ref=w,m.add(w),v.register(D,w,w)}function B(D){let w=n.get(D).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function dt(D){ft(D.target)}function yt(D){Pt(D.target)}function ft(D){D.removeEventListener("dispose",dt),B(D),Tt(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function Pt(D){D.removeEventListener("dispose",yt),B(D),qt(D)}function mt(){for(let D of m){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?Pt(w):ft(w))}m.clear(),f.clear()}function Tt(D){let w=n.get(D);if(w.__webglInit===void 0)return;let J=D.source,It=d.get(J);if(It){let Ut=It[w.__cacheKey];Ut.usedTimes--,Ut.usedTimes===0&&xt(D),Object.keys(It).length===0&&d.delete(J)}n.remove(D)}function xt(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let J=D.source,It=d.get(J);delete It[w.__cacheKey],o.memory.textures--}function qt(D){let w=n.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&ft(J),D.isWebGLCubeRenderTarget)for(let Ut=0;Ut<6;Ut++){if(Array.isArray(w.__webglFramebuffer[Ut]))for(let ae=0;ae<w.__webglFramebuffer[Ut].length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[Ut][ae]);else i.deleteFramebuffer(w.__webglFramebuffer[Ut]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Ut])}else{if(Array.isArray(w.__webglFramebuffer))for(let Ut=0;Ut<w.__webglFramebuffer.length;Ut++)i.deleteFramebuffer(w.__webglFramebuffer[Ut]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Ut=0;Ut<w.__webglColorRenderbuffer.length;Ut++)w.__webglColorRenderbuffer[Ut]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Ut]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let It=D.textures;for(let Ut=0,ae=It.length;Ut<ae;Ut++){let re=n.get(It[Ut]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(It[Ut])}n.remove(D)}let at=0;function N(){at=0}function k(){return at}function ot(D){at=D}function F(){let D=at;return D>=s.maxTextures&&qe("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,D}function L(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function _(D,w){let J=n.get(D);if(D.isVideoTexture&&Ct(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let It=D.image;if(It===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(It.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(J,D,w);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function A(D,w){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Y(J,D,w);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function M(D,w){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Y(J,D,w);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function P(D,w){let J=n.get(D);if(D.version>0&&J.__version!==D.version){wt(J,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}let C={[Rn]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},W={[Dn]:i.NEAREST,[Ql]:i.NEAREST_MIPMAP_NEAREST,[jh]:i.NEAREST_MIPMAP_LINEAR,[oi]:i.LINEAR,[hd]:i.LINEAR_MIPMAP_NEAREST,[ar]:i.LINEAR_MIPMAP_LINEAR},V={[pd]:i.NEVER,[lu]:i.ALWAYS,[md]:i.LESS,[ou]:i.LEQUAL,[gd]:i.EQUAL,[au]:i.GEQUAL,[xd]:i.GREATER,[_d]:i.NOTEQUAL};function H(D,w){let J=w.magFilter,It=w.minFilter;if(w.type===li&&w.format!==ji&&w.format!==rs&&t.has("OES_texture_float_linear")===!1&&((J!==Dn||It!==Dn&&It!==Ql)&&Ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Dn,It=It!==Dn&&It!==oi&&w.mipmaps.length>0?Ql:Dn),i.texParameteri(D,i.TEXTURE_WRAP_S,C[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,C[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,C[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,W[J]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,W[It]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,V[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==jh&&w.minFilter!==ar||w.type===li&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function st(D,w){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",dt),Q(w));let It=w.source,Ut=d.get(It);Ut===void 0&&(Ut={},d.set(It,Ut));let ae=L(w);if(ae!==D.__cacheKey){Ut[ae]===void 0&&(Ut[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Ut[ae].usedTimes++;let re=Ut[D.__cacheKey];re!==void 0&&(Ut[D.__cacheKey].usedTimes--,re.usedTimes===0&&xt(w)),D.__cacheKey=ae,D.__webglTexture=Ut[ae].texture}return J}function X(D,w,J){return Math.floor(Math.floor(D/J)/w)}function tt(D,w,J,It){let ae=D.updateRanges;if(ae.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,It,w.data);else{ae.sort((he,$)=>he.start-$.start);let re=0;for(let he=1;he<ae.length;he++){let $=ae[re],Ft=ae[he],bt=$.start+$.count,Wt=X(Ft.start,w.width,4),$t=X($.start,w.width,4);Ft.start<=bt+1&&Wt===$t&&X(Ft.start+Ft.count-1,w.width,4)===Wt?$.count=Math.max($.count,Ft.start+Ft.count-$.start):(++re,ae[re]=Ft)}ae.length=re+1;let vt=e.getParameter(i.UNPACK_ROW_LENGTH),Nt=e.getParameter(i.UNPACK_SKIP_PIXELS),Qt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let he=0,$=ae.length;he<$;he++){let Ft=ae[he],bt=Math.floor(Ft.start/4),Wt=Math.ceil(Ft.count/4),$t=bt%w.width,se=Math.floor(bt/w.width),we=Wt,ee=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(i.UNPACK_SKIP_ROWS,se),e.texSubImage2D(i.TEXTURE_2D,0,$t,se,we,ee,J,It,w.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,vt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Qt)}}function Y(D,w,J){let It=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(It=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(It=i.TEXTURE_3D);let Ut=st(D,w),ae=w.source;e.bindTexture(It,D.__webglTexture,i.TEXTURE0+J);let re=n.get(ae);if(ae.version!==re.__version||Ut===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ee=un.getPrimaries(un.workingColorSpace),Ge=w.colorSpace===Vi?null:un.getPrimaries(w.colorSpace),Ne=w.colorSpace===Vi||ee===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Nt=y(w.image,!1,s.maxTextureSize);Nt=Xt(w,Nt);let Qt=r.convert(w.format,w.colorSpace),he=r.convert(w.type),$=I(w.internalFormat,Qt,he,w.normalized,w.colorSpace,w.isVideoTexture);H(It,w);let Ft,bt=w.mipmaps,Wt=w.isVideoTexture!==!0,$t=re.__version===void 0||Ut===!0,se=ae.dataReady,we=E(w,Nt);if(w.isDepthTexture)$=x(w.format===rs,w.type),$t&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,$,Nt.width,Nt.height):e.texImage2D(i.TEXTURE_2D,0,$,Nt.width,Nt.height,0,Qt,he,null));else if(w.isDataTexture)if(bt.length>0){Wt&&$t&&e.texStorage2D(i.TEXTURE_2D,we,$,bt[0].width,bt[0].height);for(let ee=0,Ge=bt.length;ee<Ge;ee++)Ft=bt[ee],Wt?se&&e.texSubImage2D(i.TEXTURE_2D,ee,0,0,Ft.width,Ft.height,Qt,he,Ft.data):e.texImage2D(i.TEXTURE_2D,ee,$,Ft.width,Ft.height,0,Qt,he,Ft.data);w.generateMipmaps=!1}else Wt?($t&&e.texStorage2D(i.TEXTURE_2D,we,$,Nt.width,Nt.height),se&&tt(w,Nt,Qt,he)):e.texImage2D(i.TEXTURE_2D,0,$,Nt.width,Nt.height,0,Qt,he,Nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Wt&&$t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,we,$,bt[0].width,bt[0].height,Nt.depth);for(let ee=0,Ge=bt.length;ee<Ge;ee++)if(Ft=bt[ee],w.format!==Gi)if(Qt!==null)if(Wt){if(se)if(w.layerUpdates.size>0){let Ne=mu(Ft.width,Ft.height,w.format,w.type);for(let ve of w.layerUpdates){let Fe=Ft.data.subarray(ve*Ne/Ft.data.BYTES_PER_ELEMENT,(ve+1)*Ne/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ve,Ft.width,Ft.height,1,Qt,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Ft.width,Ft.height,Nt.depth,Qt,Ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,$,Ft.width,Ft.height,Nt.depth,0,Ft.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?se&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Ft.width,Ft.height,Nt.depth,Qt,he,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ee,$,Ft.width,Ft.height,Nt.depth,0,Qt,he,Ft.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Wt&&$t&&e.texStorage2D(i.TEXTURE_2D,we,$,bt[0].width,bt[0].height);for(let ee=0,Ge=bt.length;ee<Ge;ee++)Ft=bt[ee],w.format!==Gi?Qt!==null?Wt?se&&e.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,Ft.width,Ft.height,Qt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,ee,$,Ft.width,Ft.height,0,Ft.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?se&&e.texSubImage2D(i.TEXTURE_2D,ee,0,0,Ft.width,Ft.height,Qt,he,Ft.data):e.texImage2D(i.TEXTURE_2D,ee,$,Ft.width,Ft.height,0,Qt,he,Ft.data)}else if(w.isDataArrayTexture)if(Wt){if($t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,we,$,Nt.width,Nt.height,Nt.depth),se)if(w.layerUpdates.size>0){let ee=mu(Nt.width,Nt.height,w.format,w.type);for(let Ge of w.layerUpdates){let Ne=Nt.data.subarray(Ge*ee/Nt.data.BYTES_PER_ELEMENT,(Ge+1)*ee/Nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,Nt.width,Nt.height,1,Qt,he,Ne)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Nt.width,Nt.height,Nt.depth,Qt,he,Nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Nt.width,Nt.height,Nt.depth,0,Qt,he,Nt.data);else if(w.isData3DTexture)Wt?($t&&e.texStorage3D(i.TEXTURE_3D,we,$,Nt.width,Nt.height,Nt.depth),se&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Nt.width,Nt.height,Nt.depth,Qt,he,Nt.data)):e.texImage3D(i.TEXTURE_3D,0,$,Nt.width,Nt.height,Nt.depth,0,Qt,he,Nt.data);else if(w.isFramebufferTexture){if($t)if(Wt)e.texStorage2D(i.TEXTURE_2D,we,$,Nt.width,Nt.height);else{let ee=Nt.width,Ge=Nt.height;for(let Ne=0;Ne<we;Ne++)e.texImage2D(i.TEXTURE_2D,Ne,$,ee,Ge,0,Qt,he,null),ee>>=1,Ge>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ee=i.canvas;if(ee.getAttribute("content")!=="drawable"&&ee.setAttribute("content","drawable"),Nt.hasAttribute("drawable")||Nt.setAttribute("drawable",""),Nt.parentNode!==ee){ee.appendChild(Nt),f.add(w),ee.onpaint=Fe=>{let Mn=Fe.changedElements;for(let qn of f)Mn.includes(qn.image)&&(qn.needsUpdate=!0)},ee.requestPaint();return}let Ge;try{Ge=ee.getElementImageDefaultSize(Nt)}catch(Fe){if(Fe.name!=="InvalidStateError")throw Fe;ee.requestPaint();return}let Ne=Math.ceil(Ge.width),ve=Math.ceil(Ge.height);if(Ne===0||ve===0)return;($t||D.__width!==Ne||D.__height!==ve)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,ve,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ne,D.__height=ve),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Nt,{width:Ne,height:ve}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(Wt&&$t){let ee=Jt(bt[0]);e.texStorage2D(i.TEXTURE_2D,we,$,ee.width,ee.height)}for(let ee=0,Ge=bt.length;ee<Ge;ee++)Ft=bt[ee],Wt?se&&e.texSubImage2D(i.TEXTURE_2D,ee,0,0,Qt,he,Ft):e.texImage2D(i.TEXTURE_2D,ee,$,Qt,he,Ft);w.generateMipmaps=!1}else if(Wt){if($t){let ee=Jt(Nt);e.texStorage2D(i.TEXTURE_2D,we,$,ee.width,ee.height)}se&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Qt,he,Nt)}else e.texImage2D(i.TEXTURE_2D,0,$,Qt,he,Nt);R(w)&&w.mipmapsAutoUpdate===!0&&b(It),re.__version=ae.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function wt(D,w,J){if(w.image.length!==6)return;let It=st(D,w),Ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+J);let ae=n.get(Ut);if(Ut.version!==ae.__version||It===!0){e.activeTexture(i.TEXTURE0+J);let re=un.getPrimaries(un.workingColorSpace),vt=w.colorSpace===Vi?null:un.getPrimaries(w.colorSpace),Nt=w.colorSpace===Vi||re===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,$=[];for(let ve=0;ve<6;ve++)!Qt&&!he?$[ve]=y(w.image[ve],!0,s.maxCubemapSize):$[ve]=he?w.image[ve].image:w.image[ve],$[ve]=Xt(w,$[ve]);let Ft=$[0],bt=r.convert(w.format,w.colorSpace),Wt=r.convert(w.type),$t=I(w.internalFormat,bt,Wt,w.normalized,w.colorSpace),se=w.isVideoTexture!==!0,we=ae.__version===void 0||It===!0,ee=Ut.dataReady,Ge=E(w,Ft);H(i.TEXTURE_CUBE_MAP,w);let Ne;if(w.isDepthTexture){if($t=x(w.format===rs,w.type),we)if(se)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,$t,Ft.width,Ft.height);else for(let ve=0;ve<6;ve++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,$t,Ft.width,Ft.height,0,bt,Wt,null)}else if(Qt){se&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,$t,Ft.width,Ft.height);for(let ve=0;ve<6;ve++){Ne=$[ve].mipmaps;for(let Fe=0;Fe<Ne.length;Fe++){let Mn=Ne[Fe];w.format!==Gi?bt!==null?se?ee&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe,0,0,Mn.width,Mn.height,bt,Mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe,$t,Mn.width,Mn.height,0,Mn.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe,0,0,Mn.width,Mn.height,bt,Wt,Mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe,$t,Mn.width,Mn.height,0,bt,Wt,Mn.data)}}}else{if(Ne=w.mipmaps,se&&we){Ne.length>0&&Ge++;let ve=Jt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,$t,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(he){se?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,$[ve].width,$[ve].height,bt,Wt,$[ve].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,$t,$[ve].width,$[ve].height,0,bt,Wt,$[ve].data);for(let Fe=0;Fe<Ne.length;Fe++){let qn=Ne[Fe].image[ve].image;se?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe+1,0,0,qn.width,qn.height,bt,Wt,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe+1,$t,qn.width,qn.height,0,bt,Wt,qn.data)}}else{se?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,bt,Wt,$[ve]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,$t,bt,Wt,$[ve]);for(let Fe=0;Fe<Ne.length;Fe++){let Mn=Ne[Fe];se?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe+1,0,0,bt,Wt,Mn.image[ve]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Fe+1,$t,bt,Wt,Mn.image[ve])}}}R(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ae.__version=Ut.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Mt(D,w,J,It,Ut,ae){let re=r.convert(J.format,J.colorSpace),vt=r.convert(J.type),Nt=I(J.internalFormat,re,vt,J.normalized,J.colorSpace),Qt=n.get(w),he=n.get(J);if(he.__renderTarget=w,!Qt.__hasExternalTextures){let $=Math.max(1,w.width>>ae),Ft=Math.max(1,w.height>>ae);Ut===i.TEXTURE_3D||Ut===i.TEXTURE_2D_ARRAY?e.texImage3D(Ut,ae,Nt,$,Ft,w.depth,0,re,vt,null):e.texImage2D(Ut,ae,Nt,$,Ft,0,re,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),_t(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,Ut,he.__webglTexture,0,Bt(w)):(Ut===i.TEXTURE_2D||Ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,It,Ut,he.__webglTexture,ae),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(D,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let It=w.depthTexture,Ut=It&&It.isDepthTexture?It.type:null,ae=x(w.stencilBuffer,Ut),re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(w),ae,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(w),ae,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ae,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,D)}else{let It=w.textures;for(let Ut=0;Ut<It.length;Ut++){let ae=It[Ut],re=r.convert(ae.format,ae.colorSpace),vt=r.convert(ae.type),Nt=I(ae.internalFormat,re,vt,ae.normalized,ae.colorSpace);_t(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(w),Nt,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(w),Nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(D,w,J){let It=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ut=n.get(w.depthTexture);Ut.__renderTarget=w;let ae=It?w.depthTexture.image[0]:w.depthTexture.image;(!Ut.__webglTexture||ae.width!==w.width||ae.height!==w.height)&&(ae.width=w.width,ae.height=w.height,w.depthTexture.needsUpdate=!0),It?P(w.depthTexture,0):_(w.depthTexture,0);let re=Ut.__webglTexture,vt=Bt(w),Nt=It?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Qt=w.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ji)_t(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Qt,Nt,re,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Qt,Nt,re,0);else if(w.depthTexture.format===rs)_t(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Qt,Nt,re,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,Qt,Nt,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(D){let w=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let It=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),It){let Ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,It.removeEventListener("dispose",Ut)};It.addEventListener("dispose",Ut),w.__depthDisposeCallback=Ut}w.__boundDepthTexture=It}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let It=0;It<6;It++)kt(w.__webglFramebuffer[It],D,It);else D.texture.mipmaps.length>0?kt(w.__webglFramebuffer[0],D,0):kt(w.__webglFramebuffer,D,0);else if(J){w.__webglDepthbuffer=[];for(let It=0;It<6;It++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[It]),w.__webglDepthbuffer[It]===void 0)w.__webglDepthbuffer[It]=i.createRenderbuffer(),Ht(w.__webglDepthbuffer[It],D,!1);else{let Ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[It];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,ae)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ht(w.__webglDepthbuffer,D,!1);else{let Ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,ae)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(D,w,J){let It=n.get(D);w!==void 0&&Mt(It.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&te(D)}function j(D){let w=D.texture,J=n.get(D),It=n.get(w);D.addEventListener("dispose",yt),Q(D);let Ut=D.textures,ae=D.isWebGLCubeRenderTarget===!0,re=Ut.length>1;if(re||(It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture()),It.__version=w.version,o.memory.textures++),ae){J.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(w.mipmaps.length>0){J.__webglFramebuffer[vt]=[];for(let Nt=0;Nt<w.mipmaps.length;Nt++)J.__webglFramebuffer[vt][Nt]=i.createFramebuffer()}else J.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let vt=0;vt<w.mipmaps.length;vt++)J.__webglFramebuffer[vt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(re)for(let vt=0,Nt=Ut.length;vt<Nt;vt++){let Qt=n.get(Ut[vt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&_t(D)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let vt=0;vt<Ut.length;vt++){let Nt=Ut[vt];J.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[vt]);let Qt=r.convert(Nt.format,Nt.colorSpace),he=r.convert(Nt.type),$=I(Nt.internalFormat,Qt,he,Nt.normalized,Nt.colorSpace,D.isXRRenderTarget===!0),Ft=Bt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,$,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,J.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(J.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){e.bindTexture(i.TEXTURE_CUBE_MAP,It.__webglTexture),H(i.TEXTURE_CUBE_MAP,w);for(let vt=0;vt<6;vt++)if(w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)Mt(J.__webglFramebuffer[vt][Nt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Nt);else Mt(J.__webglFramebuffer[vt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);R(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(re){for(let vt=0,Nt=Ut.length;vt<Nt;vt++){let Qt=Ut[vt],he=n.get(Qt),$=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&($=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,he.__webglTexture),H($,Qt),Mt(J.__webglFramebuffer,D,Qt,i.COLOR_ATTACHMENT0+vt,$,0),R(Qt)&&b($)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(vt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,It.__webglTexture),H(vt,w),w.mipmaps.length>0)for(let Nt=0;Nt<w.mipmaps.length;Nt++)Mt(J.__webglFramebuffer[Nt],D,w,i.COLOR_ATTACHMENT0,vt,Nt);else Mt(J.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,vt,0);R(w)?b(vt):w.mipmaps.length>0&&i.texParameteri(vt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&te(D)}function U(D){let w=D.textures;for(let J=0,It=w.length;J<It;J++){let Ut=w[J];if(R(Ut)&&Ut.mipmapsAutoUpdate===!0){let ae=O(D),re=n.get(Ut).__webglTexture;e.bindTexture(ae,re),b(ae),e.unbindTexture()}}}let Dt=[];function Rt(D){if(D.samples>0){if(_t(D)===!1){let w=D.textures,J=D.width,It=D.height,Ut=i.COLOR_BUFFER_BIT,ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(D),vt=w.length>1;if(vt)for(let Qt=0;Qt<w.length;Qt++)e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let Qt=0;Qt<w.length;Qt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Ut|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Ut|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[Qt]);let he=n.get(w[Qt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,J,It,0,0,J,It,Ut,i.NEAREST),l===!0&&(Dt.length=0,Dt.push(i.COLOR_ATTACHMENT0+Qt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Dt.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Qt=0;Qt<w.length;Qt++){e.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.RENDERBUFFER,re.__webglColorRenderbuffer[Qt]);let he=n.get(w[Qt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qt,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Bt(D){return Math.min(s.maxSamples,D.samples)}function _t(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ct(D){let w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Xt(D,w){let J=D.colorSpace,It=D.format,Ut=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==Co&&J!==Vi&&(un.getTransfer(J)===gn?(It!==Gi||Ut!==ci)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",J)),w}function Jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.getTextureUnits=k,this.setTextureUnits=ot,this.setTexture2D=_,this.setTexture2DArray=A,this.setTexture3D=M,this.setTextureCube=P,this.rebindTextures=lt,this.setupRenderTarget=j,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=_t,this.dispose=mt}function D_(i,t){function e(n,s=Vi){let r,o=un.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===eo)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===ki)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ru)return i.RGB;if(n===Gi)return i.RGBA;if(n===ji)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===Vs)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===fa||n===da||n===pa||n===ma)if(o===gn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===ac||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc||n===dc||n===pc||n===ga||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return o===gn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gc||n===xc||n===_c||n===yc||n===Mc||n===vc||n===Sc||n===bc||n===Tc||n===wc||n===Ac||n===Ec||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===gn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return o===gn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Nc||n===xa||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ti({vertexShader:N_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends ts{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new wu,p={},y=e.getContextAttributes(),R=null,b=null,O=[],I=[],x=new me,E=null,Q=null,B=new Qn;B.viewport=new An;let dt=new Qn;dt.viewport=new An;let yt=[B,dt],ft=new Kl,Pt=null,mt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let _=O[L];return _===void 0&&(_=new zr,O[L]=_),_.getTargetRaySpace()},this.getControllerGrip=function(L){let _=O[L];return _===void 0&&(_=new zr,O[L]=_),_.getGripSpace()},this.getHand=function(L){let _=O[L];return _===void 0&&(_=new zr,O[L]=_),_.getHandSpace()};function Tt(L){let _=I.indexOf(L.inputSource);if(_===-1)return;let A=O[_];A!==void 0&&(A.update(L.inputSource,L.frame,c||o),A.dispatchEvent({type:L.type,data:L.inputSource}))}function xt(){s.removeEventListener("select",Tt),s.removeEventListener("selectstart",Tt),s.removeEventListener("selectend",Tt),s.removeEventListener("squeeze",Tt),s.removeEventListener("squeezestart",Tt),s.removeEventListener("squeezeend",Tt),s.removeEventListener("end",xt),s.removeEventListener("inputsourceschange",qt);for(let L=0;L<O.length;L++){let _=I[L];_!==null&&(I[L]=null,O[L].disconnect(_))}Pt=null,mt=null,g.reset();for(let L in p)delete p[L];if(t.setRenderTarget(R),d=null,u=null,f=null,s=null,b=null,F.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),Q!==null){let L=Q.camera;L.fov=Q.fov,L.zoom=Q.zoom,L.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(L){c=L},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",Tt),s.addEventListener("selectstart",Tt),s.addEventListener("selectend",Tt),s.addEventListener("squeeze",Tt),s.addEventListener("squeezestart",Tt),s.addEventListener("squeezeend",Tt),s.addEventListener("end",xt),s.addEventListener("inputsourceschange",qt),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let A=null,M=null,P=null;y.depth&&(P=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,A=y.stencil?rs:ji,M=y.stencil?lr:zi);let C={colorFormat:e.RGBA8,depthFormat:P,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(C),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new pi(u.textureWidth,u.textureHeight,{format:Gi,type:ci,depthTexture:new vs(u.textureWidth,u.textureHeight,M,void 0,void 0,void 0,void 0,void 0,void 0,A),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let A={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,A),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new pi(d.framebufferWidth,d.framebufferHeight,{format:Gi,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),F.setContext(s),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function qt(L){for(let _=0;_<L.removed.length;_++){let A=L.removed[_],M=I.indexOf(A);M>=0&&(I[M]=null,O[M].disconnect(A))}for(let _=0;_<L.added.length;_++){let A=L.added[_],M=I.indexOf(A);if(M===-1){for(let C=0;C<O.length;C++)if(C>=I.length){I.push(A),M=C;break}else if(I[C]===null){I[C]=A,M=C;break}if(M===-1)break}let P=O[M];P&&P.connect(A)}}function at(L,_){_===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(_.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let _=L.near,A=L.far;g.texture!==null&&(g.depthNear>0&&(_=g.depthNear),g.depthFar>0&&(A=g.depthFar)),ft.near=dt.near=B.near=_,ft.far=dt.far=B.far=A,(Pt!==ft.near||mt!==ft.far)&&(s.updateRenderState({depthNear:ft.near,depthFar:ft.far}),Pt=ft.near,mt=ft.far),ft.layers.mask=L.layers.mask|6,B.layers.mask=ft.layers.mask&-5,dt.layers.mask=ft.layers.mask&-3;let M=L.parent,P=ft.cameras;at(ft,M);for(let C=0;C<P.length;C++)at(P[C],M);ft.projectionMatrix.copy(B.projectionMatrix),ft.projectionMatrixInverse.copy(B.projectionMatrixInverse),Q===null&&L.isPerspectiveCamera&&(Q={camera:L,fov:L.fov,zoom:L.zoom}),N(L,ft,M)};function N(L,_,A){A===null?L.matrix.copy(_.matrixWorld):(L.matrix.copy(A.matrixWorld),L.matrix.invert(),L.matrix.multiply(_.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(_.projectionMatrix),L.projectionMatrixInverse.copy(_.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Do*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return ft},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(L){l=L,u!==null&&(u.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(ft)},this.getCameraTexture=function(L){return p[L]};let k=null;function ot(L,_){if(h=_.getViewerPose(c||o),m=_,h!==null){let A=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let M=!1;A.length!==ft.cameras.length&&(ft.cameras.length=0,M=!0);for(let V=0;V<A.length;V++){let H=A[V],st=null;if(d!==null)st=d.getViewport(H);else{let tt=f.getViewSubImage(u,H);st=tt.viewport,V===0&&(t.setRenderTargetTextures(b,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(b))}let X=yt[V];X===void 0&&(X=new Qn,X.layers.enable(V),X.viewport=new An,yt[V]=X),X.matrix.fromArray(H.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(H.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(st.x,st.y,st.width,st.height),V===0&&(ft.matrix.copy(X.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale)),M===!0&&ft.cameras.push(X)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let V=f.getDepthInformation(A[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(P&&P.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let V=0;V<A.length;V++){let H=A[V].camera;if(H){let st=p[H];st||(st=new Vo,p[H]=st);let X=f.getCameraImage(H);st.sourceTexture=X}}}}for(let A=0;A<O.length;A++){let M=I[A],P=O[A];M!==null&&P!==void 0&&P.update(M,_,c||o)}k&&k(L,_),_.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_}),m=null}let F=new ep;F.setAnimationLoop(ot),this.setAnimationLoop=function(L){k=L},this.dispose=function(){}}},F_=new We,up=new Ke;up.set(-1,0,0,0,1,0,0,0,1);function O_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,R,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,R):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),R=y.envMap,b=y.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(up),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=R*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,t,e,n){let s={},r={};function o(y,R){let b=R.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,R){let b=s[y.id];b===void 0&&(m(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",g));let O=R.program;n.updateUBOMapping(y,O);let I=t.render.frame;r[y.id]!==I&&(c(y),r[y.id]=I)}function l(y){let R=i.createBuffer(),b=y.__size,O=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,b,O),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(y){let R=s[y.id],b=y.uniforms,O=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let I=0,x=b.length;I<x;I++){let E=b[I];if(Array.isArray(E))for(let Q=0,B=E.length;Q<B;Q++)h(E[Q],I,Q,O);else h(E,I,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,R,b,O){if(u(y,R,b,O)===!0){let I=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let Q=0;Q<x.length;Q++){let B=x[Q],dt=v(B,!0);f(B,y.__data,E),E+=dt.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,y.__data)}}function f(y,R,b){typeof y=="number"||typeof y=="boolean"?R[b]=y:y.isMatrix3?(R[b]=y.elements[0],R[b+1]=y.elements[1],R[b+2]=y.elements[2],R[b+3]=0,R[b+4]=y.elements[3],R[b+5]=y.elements[4],R[b+6]=y.elements[5],R[b+7]=0,R[b+8]=y.elements[6],R[b+9]=y.elements[7],R[b+10]=y.elements[8],R[b+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-b),b):y.toArray(R,b)}function u(y,R,b,O){let I=y.value,x=R+"_"+b;if(Array.isArray(I)){O[x]===void 0&&(O[x]=[]);let E=O[x],Q=!1;for(let B=0;B<I.length;B++)d(I[B],E,B)===!0&&(Q=!0);return Q}return d(I,O,x)}function d(y,R,b){if(R[b]===void 0)return typeof y=="number"||typeof y=="boolean"?R[b]=y:ArrayBuffer.isView(y)?R[b]=y.slice():R[b]=y.clone(),!0;{let O=R[b];if(typeof y=="number"||typeof y=="boolean"){if(O!==y)return R[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(O.equals(y)===!1)return O.copy(y),!0}}return!1}function m(y){let R=y.uniforms,b=0,O=16;for(let x=0,E=R.length;x<E;x++){let Q=Array.isArray(R[x])?R[x]:[R[x]];for(let B=0,dt=Q.length;B<dt;B++){let yt=Q[B],ft=Array.isArray(yt.value)?yt.value:[yt.value],Pt=Array.isArray(R[x])||Array.isArray(yt.value),mt=b;for(let xt=0,qt=ft.length;xt<qt;xt++){let at=ft[xt],N=v(at,Pt),k=b%O,ot=k%N.boundary,F=k+ot;b+=ot,F!==0&&O-F<N.storage&&(b+=O-F),xt===0&&(mt=b),b+=N.storage}let Tt=yt.type==="int"?Int32Array:yt.type==="uint"?Uint32Array:Float32Array;yt.__data=new Tt((b-mt)/Float32Array.BYTES_PER_ELEMENT),yt.__offset=mt}}let I=b%O;return I>0&&(b+=O-I),y.__size=b,y.__cache={},this}function v(y,R){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let R=y.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function k_(){return os===null&&(os=new Bo(z_,16,16,Vs,ki),os.name="DFG_LUT",os.minFilter=oi,os.magFilter=oi,os.wrapS=$i,os.wrapT=$i,os.generateMipmaps=!1,os.needsUpdate=!0),os}var Wc=class{constructor(t={}){let{canvas:e=yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ci}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,g=new Set([rc,sc,ic]),p=new Set([ci,zi,eo,lr,tc,ec]),y=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,I=null,x=[],E=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,dt=!1,yt=null,ft=null,Pt=null,mt=null;this._outputColorSpace=Yn;let Tt=0,xt=0,qt=null,at=-1,N=null,k=new An,ot=new An,F=null,L=new He(0),_=0,A=e.width,M=e.height,P=1,C=null,W=null,V=new An(0,0,A,M),H=new An(0,0,A,M),st=!1,X=new Ds,tt=new Cl,Y=!1,wt=!1,Mt=new We,Ht=new nt,kt=new An,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function j(){return qt===null?P:1}let U=n;function Dt(T,ut){return e.getContext(T,ut)}let Rt,Bt,_t,Ct,Xt,Jt,D,w,J,It,Ut,ae,re,vt,Nt,Qt,he,$,Ft,bt,Wt,$t,se;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ge,!1),e.addEventListener("webglcontextrestored",Ne,!1),e.addEventListener("webglcontextcreationerror",ve,!1),U===null){let ut="webgl2";if(U=Dt(ut,T),U===null)throw Dt(ut)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(T){throw e.removeEventListener("webglcontextlost",Ge,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",ve,!1),Xe("WebGLRenderer: "+T.message),T}function we(){Rt=new K1(U),Rt.init(),Wt=new D_(U,Rt),Bt=new k1(U,Rt,t,Wt),_t=new P_(U,Rt),Bt.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),ft=U.createFramebuffer(),Pt=U.createFramebuffer(),mt=U.createFramebuffer(),Ct=new tx(U),Xt=new x_,Jt=new L_(U,Rt,_t,Xt,Bt,Wt,Ct),D=new $1(B),w=new jm(U),$t=new B1(U,w),J=new Q1(U,w,Ct,$t),It=new nx(U,J,w,$t,Ct),$=new ex(U,Bt,Jt),Nt=new G1(Xt),Ut=new g_(B,D,Rt,Bt,$t,Nt),ae=new O_(B,Xt),re=new y_,vt=new w_(Rt),he=new O1(B,D,_t,It,m,l),Qt=new I_(B,It,Bt),se=new B_(U,Ct,Bt,_t),Ft=new z1(U,Rt,Ct),bt=new j1(U,Rt,Ct),Ct.programs=Ut.programs,B.capabilities=Bt,B.extensions=Rt,B.properties=Xt,B.renderLists=re,B.shadowMap=Qt,B.state=_t,B.info=Ct}v!==ci&&(Q=new sx(v,e.width,e.height,a,s,r));let ee=new Au(B,U);this.xr=ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(T){T===void 0||T===P||(P=T,this.setSize(A,M,!1))},this.getSize=function(T){return T.set(A,M)},this.setSize=function(T,ut,et=!0){if(ee.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}A=T,M=ut,e.width=Math.floor(T*P),e.height=Math.floor(ut*P),et===!0&&(e.style.width=T+"px",e.style.height=ut+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,T,ut)},this.getDrawingBufferSize=function(T){return T.set(A*P,M*P).floor()},this.setDrawingBufferSize=function(T,ut,et){A=T,M=ut,P=et,e.width=Math.floor(T*et),e.height=Math.floor(ut*et),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,T,ut)},this.setEffects=function(T){if(v===ci){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let ut=0;ut<T.length;ut++)if(T[ut].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(V)},this.setViewport=function(T,ut,et,pt){T.isVector4?V.set(T.x,T.y,T.z,T.w):V.set(T,ut,et,pt),_t.viewport(k.copy(V).multiplyScalar(j()).round())},this.getScissor=function(T){return T.copy(H)},this.setScissor=function(T,ut,et,pt){T.isVector4?H.set(T.x,T.y,T.z,T.w):H.set(T,ut,et,pt),_t.scissor(ot.copy(H).multiplyScalar(j()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(T){_t.setScissorTest(st=T)},this.setOpaqueSort=function(T){C=T},this.setTransparentSort=function(T){W=T},this.getClearColor=function(T){return T.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(T=!0,ut=!0,et=!0){let pt=0;if(T){let Et=!1;if(qt!==null){let le=qt.texture.format;Et=g.has(le)}if(Et){let le=qt.texture.type,Me=p.has(le),fe=he.getClearColor(),ye=he.getClearAlpha(),Pe=fe.r,ke=fe.g,tn=fe.b;Me?(y[0]=Pe,y[1]=ke,y[2]=tn,y[3]=ye,U.clearBufferuiv(U.COLOR,0,y)):(R[0]=Pe,R[1]=ke,R[2]=tn,R[3]=ye,U.clearBufferiv(U.COLOR,0,R))}else pt|=U.COLOR_BUFFER_BIT}ut&&(pt|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(pt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),pt!==0&&U.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),yt=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ge,!1),e.removeEventListener("webglcontextrestored",Ne,!1),e.removeEventListener("webglcontextcreationerror",ve,!1),Q!==null&&Q.dispose(),he.dispose(),re.dispose(),vt.dispose(),Jt.dispose(),Xt.dispose(),D.dispose(),It.dispose(),J.dispose(),$t.dispose(),se.dispose(),Ut.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",q),ee.removeEventListener("sessionend",Z),ct.stop()};function Ge(T){T.preventDefault(),Lo("WebGLRenderer: Context Lost."),dt=!0}function Ne(){Lo("WebGLRenderer: Context Restored."),dt=!1;let T=Ct.autoReset,ut=Qt.enabled,et=Qt.autoUpdate,pt=Qt.needsUpdate,Et=Qt.type;we(),Ct.autoReset=T,Qt.enabled=ut,Qt.autoUpdate=et,Qt.needsUpdate=pt,Qt.type=Et}function ve(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Fe(T){let ut=T.target;ut.removeEventListener("dispose",Fe),Mn(ut)}function Mn(T){qn(T),Xt.remove(T)}function qn(T){let ut=Xt.get(T).programs;ut!==void 0&&(ut.forEach(function(et){Ut.releaseProgram(et)}),(T.isShaderMaterial||T.isNodeMaterial)&&Ut.releaseShaderCache(T))}this.renderBufferDirect=function(T,ut,et,pt,Et,le){ut===null&&(ut=te);let Me=Et.isMesh&&Et.matrixWorld.determinantAffine()<0,fe=ue(T,ut,et,pt,Et);_t.setMaterial(pt,Me);let ye=et.index,Pe=1;if(pt.wireframe===!0){if(ye=J.getWireframeAttribute(et),ye===void 0)return;Pe=2}let ke=et.drawRange,tn=et.attributes.position,Ce=ke.start*Pe,Qe=(ke.start+ke.count)*Pe;le!==null&&(Ce=Math.max(Ce,le.start*Pe),Qe=Math.min(Qe,(le.start+le.count)*Pe)),ye!==null?(Ce=Math.max(Ce,0),Qe=Math.min(Qe,ye.count)):tn!=null&&(Ce=Math.max(Ce,0),Qe=Math.min(Qe,tn.count));let En=Qe-Ce;if(En<0||En===1/0)return;$t.setup(Et,pt,fe,et,ye);let pn,_n=Ft;if(ye!==null&&(pn=w.get(ye),_n=bt,_n.setIndex(pn)),Et.isMesh)pt.wireframe===!0?(_t.setLineWidth(pt.wireframeLinewidth*j()),_n.setMode(U.LINES)):_n.setMode(U.TRIANGLES);else if(Et.isLine){let Xn=pt.linewidth;Xn===void 0&&(Xn=1),_t.setLineWidth(Xn*j()),Et.isLineSegments?_n.setMode(U.LINES):Et.isLineLoop?_n.setMode(U.LINE_LOOP):_n.setMode(U.LINE_STRIP)}else Et.isPoints?_n.setMode(U.POINTS):Et.isSprite&&_n.setMode(U.TRIANGLES);if(Et.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))_n.renderMultiDraw(Et._multiDrawStarts,Et._multiDrawCounts,Et._multiDrawCount);else{let Xn=Et._multiDrawStarts,De=Et._multiDrawCounts,Bn=Et._multiDrawCount,an=ye?w.get(ye).bytesPerElement:1,Xi=Xt.get(pt).currentProgram.getUniforms();for(let Un=0;Un<Bn;Un++)Xi.setValue(U,"_gl_DrawID",Un),_n.render(Xn[Un]/an,De[Un])}else if(Et.isInstancedMesh)_n.renderInstances(Ce,En,Et.count);else if(et.isInstancedBufferGeometry){let Xn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,De=Math.min(et.instanceCount,Xn);_n.renderInstances(Ce,En,De)}else _n.render(Ce,En)};function ws(T,ut,et,pt){yt!==null&&T.isNodeMaterial&&yt.setObject(pt,T),Y===!0&&Nt.setState(T,et,!1),T.transparent===!0&&T.side===Le&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,Kt(T,ut,pt),T.side=ks,T.needsUpdate=!0,Kt(T,ut,pt),T.side=Le):Kt(T,ut,pt)}this.compile=function(T,ut,et=null){et===null&&(et=T),yt!==null&&yt.renderStart(T,ut,et),I=vt.get(et),I.init(ut),E.push(I),et.traverseVisible(function(Et){Et.isLight&&Et.layers.test(ut.layers)&&(I.pushLight(Et),Et.castShadow&&I.pushShadow(Et))}),T!==et&&T.traverseVisible(function(Et){Et.isLight&&Et.layers.test(ut.layers)&&(I.pushLight(Et),Et.castShadow&&I.pushShadow(Et))}),I.setupLights(),yt!==null&&yt.updateLights(I.state.lightsArray),wt=this.localClippingEnabled,Y=Nt.init(this.clippingPlanes,wt),Y===!0&&Nt.setGlobalState(this.clippingPlanes,ut),yt!==null&&Qt.render(I.state.shadowsArray,et,ut);let pt=new Set;return T.traverse(function(Et){if(!(Et.isMesh||Et.isPoints||Et.isLine||Et.isSprite))return;let le=Et.material;if(le)if(Array.isArray(le))for(let Me=0;Me<le.length;Me++){let fe=le[Me];ws(fe,et,ut,Et),pt.add(fe)}else ws(le,et,ut,Et),pt.add(le)}),I=E.pop(),yt!==null&&yt.renderEnd(),pt},this.compileAsync=function(T,ut,et=null){let pt=this.compile(T,ut,et);return new Promise(Et=>{function le(){if(pt.forEach(function(Me){let ye=Xt.get(Me).currentProgram;(ye===void 0||ye.isReady())&&pt.delete(Me)}),pt.size===0){Et(T);return}setTimeout(le,10)}Rt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let As=null;function ro(T){As&&As(T)}function q(){ct.stop()}function Z(){ct.start()}let ct=new ep;ct.setAnimationLoop(ro),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(T){As=T,ee.setAnimationLoop(T),T===null?ct.stop():ct.start()},ee.addEventListener("sessionstart",q),ee.addEventListener("sessionend",Z),this.render=function(T,ut){if(ut!==void 0&&ut.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(dt===!0)return;yt!==null&&yt.renderStart(T,ut);let et=ee.enabled===!0&&ee.isPresenting===!0,pt=Q!==null&&(qt===null||et)&&Q.begin(B,qt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(ut),ut=ee.getCamera()),T.isScene===!0&&T.onBeforeRender(B,T,ut,qt),I=vt.get(T,E.length),I.init(ut),I.state.textureUnits=Jt.getTextureUnits(),E.push(I),Mt.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),ut.isArrayCamera?tt.setFromArrayCamera(ut):X.setFromProjectionMatrix(Mt,bi,ut.reversedDepth),wt=this.localClippingEnabled,Y=Nt.init(this.clippingPlanes,wt),O=re.get(T,x.length),O.init(),x.push(O),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){let Me=B.xr.getDepthSensingMesh();Me!==null&&ht(Me,ut,-1/0,B.sortObjects)}ht(T,ut,0,B.sortObjects),O.finish(),yt!==null&&yt.updateLights(I.state.lightsArray),B.sortObjects===!0&&O.sort(C,W),lt=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,lt&&he.addToRenderList(O,T),this.info.autoReset===!0&&this.info.reset(),Y===!0&&Nt.beginShadows();let Et=I.state.shadowsArray;if(Qt.render(Et,T,ut),Y===!0&&Nt.endShadows(),(pt&&Q.hasRenderPass())===!1){let Me=O.opaque,fe=O.transmissive;if(I.setupLights(),ut.isArrayCamera){let ye=ut.cameras;if(fe.length>0)for(let Pe=0,ke=ye.length;Pe<ke;Pe++){let tn=ye[Pe];Gt(Me,fe,T,tn)}lt&&he.render(T);for(let Pe=0,ke=ye.length;Pe<ke;Pe++){let tn=ye[Pe];rt(O,T,tn,tn.viewport)}}else fe.length>0&&Gt(Me,fe,T,ut),lt&&he.render(T),rt(O,T,ut)}qt!==null&&xt===0&&(Jt.updateMultisampleRenderTarget(qt),Jt.updateRenderTargetMipmap(qt)),pt&&Q.end(B),T.isScene===!0&&T.onAfterRender(B,T,ut),$t.resetDefaultState(),at=-1,N=null,E.pop(),E.length>0?(I=E[E.length-1],Jt.setTextureUnits(I.state.textureUnits),Y===!0&&Nt.setGlobalState(B.clippingPlanes,I.state.camera)):I=null,x.pop(),x.length>0?O=x[x.length-1]:O=null,yt!==null&&yt.renderEnd()};function ht(T,ut,et,pt){if(T.visible===!1)return;if(T.layers.test(ut.layers)){if(T.isGroup)et=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(ut);else if(T.isLight)I.pushLight(T),T.castShadow&&I.pushShadow(T);else if(T.isSprite){let Me=ut.isArrayCamera?tt:X;if(!T.frustumCulled||T.intersectsFrustum(Me)){pt&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let fe=It.update(T),ye=T.material;ye.visible&&O.push(T,fe,ye,et,kt.z,null,ut)}}else if(T.isMesh||T.isLine||T.isPoints){let Me=ut.isArrayCamera?tt:X;if(!T.frustumCulled||T.intersectsFrustum(Me)){let fe=It.update(T),ye=T.material;if(pt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),kt.copy(fe.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(ye)){let Pe=fe.groups;for(let ke=0,tn=Pe.length;ke<tn;ke++){let Ce=Pe[ke],Qe=ye[Ce.materialIndex];Qe&&Qe.visible&&O.push(T,fe,Qe,et,kt.z,Ce,ut)}}else ye.visible&&O.push(T,fe,ye,et,kt.z,null,ut)}}}let le=T.children;for(let Me=0,fe=le.length;Me<fe;Me++)ht(le[Me],ut,et,pt)}function rt(T,ut,et,pt){let{opaque:Et,transmissive:le,transparent:Me}=T;I.setupLightsView(et),Y===!0&&Nt.setGlobalState(B.clippingPlanes,et),pt&&_t.viewport(k.copy(pt)),Et.length>0&&ie(Et,ut,et),le.length>0&&ie(le,ut,et),Me.length>0&&ie(Me,ut,et),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Gt(T,ut,et,pt){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[pt.id]===void 0){let Ce=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[pt.id]=new pi(1,1,{generateMipmaps:!0,type:Ce?ki:ci,minFilter:ar,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:un.workingColorSpace})}let le=I.state.transmissionRenderTarget[pt.id],Me=pt.viewport||k;le.setSize(Me.z*B.transmissionResolutionScale,Me.w*B.transmissionResolutionScale);let fe=B.getRenderTarget(),ye=B.getActiveCubeFace(),Pe=B.getActiveMipmapLevel();B.setRenderTarget(le),B.getClearColor(L),_=B.getClearAlpha(),_<1&&B.setClearColor(16777215,.5),B.clear(),lt&&he.render(et);let ke=B.toneMapping;B.toneMapping=ss;let tn=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),I.setupLightsView(pt),Y===!0&&Nt.setGlobalState(B.clippingPlanes,pt),ie(T,et,pt),Jt.updateMultisampleRenderTarget(le),Jt.updateRenderTargetMipmap(le),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Qe=0,En=ut.length;Qe<En;Qe++){let pn=ut[Qe],{object:_n,geometry:Xn,material:De,group:Bn}=pn;if(De.side===Le&&_n.layers.test(pt.layers)){let an=De.side;De.side=Tn,De.needsUpdate=!0,At(_n,et,pt,Xn,De,Bn),De.side=an,De.needsUpdate=!0,Ce=!0}}Ce===!0&&(Jt.updateMultisampleRenderTarget(le),Jt.updateRenderTargetMipmap(le))}B.setRenderTarget(fe,ye,Pe),B.setClearColor(L,_),tn!==void 0&&(pt.viewport=tn),B.toneMapping=ke}function ie(T,ut,et){let pt=ut.isScene===!0?ut.overrideMaterial:null;for(let Et=0,le=T.length;Et<le;Et++){let Me=T[Et],{object:fe,geometry:ye,group:Pe}=Me,ke=Me.material;ke.allowOverride===!0&&pt!==null&&(ke=pt),fe.layers.test(et.layers)&&At(fe,ut,et,ye,ke,Pe)}}function At(T,ut,et,pt,Et,le){yt!==null&&Et.isNodeMaterial&&yt.setObject(T,Et),T.onBeforeRender(B,ut,et,pt,Et,le),T.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Et.onBeforeRender(B,ut,et,pt,T,le),Et.transparent===!0&&Et.side===Le&&Et.forceSinglePass===!1?(Et.side=Tn,Et.needsUpdate=!0,B.renderBufferDirect(et,ut,pt,Et,T,le),Et.side=ks,Et.needsUpdate=!0,B.renderBufferDirect(et,ut,pt,Et,T,le),Et.side=Le):B.renderBufferDirect(et,ut,pt,Et,T,le),T.onAfterRender(B,ut,et,pt,Et,le)}function Se(T){let ut=0;for(let et of T)et.texture!==null&&ut++;return ut}function Kt(T,ut,et){ut.isScene!==!0&&(ut=te);let pt=Xt.get(T),Et=I.state.lights,le=I.state.shadowsArray,Me=Et.state.version,fe=Ut.getParameters(T,Et.state,le,ut,et,I.state.lightProbeGridArray),ye=Ut.getProgramCacheKey(fe),Pe=pt.programs;pt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?ut.environment:null,pt.fog=ut.fog;let ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;pt.envMap=D.get(T.envMap||pt.environment,ke),pt.envMapRotation=pt.environment!==null&&T.envMap===null?ut.environmentRotation:T.envMapRotation,Pe===void 0&&(T.addEventListener("dispose",Fe),Pe=new Map,pt.programs=Pe,pt.programVariants=new Map);let tn=Pe.get(ye);if(tn!==void 0){if(pt.currentProgram===tn&&pt.lightsStateVersion===Me)return pe(T,fe),tn}else fe.uniforms=Ut.getUniforms(T),yt!==null&&T.isNodeMaterial&&yt.build(T,et,fe),T.onBeforeCompile(fe,B),tn=Ut.acquireProgram(fe,ye),Pe.set(ye,tn),pt.uniforms=fe.uniforms;let Ce=pt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=Nt.uniform),pe(T,fe),pt.needsLights=be(T),pt.lightsStateVersion=Me,pt.needsLights&&(Ce.ambientLightColor.value=Et.state.ambient,Ce.sunLights.value=Et.state.sun,Ce.sunLightShadows.value=Et.state.sunShadow,Ce.directionalLights.value=Et.state.directional,Ce.directionalLightShadows.value=Et.state.directionalShadow,Ce.spotLights.value=Et.state.spot,Ce.spotLightShadows.value=Et.state.spotShadow,Ce.rectAreaLights.value=Et.state.rectArea,Ce.ltc_1.value=Et.state.rectAreaLTC1,Ce.ltc_2.value=Et.state.rectAreaLTC2,Ce.pointLights.value=Et.state.point,Ce.pointLightShadows.value=Et.state.pointShadow,Ce.hemisphereLights.value=Et.state.hemi,Ce.sunShadowMatrix.value=Et.state.sunShadowMatrix,Ce.sunShadowCascade.value=Et.state.sunShadowCascade,Ce.directionalShadowMatrix.value=Et.state.directionalShadowMatrix,Ce.spotLightMatrix.value=Et.state.spotLightMatrix,Ce.spotLightMap.value=Et.state.spotLightMap,Ce.pointShadowMatrix.value=Et.state.pointShadowMatrix),pt.numLightProbeGrids=Se(I.state.lightProbeGridArray),pt.currentProgram=tn,pt.uniformsList=null,tn}function jt(T,ut,et,pt,Et){let le=Xt.get(T),Me=le.currentProgram.id+","+pt+","+Et,fe=le.programVariants.get(Me);return fe===void 0?(fe=Kt(T,ut,et),le.programVariants.set(Me,fe)):(le.currentProgram=fe,le.uniformsList=null,le.outputColorSpace=pt,le.toneMapping=Et),fe}function _e(T){if(T.uniformsList===null){let ut=T.currentProgram.getUniforms();T.uniformsList=no.seqWithValue(ut.seq,T.uniforms)}return T.uniformsList}function pe(T,ut){let et=Xt.get(T);et.outputColorSpace=ut.outputColorSpace,et.batching=ut.batching,et.batchingColor=ut.batchingColor,et.instancing=ut.instancing,et.instancingColor=ut.instancingColor,et.instancingMorph=ut.instancingMorph,et.skinning=ut.skinning,et.morphTargets=ut.morphTargets,et.morphNormals=ut.morphNormals,et.morphColors=ut.morphColors,et.morphTargetsCount=ut.morphTargetsCount,et.numClippingPlanes=ut.numClippingPlanes,et.numIntersection=ut.numClipIntersection,et.vertexAlphas=ut.vertexAlphas,et.vertexTangents=ut.vertexTangents,et.toneMapping=ut.toneMapping}function ue(T,ut,et,pt,Et){ut.isScene!==!0&&(ut=te),Jt.resetTextureUnits();let le=ut.fog,Me=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial?ut.environment:null,fe=qt===null?B.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:un.workingColorSpace,ye=pt.isMeshStandardMaterial||pt.isMeshLambertMaterial&&!pt.envMap||pt.isMeshPhongMaterial&&!pt.envMap,Pe=D.get(pt.envMap||Me,ye),ke=pt.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,tn=!!et.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),Ce=!!et.morphAttributes.position,Qe=!!et.morphAttributes.normal,En=!!et.morphAttributes.color,pn=ss;pt.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(pn=B.toneMapping);let _n=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Xn=_n!==void 0?_n.length:0,De=Xt.get(pt),Bn=I.state.lights;if(Y===!0&&(wt===!0||T!==N)){let en=T===N&&pt.id===at;Nt.setState(pt,T,en)}let an=!1,Xi=!1;pt.version===De.__version?De.needsLights&&De.lightsStateVersion!==Bn.state.version||Et.isBatchedMesh&&De.batching===!1||!Et.isBatchedMesh&&De.batching===!0||Et.isBatchedMesh&&De.batchingColor===!0&&Et._colorsTexture===null||Et.isBatchedMesh&&De.batchingColor===!1&&Et._colorsTexture!==null||Et.isInstancedMesh&&De.instancing===!1||!Et.isInstancedMesh&&De.instancing===!0||Et.isSkinnedMesh&&De.skinning===!1||!Et.isSkinnedMesh&&De.skinning===!0||Et.isInstancedMesh&&De.instancingColor===!0&&Et.instanceColor===null||Et.isInstancedMesh&&De.instancingColor===!1&&Et.instanceColor!==null||Et.isInstancedMesh&&De.instancingMorph===!0&&Et.morphTexture===null||Et.isInstancedMesh&&De.instancingMorph===!1&&Et.morphTexture!==null||De.envMap!==Pe||pt.fog===!0&&De.fog!==le||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Nt.numPlanes||De.numIntersection!==Nt.numIntersection)||De.vertexAlphas!==ke||De.vertexTangents!==tn||De.morphTargets!==Ce||De.morphNormals!==Qe||De.morphColors!==En||De.morphTargetsCount!==Xn||De.numLightProbeGrids!==Se(I.state.lightProbeGridArray)?an=!0:(De.outputColorSpace!==fe||De.toneMapping!==pn)&&(Xi=!0):(an=!0,De.__version=pt.version);let Un=De.currentProgram;(an===!0||Xi===!0)&&(Un=Xi===!0?jt(pt,ut,Et,fe,pn):Kt(pt,ut,Et),yt&&pt.isNodeMaterial&&yt.onUpdateProgram(pt,Un,De));let vi=!1,hi=!1,us=!1,ln=Un.getUniforms(),In=De.uniforms;if(_t.useProgram(Un.program)&&(vi=!0,hi=!0,us=!0),pt.id!==at&&(at=pt.id,hi=!0),vi||N!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ln.setValue(U,"projectionMatrix",T.projectionMatrix),ln.setValue(U,"viewMatrix",T.matrixWorldInverse);let vn=ln.map.cameraPosition;vn!==void 0&&vn.setValue(U,Ht.setFromMatrixPosition(T.matrixWorld)),Bt.logarithmicDepthBuffer&&ln.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&ln.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),N!==T&&(N=T,hi=!0,us=!0)}if(De.needsLights&&(Bn.state.sunShadowMap.length>0&&ln.setValue(U,"sunShadowMap",Bn.state.sunShadowMap,Jt),Bn.state.directionalShadowMap.length>0&&ln.setValue(U,"directionalShadowMap",Bn.state.directionalShadowMap,Jt),Bn.state.spotShadowMap.length>0&&ln.setValue(U,"spotShadowMap",Bn.state.spotShadowMap,Jt),Bn.state.pointShadowMap.length>0&&ln.setValue(U,"pointShadowMap",Bn.state.pointShadowMap,Jt)),Et.isSkinnedMesh){ln.setOptional(U,Et,"bindMatrix"),ln.setOptional(U,Et,"bindMatrixInverse");let en=Et.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ln.setValue(U,"boneTexture",en.boneTexture,Jt))}Et.isBatchedMesh&&(ln.setOptional(U,Et,"batchingTexture"),ln.setValue(U,"batchingTexture",Et._matricesTexture,Jt),ln.setOptional(U,Et,"batchingIdTexture"),ln.setValue(U,"batchingIdTexture",Et._indirectTexture,Jt),ln.setOptional(U,Et,"batchingColorTexture"),Et._colorsTexture!==null&&ln.setValue(U,"batchingColorTexture",Et._colorsTexture,Jt));let cn=et.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&$.update(Et,et,Un),(hi||De.receiveShadow!==Et.receiveShadow)&&(De.receiveShadow=Et.receiveShadow,ln.setValue(U,"receiveShadow",Et.receiveShadow)),(pt.isMeshStandardMaterial||pt.isMeshLambertMaterial||pt.isMeshPhongMaterial)&&pt.envMap===null&&ut.environment!==null&&(In.envMapIntensity.value=ut.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=k_()),hi){if(ln.setValue(U,"toneMappingExposure",B.toneMappingExposure),De.needsLights&&zt(In,us),le&&pt.fog===!0&&ae.refreshFogUniforms(In,le),ae.refreshMaterialUniforms(In,pt,P,M,I.state.transmissionRenderTarget[T.id]),De.needsLights&&De.numLightProbeGrids>0){let en=b,vn=0;for(let kn of I.state.lightProbeGridArray)kn.texture!==null&&(en.textures[vn]=kn.texture,en.min[vn]=kn.boundingBox.min,en.max[vn]=kn.boundingBox.max,en.resolution[vn]=kn.resolution,en.intensity[vn]=kn.intensity,vn++);for(let kn in en)en[kn].length=vn;In.probesSH.value=en.textures,In.probesMin.value=en.min,In.probesMax.value=en.max,In.probesResolution.value=en.resolution,In.probesIntensity.value=en.intensity}no.upload(U,_e(De),In,Jt)}if(pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(no.upload(U,_e(De),In,Jt),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&ln.setValue(U,"center",Et.center),ln.setValue(U,"modelViewMatrix",Et.modelViewMatrix),ln.setValue(U,"normalMatrix",Et.normalMatrix),ln.setValue(U,"modelMatrix",Et.matrixWorld),pt.uniformsGroups!==void 0){let en=pt.uniformsGroups;for(let vn=0,kn=en.length;vn<kn;vn++){let qi=en[vn];se.update(qi,Un),se.bind(qi,Un)}}return Un}function zt(T,ut){T.ambientLightColor.needsUpdate=ut,T.sunLights.needsUpdate=ut,T.sunLightShadows.needsUpdate=ut,T.directionalLights.needsUpdate=ut,T.directionalLightShadows.needsUpdate=ut,T.pointLights.needsUpdate=ut,T.pointLightShadows.needsUpdate=ut,T.spotLights.needsUpdate=ut,T.spotLightShadows.needsUpdate=ut,T.rectAreaLights.needsUpdate=ut,T.hemisphereLights.needsUpdate=ut}function be(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Tt},this.getActiveMipmapLevel=function(){return xt},this.getRenderTarget=function(){return qt},this.setRenderTargetTextures=function(T,ut,et){let pt=Xt.get(T);pt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,pt.__autoAllocateDepthBuffer===!1&&(pt.__useRenderToTexture=!1),Xt.get(T.texture).__webglTexture=ut,Xt.get(T.depthTexture).__webglTexture=pt.__autoAllocateDepthBuffer?void 0:et,pt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,ut){let et=Xt.get(T);et.__webglFramebuffer=ut,et.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(T,ut=0,et=0){qt=T,Tt=ut,xt=et;let pt=null,Et=!1,le=!1;if(T){let fe=Xt.get(T);if(fe.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),k.copy(T.viewport),ot.copy(T.scissor),F=T.scissorTest,_t.viewport(k),_t.scissor(ot),_t.setScissorTest(F),at=-1;return}else if(fe.__webglFramebuffer===void 0)Jt.setupRenderTarget(T);else if(fe.__hasExternalTextures)Jt.rebindTextures(T,Xt.get(T.texture).__webglTexture,Xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ke=T.depthTexture;if(fe.__boundDepthTexture!==ke){if(ke!==null&&Xt.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(T)}}let ye=T.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(le=!0);let Pe=Xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pe[ut])?pt=Pe[ut][et]:pt=Pe[ut],Et=!0):T.samples>0&&Jt.useMultisampledRTT(T)===!1?pt=Xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Pe)?pt=Pe[et]:pt=Pe,k.copy(T.viewport),ot.copy(T.scissor),F=T.scissorTest}else k.copy(V).multiplyScalar(P).round(),ot.copy(H).multiplyScalar(P).round(),F=st;if(et!==0&&(pt=ft),_t.bindFramebuffer(U.FRAMEBUFFER,pt)&&_t.drawBuffers(T,pt),_t.viewport(k),_t.scissor(ot),_t.setScissorTest(F),Et){let fe=Xt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ut,fe.__webglTexture,et)}else if(le){let fe=ut;for(let ye=0;ye<T.textures.length;ye++){let Pe=Xt.get(T.textures[ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ye,Pe.__webglTexture,et,fe)}}else if(T!==null&&et!==0){let fe=Xt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,et)}at=-1};function de(T){let ut=Xt.get(T);return(ut.__readFormat!==T.format||ut.__readType!==T.type)&&(ut.__readFormat=T.format,ut.__readType=T.type,ut.__formatReadable=Bt.textureFormatReadable(T.format),ut.__typeReadable=Bt.textureTypeReadable(T.type)),ut}this.readRenderTargetPixels=function(T,ut,et,pt,Et,le,Me,fe=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(ye=ye[Me]),Array.isArray(ye)&&(ye=ye[0]),ye){let Pe=_t.getBoundFramebuffer(U.READ_FRAMEBUFFER);_t.bindFramebuffer(U.READ_FRAMEBUFFER,ye);try{let ke=T.textures[fe],tn=ke.format,Ce=ke.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let Qe=de(ke);if(Qe.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=T.width-pt&&et>=0&&et<=T.height-Et&&U.readPixels(ut,et,pt,Et,Wt.convert(tn),Wt.convert(Ce),le)}finally{_t.bindFramebuffer(U.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(T,ut,et,pt,Et,le,Me,fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(ye=ye[Me]),Array.isArray(ye)&&(ye=ye[0]),ye)if(ut>=0&&ut<=T.width-pt&&et>=0&&et<=T.height-Et){let Pe=_t.getBoundFramebuffer(U.READ_FRAMEBUFFER);_t.bindFramebuffer(U.READ_FRAMEBUFFER,ye);let ke=T.textures[fe],tn=ke.format,Ce=ke.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+fe);let Qe=de(ke);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let En=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,En),U.bufferData(U.PIXEL_PACK_BUFFER,le.byteLength,U.STREAM_READ),U.readPixels(ut,et,pt,Et,Wt.convert(tn),Wt.convert(Ce),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(U.READ_FRAMEBUFFER,Pe);let pn=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await vd(U,pn,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,En),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,le),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(En),U.deleteSync(pn),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,ut=null,et=0){let pt=Math.pow(2,-et),Et=Math.floor(T.image.width*pt),le=Math.floor(T.image.height*pt),Me=ut!==null?ut.x:0,fe=ut!==null?ut.y:0;Jt.setTexture2D(T,0),_t.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,et,0,0,Me,fe,Et,le),_t.unbindTexture()},this.copyTextureToTexture=function(T,ut,et=null,pt=null,Et=0,le=0){let Me,fe,ye,Pe,ke,tn,Ce,Qe,En,pn=T.isCompressedTexture?T.mipmaps[le]:T.image;if(et!==null)Me=et.max.x-et.min.x,fe=et.max.y-et.min.y,ye=et.isBox3?et.max.z-et.min.z:1,Pe=et.min.x,ke=et.min.y,tn=et.isBox3?et.min.z:0;else{let ln=Math.pow(2,-Et);Me=Math.floor(T.width*ln),fe=Math.floor(T.height*ln),T.isDataArrayTexture?ye=pn.depth:T.isData3DTexture?ye=Math.floor(pn.depth*ln):ye=1,Pe=0,ke=0,tn=0}pt!==null?(Ce=pt.x,Qe=pt.y,En=pt.z):(Ce=0,Qe=0,En=0);let _n=Wt.convert(ut.format),Xn=Wt.convert(ut.type),De;ut.isData3DTexture?(Jt.setTexture3D(ut,0),De=U.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(Jt.setTexture2DArray(ut,0),De=U.TEXTURE_2D_ARRAY):(Jt.setTexture2D(ut,0),De=U.TEXTURE_2D),_t.activeTexture(U.TEXTURE0),_t.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ut.flipY),_t.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),_t.pixelStorei(U.UNPACK_ALIGNMENT,ut.unpackAlignment);let Bn=_t.getParameter(U.UNPACK_ROW_LENGTH),an=_t.getParameter(U.UNPACK_IMAGE_HEIGHT),Xi=_t.getParameter(U.UNPACK_SKIP_PIXELS),Un=_t.getParameter(U.UNPACK_SKIP_ROWS),vi=_t.getParameter(U.UNPACK_SKIP_IMAGES);_t.pixelStorei(U.UNPACK_ROW_LENGTH,pn.width),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pn.height),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,Pe),_t.pixelStorei(U.UNPACK_SKIP_ROWS,ke),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,tn);let hi=T.isDataArrayTexture||T.isData3DTexture,us=ut.isDataArrayTexture||ut.isData3DTexture;if(T.isDepthTexture){let ln=Xt.get(T),In=Xt.get(ut),cn=Xt.get(ln.__renderTarget),en=Xt.get(In.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,cn.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let vn=0;vn<ye;vn++)hi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.get(T).__webglTexture,Et,tn+vn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xt.get(ut).__webglTexture,le,En+vn)),U.blitFramebuffer(Pe,ke,Pe+Me,ke+fe,Ce,Qe,Ce+Me,Qe+fe,U.DEPTH_BUFFER_BIT,U.NEAREST);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Et!==0||T.isRenderTargetTexture||Xt.has(T)){let ln=Xt.get(T),In=Xt.get(ut);_t.bindFramebuffer(U.READ_FRAMEBUFFER,Pt),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,mt);for(let cn=0;cn<ye;cn++)hi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,Et,tn+cn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,Et),us?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,In.__webglTexture,le,En+cn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,In.__webglTexture,le),Et!==0?U.blitFramebuffer(Pe,ke,Pe+Me,ke+fe,Ce,Qe,Ce+Me,Qe+fe,U.COLOR_BUFFER_BIT,U.NEAREST):us?U.copyTexSubImage3D(De,le,Ce,Qe,En+cn,Pe,ke,Me,fe):U.copyTexSubImage2D(De,le,Ce,Qe,Pe,ke,Me,fe);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else us?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(De,le,Ce,Qe,En,Me,fe,ye,_n,Xn,pn.data):ut.isCompressedArrayTexture?U.compressedTexSubImage3D(De,le,Ce,Qe,En,pn.width,pn.height,ye,_n,pn.data):U.texSubImage3D(De,le,Ce,Qe,En,Me,fe,ye,_n,Xn,pn):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,le,Ce,Qe,Me,fe,_n,Xn,pn.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,le,Ce,Qe,pn.width,pn.height,_n,pn.data):U.texSubImage2D(U.TEXTURE_2D,le,Ce,Qe,Me,fe,_n,Xn,pn);_t.pixelStorei(U.UNPACK_ROW_LENGTH,Bn),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,an),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,Xi),_t.pixelStorei(U.UNPACK_SKIP_ROWS,Un),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,vi),le===0&&ut.generateMipmaps===!0&&ut.mipmapsAutoUpdate===!0&&U.generateMipmap(De),_t.unbindTexture()},this.initRenderTarget=function(T){Xt.get(T).__webglFramebuffer===void 0&&Jt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Jt.setTextureCube(T,0):T.isData3DTexture?Jt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Jt.setTexture2DArray(T,0):Jt.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){Tt=0,xt=0,qt=null,_t.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=un._getDrawingBufferColorSpace(t),e.unpackColorSpace=un._getUnpackColorSpace()}};function Yc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new hn;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=fp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let m=fp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function fp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?li:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new wn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<e;m++){let v=h.getComponent(u,m);a.setComponent(u+f,m,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var G_=new Float64Array(1),tv=new Int32Array(G_.buffer);var wi=Math.PI/180,ei=Math.SQRT1_2,ni=200,Pn=(i,t,e=0)=>new nt(i,e,-t),Nn=(i,t,e)=>i+(t-i)*e,Ws=(i,t,e)=>Math.max(t,Math.min(e,i)),Eu=(i,t,e)=>{let n=Ws((i-t)/(e-t),0,1);return n*n*(3-2*n)},ba=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n};function ls(i,t,e=0){let n=[["#121d10","#1f3119","#2f4724","#42602f","#587a3d"],["#111c12","#1c2f1c","#2a4327","#3b5a32","#4f713e"],["#161f10","#27381a","#3a5025","#516a31","#6a823f"]][e%3];return i(448,576,(s,r,o)=>{s.clearRect(0,0,r,o);let a=r/2,l=o*.03,c=o*(.62+t()*.1);s.lineCap="round";let h=(u,d,m,v,g)=>{s.strokeStyle="#4c463e",s.lineWidth=g,s.beginPath(),s.moveTo(u,d),s.quadraticCurveTo(Nn(u,m,.25),Nn(d,v,.6),m,v),s.stroke()};h(a,o,a+(t()-.5)*14,o*.4,15);for(let u=0;u<7;u++)h(a,o*(.72-u*.04),a+(u%2?1:-1)*r*(.14+t()*.22),o*(.5-t()*.22),6);let f=[];for(let u=0;u<34;u++){let d=t(),m=Nn(l+34,c,d),v=r*.5*Math.sin(Math.PI*Ws(.24+d*.66,0,1))**.7-34,g=a+(t()*2-1)*Math.max(8,v),p=26+t()*28;f.push([g,m,p])}f.sort((u,d)=>d[1]-u[1]);for(let[u,d,m]of f)for(let v=0;v<230;v++){let g=t()*6.283,p=Math.sqrt(t())*m,y=Math.cos(g)*p,R=Math.sin(g)*p*.8,b=(-y*.5-R)/m*.5+.4+(1-d/o)*.2+(t()-.5)*.34;s.fillStyle=n[Ws(Math.floor(b*5),0,4)],s.fillRect(u+y,d+R,1.6+t()*3,1.4+t()*2.6)}s.globalCompositeOperation="destination-out";for(let u=0;u<40;u++)s.beginPath(),s.ellipse(t()*r,Nn(l,c,t()),1.5+t()*4,1.5+t()*3,0,0,7),s.fill();s.globalCompositeOperation="source-over"})}function Hi(i,t,e=1){return i(384,768,(n,s,r)=>{n.clearRect(0,0,s,r);let o=s/2,a=r*(e?.74:.56);n.lineCap="round";let l=n.createLinearGradient(o-8,0,o+8,0);l.addColorStop(0,"#6b6054"),l.addColorStop(1,"#38302a"),n.fillStyle=l,n.beginPath(),n.moveTo(o-9,r),n.lineTo(o-1.5,r*.03),n.lineTo(o+1.5,r*.03),n.lineTo(o+9,r),n.fill(),n.strokeStyle="#55493f";for(let h=0;h<9;h++){let f=Nn(a,r*.93,t()),u=t()<.5?-1:1;n.lineWidth=2,n.beginPath(),n.moveTo(o,f),n.lineTo(o+u*(10+t()*34),f-3+t()*10),n.stroke()}let c=[];for(let h=a;h>r*.035;h-=r*(.017+t()*.03)){let f=1-h/a,u=s*.47*Math.min(1,.26+1.25*(1-f))*(f<.16?.72:1);for(let d of[-1,1]){if(t()<.17)continue;let m=u*(.32+t()**.8*.68),v=m*(.04+t()*.34),g=t()*16-8,p=y=>[o+d*y*m,h+g*y+y*8-y*y*v];n.strokeStyle="#40372f",n.lineWidth=3.4*(1-f*.6),n.beginPath(),n.moveTo(o,h);for(let y=.25;y<=1;y+=.25)n.lineTo(...p(y));n.stroke();for(let y=.16;y<=1;y+=6.5/m){let[R,b]=p(y);c.push([R,b,6+7*Math.sin(Math.PI*Math.min(1,y*.9+.08))])}}c.push([o,h-3,8])}for(let[h,f,u]of c)for(let d=0;d<30;d++){let m=(t()*2-1)*u*1.35,v=(t()*1.1-.8)*u*.8,g=.42-v/u*.5+(t()-.5)*.4-m/u*.08,p=-Math.PI/2+(t()-.5)*1.9;n.strokeStyle=["#13211a","#1e3323","#2b472d","#3b5c39","#527650"][Ws(Math.floor(g*5),0,4)],n.lineWidth=1.5,n.beginPath(),n.moveTo(h+m,f+v),n.lineTo(h+m+Math.cos(p)*6.5,f+v+Math.sin(p)*6.5),n.stroke()}})}function cs(i,t,e,n=.2){return i(192,192,(s,r)=>{s.clearRect(0,0,r,r);let o=Array.from({length:13},()=>1-t()*n),a=l=>{let c=(l/6.2832%1+1)%1*13,h=Math.floor(c);return Nn(o[h],o[(h+1)%13],c-h)};for(let l=0;l<5200;l++){let c=t()*6.2832,h=Math.sqrt(t()),f=h*r*.48*a(c),u=Math.sin(c*5+h*7)*.16+Math.cos(c*3-h*11)*.13,d=.56-h*.28+u+Math.cos(c+2.3)*h*.16+(t()-.5)*.3;s.fillStyle=e[Ws(Math.floor(d*5),0,4)],s.fillRect(r/2+Math.cos(c)*f,r/2+Math.sin(c)*f,2+t()*3,2+t()*3)}})}function Ta(i,t,e=62){let n=[[0,0]],s=(o,a)=>[Math.sin(a*wi)*o,Math.cos(a*wi)*o];for(let o of[t*.35,t*.65,t*.98])for(let a=-45;a<=45;a+=7.5)n.push(s(o,a));for(let o of[-1,1])n.push([o*e,26],[o*40,6]);let r=(o,a,l)=>{let c=o.x,h=-o.z,f=Math.atan2(a.x-c,-a.z-h),u=n.map(([m,v])=>[Math.atan2(m-c,v-h),Math.hypot(m-c,v-h)]),d=(m,v)=>Math.abs(((m-v)/wi+540)%360-180);return l.map(([m,v,g])=>{let p=m.x-c,y=-m.z-h,R=Math.hypot(p,y),b=Math.atan2(p,y);if(R<120&&d(b,f)<85||R<v*.9)return!0;let O=Math.atan(v*.5/R)/wi+1.5;return u.some(([I,x])=>R<x&&d(b,I)<O&&o.y*(1-R/x)<m.y+g*.97)})};return o=>{let a=null;return l=>l?r(l.E,l.A,o):a??=i.map(([c,h])=>r(c,h,o)).reduce((c,h)=>c.map((f,u)=>f||h[u]))}}function dp({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,people:a,by:l,many:c,put:h,run:f,link:u,pipe:d,box:m,offOf:v,alongOf:g,later:p,woods:y,cross:R,flagpole:b}){let O=(lt,j={})=>n(lt,{side:Le,...j}),I=(lt,j)=>[(lt-j)*ei,(lt+j)*ei],x=(lt,j)=>I((945-j)*.2404,(1012-lt)*.2404),E=(lt,j)=>I((1166-j)*.961,(572-lt)*.961),Q=(lt,j)=>-10.5*Eu(v(-1,lt,j),41,70)*(1-Eu(g(-1,lt,j),215,290))*(1-Eu(-g(-1,lt,j),16,54)),B=(lt,j,U=0)=>Pn(lt,j,U+Q(lt,j)),dt=(lt,j)=>[(-112-j-lt)*ei,(-88-j+lt)*ei],yt=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]].map(lt=>dt(...lt)),ft=[[400,-306],[450,-309],[510,-319],[580,-338]].map(lt=>dt(...lt)),Pt=[[130,690],[195,705],[172,800],[160,900],[160,1045],[135,1045],[95,960],[75,850],[105,760]].map(lt=>x(...lt)),mt=[[1075,235],[1105,235],[1130,420],[1150,520],[1140,620],[1118,560],[1092,400]].map(lt=>x(...lt)),Tt=(lt,j,U,Dt,Rt)=>{let Bt=[];for(let[_t,Ct,Xt]of[[U-Rt,j+Rt,-90],[U-Rt,Dt-Rt,0],[lt+Rt,Dt-Rt,90],[lt+Rt,j+Rt,180]])for(let Jt=0;Jt<=8;Jt++){let D=(Xt+Jt*11.25)*wi;Bt.push(E(_t+Math.cos(D)*Rt,Ct+Math.sin(D)*Rt))}return Bt},xt=Tt(630,852,1030,1256,74),qt=Tt(648,874,1012,1238,58),at=[[1058,770],[1070,860],[1088,960],[1112,1040],[1160,1120]].map(lt=>E(...lt)),N=(lt,j)=>E(992-j/.961,1039-lt/.961),k=[E(772,1259.5),...Tt(626.5,848.5,1033.5,1259.5,77).slice(18),E(802,848.5)],ot=[18.2,-56.8],F=(()=>{let lt=(j,U)=>{let Dt=[];for(let Rt=1;Rt<j.length;Rt++){let[Bt,_t]=[j[Rt-1],j[Rt]],Ct=Math.ceil(Math.hypot(_t[0]-Bt[0],_t[1]-Bt[1])*4);Dt.push(Bt);for(let Xt=0;Xt<=Ct;Xt++){let Jt=[Nn(Bt[0],_t[0],Xt/Ct),Nn(Bt[1],_t[1],Xt/Ct)];if(Math.hypot(Jt[0]-ot[0],Jt[1]-ot[1])<U)return Dt.push(Jt),Dt}}return Dt};return[lt(k,5),lt([...k].reverse(),5)]})(),L=[[70,112,21,10,.3],[118,128,25,10,-.2],[16,138,18,9,.5],[172,108,15,7,.1],[92,164,22,10,-.4],[140,176,16,8,.2]].map(([lt,j,U,Dt,Rt])=>{let[Bt,_t]=[-(lt+j)*ei,(lt-j)*ei];return{x:Bt,y:_t,r:U,q:Dt,t:Rt}}),_=(lt,j=-45,U=45,Dt=30)=>Array.from({length:Dt+1},(Rt,Bt)=>t(lt,Nn(j,U,Bt/Dt)));{let Dt=r(2048,2048,(Ct,Xt)=>{let Jt=Xt/1100,D=(vt,Nt)=>[(vt- -550)*Jt,Xt-(Nt- -430)*Jt],w=vt=>{Ct.beginPath(),vt.forEach((Nt,Qt)=>Ct[Qt?"lineTo":"moveTo"](...D(...Nt))),Ct.closePath()},J=(vt,Nt,Qt=0)=>{if(w(vt),Ct.fillStyle=Nt,Ct.fill(),Qt){Ct.strokeStyle=Nt,Ct.lineJoin="round";for(let[he,$]of[[1,.5],[2,.25]])Ct.globalAlpha=$,Ct.lineWidth=Qt*he*Jt,Ct.stroke();Ct.globalAlpha=1}},It=(vt,Nt,Qt,he,$,Ft,bt,Wt,$t)=>{for(let se=0;se<vt;se++){let we=Nn(he,Ft,o()),ee=Nn($,bt,o());if($t&&!$t(we,ee))continue;let[Ge,Ne]=D(we,ee);Ct.globalAlpha=Qt*(.4+o()*.6),Ct.fillStyle=Nt[Math.floor(o()*Nt.length)],Ct.fillRect(Ge,Ne,(.5+o()*Wt)*Jt,(.5+o()*Wt*.7)*Jt)}Ct.globalAlpha=1},Ut=(vt,Nt,Qt)=>{Ct.strokeStyle=Nt,Ct.lineWidth=Qt*Jt,Ct.lineCap=Ct.lineJoin="round",Ct.beginPath(),vt.forEach((he,$)=>Ct[$?"lineTo":"moveTo"](...D(...he))),Ct.stroke()};Ct.fillStyle="#465026",Ct.fillRect(0,0,Xt,Xt),It(42e3,["#5c6c30","#39441f","#665b38","#4f6330","#75654180"],.6,-550,-430,550,670,3);for(let vt of L){let[Nt,Qt]=D(vt.x,vt.y);Ct.save(),Ct.translate(Nt,Qt),Ct.rotate(vt.t);for(let[he,$]of[[1.5,"rgba(58,48,28,.7)"],[1.22,"rgba(40,40,24,.9)"],[1,"#39453f"],[.8,"#4c5d5c"]])Ct.beginPath(),Ct.ellipse(0,0,vt.r*he*Jt,vt.q*he*Jt,0,0,7),Ct.fillStyle=$,Ct.fill();Ct.restore()}let ae=(vt,Nt)=>Nt.map(([Qt,he])=>[vt*(Qt+vt*vt*he)*ei,(Qt-he)*ei]);J([...ae(-1,[[24,40],[70,40],[ni,26]]),..._(ni+13),...ae(1,[[ni,52],[100,42],[24,38]]),[0,0]],"#566d2e",3),It(5e3,["#6d8038","#475c26","#7b7a45"],.4,-190,-20,210,230,2,(vt,Nt)=>Math.hypot(vt,Nt)<230&&Nt>8),J([...ae(-1,[[52,21],[52,37],[20,41],[-14,38]]),[-24,-55],[22,-55],...ae(1,[[-14,38],[20,42],[50,38],[50,27]]),[0,-10]],"#8b8272",6),It(3600,["#a69c8a","#6f6757","#7c7a5a","#978b76"],.5,-80,-60,80,20,1.6,(vt,Nt)=>v(1,vt,Nt)>24&&v(1,vt,Nt)<44&&vt>0||v(-1,vt,Nt)>21&&v(-1,vt,Nt)<42&&vt<0||Nt<-20&&Math.abs(vt)<26),Ut([[6,-50],ot,[23,-61]],"#8b8272",11),Ut([[8,-51],ot,[23,-61]],"#968c7a",6),J(xt,"#4d4a48"),J(qt,"#587530"),It(5e3,["#6f8a40","#4d6a2c","#7d8748"],.35,40,-300,420,330,4,(vt,Nt)=>ba(qt,vt,Nt));for(let vt of[[-207,207],[181,181]])Ut([N(Math.sign(vt[0])*60,60),N(...vt)],"#f1eee2",.9);Ut(at,"#b3a78f",25),Ut(at,"#77756f",15),Ut([[430,268],[560,150],[650,98],[760,62],[900,46],[1120,66]].map(vt=>x(...vt)),"#8f8a5c",11);let re="#a89b82";Ut(ft,"#8f8571",33),Ut(ft,"#a0978a",25),J(yt,"#978d7b",4);{let vt=yt.map($=>$[0]),Nt=yt.map($=>$[1]),Qt=[Math.min(...vt),Math.min(...Nt),Math.max(...vt),Math.max(...Nt)],he=($,Ft)=>ba(yt,$,Ft);Ct.save(),w(yt),Ct.clip();for(let $=0;$<90;$++){let[Ft,bt]=D(Nn(Qt[0],Qt[2],o()),Nn(Qt[1],Qt[3],o())),Wt=(7+o()*20)*Jt,$t=Ct.createRadialGradient(Ft,bt,0,Ft,bt,Wt),se=$%3?"124,108,84":"186,177,162";$t.addColorStop(0,`rgba(${se},.34)`),$t.addColorStop(1,`rgba(${se},0)`),Ct.fillStyle=$t,Ct.fillRect(Ft-Wt,bt-Wt,Wt*2,Wt*2)}for(let $ of[-9,-3.6,2.2,7.6])Ut([[430,-304+$*.6],[300,-300+$],[215,-292+$],[212+$,-262],[208+$,-220],[214+$,-186]].map(Ft=>dt(...Ft)),"rgba(196,188,174,.17)",3.4);Ct.restore(),It(15e3,["#c9c1b2","#6c6354","#857a68","#b3a998","#554e42"],.5,...Qt,1.3,he),It(700,["#5f6b34","#77803f"],.5,...Qt,3,($,Ft)=>he($,Ft)&&!he($+7,Ft)|!he($-7,Ft)|!he($,Ft+7)|!he($,Ft-7))}J(Pt,re,3),J(mt,"#b09f7f",2.5);for(let vt of[Pt,mt]){let Nt=vt.map(he=>he[0]),Qt=vt.map(he=>he[1]);It(2600,["#d9cdb3","#8d8068","#a5977b","#75705f"],.5,Math.min(...Nt),Math.min(...Qt),Math.max(...Nt),Math.max(...Qt),1.6,(he,$)=>ba(vt,he,$))}});Dt.anisotropy=8;let Rt=150,Bt=new Sn(1100,1100,Rt,Rt);Bt.rotateX(-Math.PI/2);let _t=Bt.attributes.position;for(let Ct=0;Ct<_t.count;Ct++){let Xt=_t.getX(Ct)+-550+550,Jt=-_t.getZ(Ct)+-430+1100/2,D=B(Xt,Jt,-.25);_t.setXYZ(Ct,D.x,D.y,D.z)}Bt.computeVertexNormals(),e(Bt,new $e({map:Dt,roughness:1}),!1)}{let lt=L.map(U=>[B(U.x,U.y,.02),U.r*.97,1,U.q*.97,U.t]),j=new is(1,28);j.rotateX(-Math.PI/2),c(j,n("#56696b",{roughness:.12,metalness:.55}),lt)}{let j=4.452173913043478,U=r(1024,1024,(J,It)=>{let Ut=(Ft,bt)=>[(Ft+115)*j,It-(bt+34)*j],ae=(Ft,bt,Wt,$t)=>{J.beginPath(),J.arc(...Ut(Ft,bt),Wt*j,0,7),J.fillStyle=$t,J.fill()},re=(Ft,bt,Wt)=>{J.strokeStyle=bt,J.lineWidth=Wt*j,J.lineCap=J.lineJoin="round",J.beginPath(),Ft.forEach(($t,se)=>J[se?"lineTo":"moveTo"](...Ut(...$t))),J.stroke()},vt="#a08c6e",Nt="#5b7932",he=11,$=()=>(he=he*16807%2147483647)/2147483647;J.clearRect(0,0,It,It),J.save(),J.beginPath();for(let[Ft,bt]of[[0,-6],[104,98],[104,180],[-104,180],[-104,98]].entries())J[Ft?"lineTo":"moveTo"](...Ut(...bt));J.closePath(),J.clip(),ae(0,60.5,91,vt),J.restore(),ae(0,0,13,vt),J.save(),J.beginPath();for(let[Ft,bt]of[[0,5],[63.6-5,63.6],[0,2*63.6-5],[5-63.6,63.6]].entries())J[Ft?"lineTo":"moveTo"](...Ut(...bt));J.closePath(),J.fillStyle=Nt,J.fill(),J.clip();for(let Ft of[[0,0],[63.6,63.6],[0,2*63.6],[-63.6,63.6]])ae(...Ft,13,vt);J.restore(),ae(0,60.5,9,vt),J.globalCompositeOperation="source-atop";for(let Ft=0;Ft<15e3;Ft++)J.fillStyle=["#c0ad8c","#7f6d52","#6f8a40","#4d6a2c"][Ft%4],J.globalAlpha=.1+$()*.16,J.fillRect($()*It,$()*It,1+$()*4,1+$()*3);J.globalAlpha=1,J.globalCompositeOperation="source-over";for(let Ft of[-1,1])re([[Ft*4.5,4.5],[Ft*90,90]],"#f4f1e6",.6),J.strokeStyle="#f4f1e6",J.lineWidth=.4*j,J.strokeRect(...Ut(Ft>0?1.4:-5.4,3),4*j,6*j)});U.anisotropy=8;let Dt=(J,It,Ut)=>Pn(...N(J,It),Ut),Rt=e(s([[Dt(-115,-34,-.12),Dt(115,-34,-.12),Dt(115,196,-.12),Dt(-115,196,-.12)]],()=>[0,0,1,1]),new $e({map:U,roughness:1,transparent:!0,side:Le,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),!1);Rt.renderOrder=-1;let Bt=n("#f6f4ee"),_t=(J,It)=>-Math.atan2(It.z-J.z,It.x-J.x),Ct=_t(Dt(0,0,0),Dt(9,9,0));for(let J of[[63.6,63.6],[0,127.3],[-63.6,63.6]])h(Dt(...J,.1),1.4,.3,1.4,Ct,Bt);h(Dt(0,.7,-.02),1.4,.1,1.4,Ct-Math.PI/4,Bt),h(Dt(0,60.5,.35),2,.12,.5,Ct-Math.PI/4,Bt);let Xt=n("#c9c6bd"),Jt=n("#8f7a5c"),D=[],w=(J,It,Ut,ae)=>Dt(J*(It+Ut)*ei,(It-Ut)*ei,ae);for(let J of[-1,1]){let It=_t(w(J,0,0,0),w(J,9,0,0));h(w(J,54,29,0),33,.5,8,It,Xt),h(w(J,54,31,1.75),27,.2,1.3,It,Jt),h(w(J,54,31.8,2.75),27,.8,.16,It,Jt);for(let Ut of[-12,-4,4,12])D.push([w(J,54+Ut,31.2,1.1),.2,1.6,1,It])}c(m,d,D),f([[-19,3],[-9,-14],[9,-14],[19,3]].map(J=>Dt(...J,0)),14,d,.2);for(let J of F)f(J.map(It=>Pn(...It)),6,d,.32)}f(_(ni+.3).map(lt=>Pn(...lt)),4,d,.17);let A=(lt,j)=>lt>0?28-(j-1)*.015:25.4-(j-1)*.1;for(let[lt,j,U]of[[1,21,45],[-1,24,48]]){let Dt=Rt=>l(lt,Rt,A(lt,Rt));f([Pn(...t(ni+.3,45*lt)),Dt(ni),Dt(U)],4,d,.17),f([Dt(j),Dt(6)],5,d,.17)}c(new ze(1,1,1,8),n("#f0eee4",{emissive:"#55534c",emissiveIntensity:.4}),[-1,1].map(lt=>[Pn(...t(ni+.6,45*lt),9),.2,18,.2]));{let lt=["#f1efe6","#d79a2b","#f1efe6","#2f55a5","#b33a30","#e9e2c8","#2c6a45","#f1efe6","#d9b23c"],j=lt.map(()=>[]),U=96;lt.forEach((Dt,Rt)=>{U+=9.6;let Bt=A(-1,U)-.35,_t=l(-1,U,Bt,2.1);h(_t,8,3.1,.18,Math.PI*.75,n(Dt,{roughness:.6}),!1);for(let Ct=0;Ct<2;Ct++)j[Rt].push([l(-1,U,Bt-.13,2.6-Ct*.95),Ct?4.2:6,.34,.06,Math.PI*.75])}),c(m,n("#39424d"),j.filter((Dt,Rt)=>["#f1efe6","#e9e2c8","#d9b23c","#d79a2b"].includes(lt[Rt])).flat()),c(m,n("#efece0"),j.filter((Dt,Rt)=>["#2f55a5","#b33a30","#2c6a45"].includes(lt[Rt])).flat())}{let j=[[-26.4*ei,-24.4*ei],[-10.5,-22.8],[.5,-25.2],[11.5,-24],[29*ei,-27*ei]],U=14,Dt=(Bt,_t,Ct,Xt=0)=>Pn(Nn(j[Bt][0],j[Bt+1][0],_t),Nn(j[Bt][1],j[Bt+1][1],_t)+Xt,Ct),Rt=[];f(j.map(Bt=>Pn(...Bt)),U,d,.2),f(j.map(Bt=>Pn(Bt[0],Bt[1])),7,d,.14);for(let Bt=0;Bt<4;Bt++){Rt.push([Dt(Bt,0,U),Dt(Bt,1,U),Dt(Bt,1,U+3.2,3.6),Dt(Bt,0,U+3.2,3.6)]);let _t=Dt(Bt,0,.75,.15),Ct=Dt(Bt,1,.75,.15),Xt=_t.clone().lerp(Ct,.5);h(Xt,_t.distanceTo(Ct),1.5,.2,-Math.atan2(Ct.z-_t.z,Ct.x-_t.x),n("#7d8a78"))}e(s(Rt,()=>[0,0,4,1.6]),u,!1,!1)}let M=(()=>{let lt=r(256,64,(j,U,Dt)=>{j.fillStyle="#c3c7c4",j.fillRect(0,0,U,Dt);for(let Rt=0;Rt<U;Rt+=8)j.fillStyle="rgba(255,255,255,.35)",j.fillRect(Rt,0,2,Dt),j.fillStyle="rgba(40,48,50,.28)",j.fillRect(Rt+4,0,2,Dt);for(let Rt=0;Rt<26;Rt++)j.fillStyle=`rgba(120,84,52,${o()*.16})`,j.fillRect(o()*U,o()*Dt,6+o()*22,2+o()*5)});return lt.wrapS=Rn,new $e({map:lt,side:Le,roughness:.55,metalness:.35})})();for(let[lt,j,U,Dt]of[[1,21,45,27.4],[-1,24,48,21.6]]){let Rt=Dt+8.6,Bt=Math.PI/2-lt*Math.PI/4,_t=(It,Ut,ae)=>l(lt,It,Ut,ae),Ct=(It,Ut,ae,re,vt,Nt)=>[_t(It,ae,vt),_t(Ut,re,vt),_t(Ut,re,Nt),_t(It,ae,Nt)],Xt=U-j,Jt=(j+U)/2;e(s([Ct(j,U,Rt,Rt,0,6.9)],()=>[0,0,Xt/3,2.3]),u,!1,!1),e(s([Ct(j,j,Dt,Rt,0,7.4),Ct(U,U,Dt,Rt,0,7.4)],()=>[0,0,2.9,2.4]),u,!1,!1),e(s([Ct(j,U-5,Dt,Dt,0,6),Ct(j,U,Dt,Dt,6,7.7)],It=>It?[0,0,Xt/3,.55]:[0,0,Xt/3-1.2,2]),u,!1,!1);let D=[],w=4;for(let It=0;It<=w;It++)for(let[Ut,ae]of[[Dt,7.8],[Rt,7]])D.push([_t(It===3&&Ut===Dt?U-5:Nn(j,U,It/w),Ut,ae/2),.16,ae,.16]);c(new ze(1,1,1,7),d,D),c(m,d,[[_t(Jt,Dt,6),Xt,.16,.16,Bt],[_t(Jt,Dt,7.7),Xt,.18,.18,Bt],[_t(Jt,Rt,6.95),Xt,.18,.18,Bt],[_t(Jt,Rt,3.4),Xt,.13,.13,Bt],[_t(j,(Dt+Rt)/2,3.4),.13,.13,8.6,Bt],[_t(U,(Dt+Rt)/2,3.4),.13,.13,8.6,Bt]]),e(s([[_t(j-.9,Dt-1.4,8.15),_t(U+.9,Dt-1.4,8.15),_t(U+.9,Rt+.9,6.95),_t(j-.9,Rt+.9,6.95)]],()=>[0,0,3,1]),M,!0),c(m,n("#9aa09e"),[[_t(Jt,Dt-1.4,8.05),Xt+1.8,.3,.12,Bt]]),h(_t(Jt,Rt-1.5,1.65),Xt-2,.22,1.15,Bt,n("#8c7458")),c(m,d,[-.4,-.13,.13,.4].map(It=>[_t(Jt+It*(Xt-2),Rt-1.5,.8),.2,1.6,.9,Bt])),h(_t(Jt,(Dt+Rt)/2,.06),Xt,.12,8.6,Bt,n("#aaa79d"),!1);let J=e(new ze(.75,.75,1.7,14),n("#e4631f",{roughness:.45}),!0);J.position.copy(_t(j+2,Rt-1.4,2.65)),e(new ze(.8,.8,.25,14),n("#f2f2ee"),!1).position.copy(J.position).setY(3.6);for(let It=0;It<6;It++){let Ut=e(new ze(.09,.12,2.6,6),n(["#b9bec2","#2c3f86","#8f2a2a"][It%3],{metalness:.5,roughness:.35}),!1);Ut.position.copy(_t(j+1+It*.5,Dt+.35,1.3)),Ut.rotation.z=.12*lt}}{let Rt=bt=>(bt&&p.push(bt),bt),Bt=(bt,Wt,$t,se,we,ee,Ge)=>Rt(h(Pn(bt,Wt,$t),se,we,ee,0,Ge)),_t=(bt,Wt,$t)=>Pn(-1+bt,-36+Wt,$t),Ct=O("#f1f1ec",{roughness:.6}),Xt=n("#4f6fae",{roughness:.8}),Jt=n("#8a7660"),D=(()=>{let bt=r(256,256,(Wt,$t,se)=>{Wt.fillStyle="#2c3a72",Wt.fillRect(0,0,$t,se);for(let we=0;we<se;we+=16)Wt.fillStyle="rgba(0,0,12,.4)",Wt.fillRect(0,we,$t,2.6),Wt.fillStyle="rgba(255,255,255,.06)",Wt.fillRect(0,we+3,$t,3)});return new $e({map:bt,roughness:.75,side:Le})})();Bt(-1,-36,.5,20,1,11,n("#8b8a86")),Bt(-1,-36,4.4,19,7.4,6.4,Xt),Bt(-1,-36,8.2,19.5,.4,10.7,n("#1c2446"));let w=(bt,Wt,$t,se,we,ee)=>{let Ge=(Ne,ve,Fe)=>{let Mn=e(Ne,n(ve),!0);Mn.position.copy(_t(bt,Wt,Fe)),Rt(Mn)};Ge(new ze(.62,.78,1.9,12),se,$t),Ge(new bn(.52,14,10),we,$t+1.45),Ge(new bn(.56,14,8,0,6.3,0,1.45),ee,$t+1.55)};for(let bt of[1,-1]){let Wt=($t,se,we)=>_t(bt*$t,bt*se,we);for(let $t of[-1,1])Bt(-1+$t*7.2,-36+bt*5.2-bt*1,4.4,4.6,7.4,2,Xt);Bt(-1,-36+bt*5.2-bt*1,1.95,10,2.5,2,Xt),Bt(-1,-36+bt*5.2-bt*1,7.5,10,1.2,2,Xt),Bt(-1,-36+bt*5.2-bt*1.85,5,9.8,3.8,.1,new Je({color:"#c99a5a"}));{let $t=["#d8412f","#f0c43a","#3a6fc0","#e8e4d6","#4d9a4f","#e07b2c"],se=$t.map(()=>[]);for(let we of[4.4,5.9]){Bt(-1,-36+bt*5.2-bt*1.6,we-.1,9.6,.12,.5,n("#7a5a38"));for(let ee=-4.5;ee<=4.5;ee+=.62)se[Math.floor(o()*6)].push([Wt(ee,5.2-1.55,we+.42),.46,.7+o()*.25,.3])}se.forEach((we,ee)=>Rt(c(m,new Je({color:new He($t[ee]).multiplyScalar(.75)}),we)))}Bt(-1,-36+bt*5.2+bt*.5,3.25,11,.25,2,n("#d9d4c4")),Rt(e(s([[Wt(-5,5.2+.1,6.95),Wt(5,5.2+.1,6.95),Wt(5,5.2+3.6,7.7),Wt(-5,5.2+3.6,7.7)]]),O("#5b7cbc"),!0)),Bt(-1,-36+bt*5.2+bt*.15,5,.001,.001,.001,Ct);for(let $t of[-1,1])Bt(-1+$t*5.1,-36+bt*5.2+bt*.05,5,.3,4,.2,Ct);Bt(-1,-36+bt*5.2+bt*.05,7,10.4,.3,.2,Ct),w(bt*2.2,bt*(5.2-.9),4.2,bt>0?"#3c6e47":"#e9e6dc","#c08a66",bt>0?"#3c6e47":"#b3262c")}{let bt=($t,se,we)=>_t(-$t,-se,we),Wt=r(256,256,($t,se,we)=>{$t.fillStyle="#f3f0e4",$t.fillRect(0,0,se,we),$t.fillStyle="#2c3a72",$t.fillRect(20,16,se-40,30),$t.fillStyle="#55585c";for(let ee=0;ee<7;ee++)$t.fillRect(24,66+ee*26,90+o()*46,9),$t.fillRect(200,66+ee*26,34,9)});Rt(e(s([[bt(-8.9,5.2+.1,2.8),bt(-5.9,5.2+.1,2.8),bt(-5.9,5.2+.1,6.4),bt(-8.9,5.2+.1,6.4)]]),new $e({map:Wt}),!1))}let J=8.3,It=19,Ut=17.4,ae=[[_t(-9.6,5.2,J),_t(9.6,5.2,J),_t(9.6,5.2,It),_t(-9.6,5.2,It)],[_t(9.6,-5.2,J),_t(-9.6,-5.2,J),_t(-9.6,-5.2,Ut),_t(9.6,-5.2,Ut)],...[-1,1].map(bt=>[_t(bt*9.6,-5.2,J),_t(bt*9.6,5.2,J),_t(bt*9.6,5.2,It),_t(bt*9.6,-5.2,Ut)])];Rt(e(s(ae,bt=>bt<2?[0,0,1.4,1]:[0,0,.8,1]),D,!0));let re=(bt,Wt,$t)=>_t(bt,Wt,$t+(Wt+5.2)/(2*5.2)*(It-Ut)+Ut),vt=9.6+.9,Nt=5.2+1.4,Qt=-5.2-3.4;Rt(e(s([[re(-vt,Nt,.95),re(vt,Nt,.95),re(vt,Qt,.95),re(-vt,Qt,.95)]]),O("#4a4d50"),!0)),Rt(e(s([[re(-vt,Nt,-.35),re(vt,Nt,-.35),re(vt,Nt,.95),re(-vt,Nt,.95)],[re(-vt,Qt,-.1),re(vt,Qt,-.1),re(vt,Qt,.95),re(-vt,Qt,.95)],...[-1,1].map(bt=>[re(bt*vt,Qt,-.1),re(bt*vt,Nt,-.35),re(bt*vt,Nt,.95),re(bt*vt,Qt,.95)]),[re(-vt,Nt,-.1),re(vt,Nt,-.1),re(vt,Qt,-.1),re(-vt,Qt,-.1)]]),Ct,!0));{let bt=r(1024,200,(Wt,$t,se)=>{Wt.fillStyle="#f6f4ec",Wt.fillRect(0,0,$t,se),Wt.strokeStyle="#b3262c",Wt.lineWidth=10,Wt.strokeRect(14,14,$t-28,se-28),Wt.textAlign="center",Wt.textBaseline="middle",Wt.fillStyle="#1f2f78",Wt.font="bold 104px Arial,sans-serif",Wt.fillText("1995 DISTRICT 3 CHAMPS",$t/2,se/2+5,$t-92)});bt.anisotropy=16,Bt(-1,-36+5.2+.3,10.75,14.6,2.95,.2,Ct),Rt(e(s([[_t(-7.2,5.2+.42,9.35),_t(7.2,5.2+.42,9.35),_t(7.2,5.2+.42,12.15),_t(-7.2,5.2+.42,12.15)]],()=>[1,0,0,1]),new Je({map:bt,side:Le,color:"#e4e4e0"}),!1))}for(let bt of[-1,1])Bt(-1+bt*3.75,-36+5.2+.1,15.4,6.6,4.2,.2,n("#141a26")),Rt(e(s([[_t(bt*3.75-3.3,5.2+.2,17.5),_t(bt*3.75+3.3,5.2+.2,17.5),_t(bt*3.75+3.3,5.2+3,18.3),_t(bt*3.75-3.3,5.2+3,18.3)]]),O("#24305f"),!0)),Bt(-1+bt*7.15,-36+5.2+.2,15.4,.25,4.5,.3,Ct),Bt(-1+bt*9.45,-36+5.2+.1,13.6,.3,10.4,.3,Ct),Bt(-1+bt*3.75,-36+5.2+.22,13.2,6.8,.25,.5,Ct);Bt(-1,-36+5.2+.22,15.4,.55,4.8,.35,Ct);for(let[bt,Wt,$t]of[[-4.9,"#d9d3c2","#c98f6b"],[2.7,"#a83232","#8d5a3c"]])w(bt,5.2+.3,14.3,Wt,$t,"#24335f"),Bt(-1+bt+.95,-36+5.2+.55,13.9,.1,1.1,.1,n("#1c1f24")),Bt(-1+bt+.95,-36+5.2+.55,14.5,.3,.34,.3,n("#1c1f24"));let he=-9.6-2.7,$=[],Ft=(bt,Wt,$t,se,we,ee)=>$.push([_t(bt,Wt,$t),se,we,ee,0]);Ft(he,2.2,8.4,5.2,.35,6.2);for(let bt of[he-2.4,he+2.4])for(let Wt of[5,-.7])Ft(bt,Wt,4.2,.4,8.4,.4);for(let[bt,Wt,$t,se]of[[he,5.1,5.2,.25],[he-2.5,2.2,.25,6]]){Ft(bt,Wt,11.7,$t,.3,se),Ft(bt,Wt,9.2,$t,.2,se);for(let we=0;we<=8;we++)Ft(bt+($t>1?(we/8-.5)*$t:0),Wt+(se>1?(we/8-.5)*se:0),10.2,.16,3,.16)}for(let bt=0;bt<11;bt++){let Wt=-1-bt*.98,$t=8.4-(bt+1)*.7636;Ft(he,Wt,$t+.1,4.2,.2,1.1),Ft(he-2.2,Wt,$t+1.75,.16,3.4,.16),Ft(he+2.2,Wt,$t+1.75,.16,3.4,.16)}Rt(c(m,Jt,$))}let P=(lt,j,U,Dt,Rt="#a08c70")=>{let Bt=[],_t=[];for(let Ct=0;Ct<6;Ct++){Bt.push([lt(0,Ct*2.3,1.2+Ct*1.2),U,.25,1.3,j],[lt(0,Ct*2.3-1.15,.55+Ct*1.2),U,.2,.9,j]);for(let Xt of[-U/2+.4,0,U/2-.4]){let Jt=1.2+Ct*1.2;_t.push([lt(Xt,Ct*2.3,Jt/2),.22,Jt,.22,j])}for(let Xt=1.2-U/2;Xt<U/2;Xt+=2.1)o()<Dt&&a.push(lt(Xt,Ct*2.3,1.3+Ct*1.2))}c(m,n(Rt,Rt[1]==="b"?{metalness:.4,roughness:.4}:{}),Bt),c(m,n("#6f7678",{metalness:.3}),_t)};for(let[lt,j,U]of[[-19,26,.62]])P((Dt,Rt,Bt)=>{let[_t,Ct]=t(ni+9+Rt,lt);return Pn(_t+Dt*Math.cos(lt*wi),Ct-Dt*Math.sin(lt*wi),Bt)},-lt*wi,j,U,"#b9bec2");for(let lt=84;lt<150;lt+=6+o()*9)a.push(l(1,lt,A(1,lt)+3+o()*3));for(let lt=80;lt<175;lt+=7+o()*10)a.push(l(-1,lt,A(-1,lt)+3+o()*2));for(let lt of[-9,-7.6,-3,1.2,2.4,-31,-32.5])a.push(Pn(...t(ni+4+o()*3,lt)));for(let[lt,j]of[[-4.2,-45.2],[.6,-44.8],[2.4,-48.6],[6.5,-50.4],[-1.5,-49.5]])a.push(Pn(lt,j));{let[lt,j]=t(ni+15,4),U=[];for(let Dt=0;Dt<16;Dt++){let Rt=Dt/16*6.283;U.push([Pn(lt+Math.cos(Rt)*9,j+Math.sin(Rt)*7,.5),2.6,1.8,2,o()*3])}c(new gi(.6,0),n("#8b8984",{flatShading:!0}),U),c(new Fs(1,1),n("#3c5a2e",{flatShading:!0}),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([Dt,Rt,Bt])=>[Pn(lt+Dt,j+Rt,Bt*.6),Bt,Bt,Bt]))}b(...t(ni+7,1),32);{let lt=n("#20272e",{roughness:.25,metalness:.4}),j=n("#17181a"),U=[],Dt=[],Rt=(_t,Ct,Xt,Jt,D)=>[...dt(_t,Ct),Xt,Jt,D],Bt=(_t,Ct,Xt,Jt)=>[...t(ni+20,_t),Ct,Xt,Math.PI-_t*wi+Jt];for(let[_t,Ct,Xt,Jt,D]of[Bt(-4.4,"#8f2f2c",0,.06),Bt(-7.3,"#d9dad6",1,-.05),Bt(-11.4,"#2f4f7d",0,.1),Bt(-27.2,"#9aa3a3",1,-.08),Bt(-30.2,"#5f4a34",2,.07),Rt(243,-196,"#7c2430",0,.86),Rt(243,-208,"#c8bfa6",1,.74),Rt(242,-232,"#2d5a47",2,.8),Rt(243,-243,"#3b4a66",0,.7),Rt(243,-268,"#b8bcc0",0,.83),Rt(118,-310,"#6d2f3a",1,-.7),Rt(131,-309,"#41618c",0,-.86),Rt(168,-310,"#d6d2c4",2,-.76),Rt(204,-311,"#7a6a50",0,-.82),Rt(216,-310,"#2c2f35",1,-.72)]){let w=(Nt,Qt,he,$,Ft,bt,Wt)=>h(Pn(_t+Nt*Math.cos(D)-Qt*Math.sin(-D)*-1,Ct+Nt*Math.sin(-D)*-1*-1+Qt*Math.cos(D),he),$,Ft,bt,D,Wt),J=n(Xt,{roughness:.35,metalness:.25}),[It,Ut,ae,re,vt]=[[15.4,1.7,7.4,-.7,1.9],[15.8,1.9,10.4,-2.4,1.9],[15.6,2.9,12.4,-1.2,2.3]][Jt];w(0,0,1+vt/2,5.6,vt,It,J),w(0,re,1+vt+Ut/2,5,Ut,ae,lt),w(0,re,1+vt+Ut,4.9,.22,ae-(Jt?.7:2.2),J);for(let Nt of[-1,1])for(let Qt of[-It*.31,It*.31]){let he=Pn(_t+Nt*2.6*Math.cos(D)+Qt*Math.sin(-D),Ct+Nt*2.6*Math.sin(D)+Qt*Math.cos(D),1.05);U.push([he,.5,2.1,2.1,D])}}c(m,j,U)}let C=r(256,512,(lt,j,U)=>{lt.clearRect(0,0,j,U);let Dt=(Rt,Bt,_t,Ct,Xt,Jt)=>{let D=Rt+Math.sin(_t)*Ct,w=Bt-Math.cos(_t)*Ct;lt.strokeStyle=Jt>2?"#a7a096":"#8d867c",lt.lineWidth=Math.max(1.6,Xt),lt.lineCap="round",lt.beginPath(),lt.moveTo(Rt,Bt),lt.lineTo(D,w),lt.stroke(),Jt&&(Dt(D,w,_t*.5+(o()-.5)*.4,Ct*.74,Xt*.66,Jt-1),o()<.85&&Dt(Nn(Rt,D,.7),Nn(Bt,w,.7),_t+(o()<.5?-1:1)*(.8+o()*.5),Ct*.42,Xt*.4,Jt>2?1:0))};Dt(j/2,U,0,U*.3,13,4)}),W=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],V=["#12221a","#1a3023","#24402c","#315538","#42684a"],H=new Sn(1,1).rotateX(-Math.PI/2),st=(lt,j)=>new Je({map:lt,alphaTest:.4,side:Le,color:j}),X=[cs(r,o,W),cs(r,o,V,.5)],tt=[ls(r,o,0),ls(r,o,1),ls(r,o,2),Hi(r,o,1),Hi(r,o,0),C,Hi(r,o,1)].map((lt,j)=>({l:[],up:j<3?.6:.5,top:j===5?null:st(X[j<3?0:1],"#d6dccd"),m:st(lt,j===5?"#cfccc4":j>2?"#d3dcd2":"#dadfcf")})),Y=(lt,j,U,Dt)=>[[0,0],[Dt,0],[-Dt,0],[0,Dt],[0,-Dt]].some(([Rt,Bt])=>ba(lt,j+Rt,U+Bt)),wt=(lt,j,U=1)=>L.some(Dt=>Math.hypot(lt-Dt.x,j-Dt.y)<Dt.r*U),Mt=(lt,j,U)=>at.slice(0,-1).some((Dt,Rt)=>{let Bt=at[Rt+1],_t=Ws(((lt-Dt[0])*(Bt[0]-Dt[0])+(j-Dt[1])*(Bt[1]-Dt[1]))/((Bt[0]-Dt[0])**2+(Bt[1]-Dt[1])**2),0,1);return Math.hypot(lt-Nn(Dt[0],Bt[0],_t),j-Nn(Dt[1],Bt[1],_t))<U}),Ht=(lt,j)=>{let U=Math.hypot(lt,j),Dt=Math.atan2(lt,j)/wi,Rt=g(1,lt,j),Bt=v(1,lt,j),_t=g(-1,lt,j),Ct=v(-1,lt,j);return U<47||Math.abs(Dt)<=45&&U<ni+(Dt>6?27:Dt<-30?13:15)||Bt>-3&&Rt>-40&&Rt<ni+12&&Bt<(Rt<60?35:Rt<84?46:58)||Ct>-3&&_t>-34&&_t<ni+8&&Ct<(_t>40&&_t<86?40:27)||Y(yt,lt,j,8)||ft.some((Xt,Jt)=>Jt&&Math.hypot(lt-Nn(Xt[0],ft[Jt-1][0],.5),j-Nn(Xt[1],ft[Jt-1][1],.5))<36)||Y(Pt,lt,j,4)||Y(xt,lt,j,3)||Mt(lt,j,17)?!0:Math.abs(lt)<22&&j<-26&&j>-52},kt=(lt,j,U,Dt)=>{let Rt=U*[.76,.72,.7,.48,.45,.5,.54][Dt];tt[Dt].l.push([B(lt,j,-.6),Rt,U,Rt,o()*6])};for(let lt=-480;lt<470;lt+=12)for(let j=-400;j<500;j+=12){let U=lt+o()*10,Dt=j+o()*10;if(Math.hypot(U,Dt-60)>440||Ht(U,Dt))continue;let Rt=v(-1,U,Dt),Bt=g(-1,U,Dt),_t=Rt>86&&Rt<235&&Bt>-40&&Bt<215,Ct=[[26,0],[-26,0],[0,26],[0,-26]].some(([D,w])=>Ht(U+D,Dt+w));if(wt(U,Dt,1.12)||o()>(Ct?.98:_t?.5:.6))continue;if(_t&&o()<.3){kt(U,Dt,26+o()*22,5);continue}let Xt=Math.sin(U*.021+1.3)+Math.cos(Dt*.026-.4),Jt=o()<Ws(.58+Xt*.24,.22,.9);kt(U,Dt,(Jt?84:58)*(.76+o()*.42)*(_t?.74:1),Jt?[3,4,6][Math.floor(o()*3)]:Math.floor(o()*3))}{let lt=77,j=()=>(lt=lt*16807%2147483647)/2147483647;for(let U=-8;U>-190;U-=13)for(let Dt=-14;Dt<175;Dt+=13){let Rt=U-j()*9,Bt=Dt+j()*9,_t=(-Rt-Bt)*ei,Ct=(Bt-Rt)*ei,[Xt,Jt]=N(Rt,Bt);if(_t<(Ct<92?46:24)||[[6,0],[-6,0],[0,6],[0,-6]].some(([Ut,ae])=>!ba(qt,Xt+Ut,Jt+ae))||j()>.8)continue;let D=j()<.7,w=(D?66:50)*(.74+j()*.44),J=D?[3,4,6][Math.floor(j()*3)]:Math.floor(j()*3),It=w*[.76,.72,.7,.48,.45,.5,.54][J];tt[J].l.push([Pn(Xt,Jt,-.6),It,w,It,j()*6])}}let te=Ta([[Pn(0,-106,47),Pn(0,66)],[Pn(0,-62,31),Pn(0,105)]],ni);for(let lt of tt){lt.l.sort((U,Dt)=>U[0].lengthSq()-Dt[0].lengthSq());let j=te(lt.l);for(let[U,Dt,Rt]of[[R,lt.m,lt.l],...lt.top?[[H,lt.top,lt.l.map(([Bt,_t,Ct,Xt,Jt])=>[Bt.clone().setY(Bt.y+Ct*lt.up),_t*.96,1,Xt*.96,Jt])]]:[]]){let Bt=c(U,Dt,Rt);Bt&&(Bt.renderOrder=1,Bt.frustumCulled=!1,y.push({m:Bt,hide:U===H?_t=>_t&&_t.E.y>95?j(_t):Rt.map(()=>!0):j,at:Rt.map(_t=>_t[0]),was:Rt.map((_t,Ct)=>{let Xt=new We;return Bt.getMatrixAt(Ct,Xt),Xt})}))}}{let lt=r(4096,256,(U,Dt,Rt)=>{U.clearRect(0,0,Dt,Rt);for(let[Bt,_t,Ct]of[[120,.94,.42],[190,.74,.16]]){for(let Xt=0;Xt<Bt;Xt++){let Jt=o()<.55?o()<.5?3:6:Math.floor(o()*3),D=Jt>2?.23:.37,w=Rt*_t*(Jt>2?.82:.62)*(.82+o()*.38),J=o()*Dt;U.drawImage(tt[Jt].m.map.image,J-w*D,Rt-w,w*D*2,w)}U.globalCompositeOperation="source-atop",U.fillStyle=`rgba(150,164,160,${Ct})`,U.fillRect(0,0,Dt,Rt),U.globalCompositeOperation="source-over"}});lt.wrapS=Rn,lt.repeat.x=2;let j=new Oe(new ze(470,470,82,72,1,!0),new Je({map:lt,side:Tn,transparent:!0,alphaTest:.3}));j.position.copy(Pn(0,60,36)),i.add(j)}{let lt=["#22331b","#314624","#425b2f","#55703b","#6a8649"],j=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],U=(Ct,Xt,Jt)=>r(256,128,(D,w,J)=>{D.clearRect(0,0,w,J);for(let It=0;It<Xt;It++){let Ut=o()*2-1,ae=w/2+Ut*w*.48,re=J*(.06+.8*Math.abs(Ut)**2.6+.1*Math.sin(Ut*9+1)*(1-Ut*Ut)+o()*Jt),vt=Nn(re,J,o()),Nt=.86-(vt-re)/(J-re)*.8+(o()-.5)*.45;D.fillStyle=Ct[Ws(Math.floor(Nt*5),0,4)],D.fillRect(ae,vt,1.6+o()*3.4,1.4+o()*2.6)}}),Dt=r(256,256,(Ct,Xt,Jt)=>{Ct.clearRect(0,0,Xt,Jt);for(let D=0;D<90;D++){let w=Xt*(.12+o()*.76),J=Jt*(.55+o()*.4),It=(o()-.5)*26;Ct.strokeStyle=["#5f7440","#76834a","#4c6032","#8a875a"][Math.floor(o()*4)],Ct.lineWidth=1.4+o()*1.6,Ct.beginPath(),Ct.moveTo(w,Jt),Ct.quadraticCurveTo(w+It*.2,Jt-J*.6,w+It,Jt-J),Ct.stroke(),D%9===0&&(Ct.strokeStyle="#5d4029",Ct.lineWidth=6,Ct.lineCap="round",Ct.beginPath(),Ct.moveTo(w+It,Jt-J+4),Ct.lineTo(w+It*.94,Jt-J+28),Ct.stroke())}}),Rt=[],Bt=[],_t=[];for(let Ct=-330;Ct<330;Ct+=6)for(let Xt=-230;Xt<330;Xt+=6){let Jt=Ct+o()*6,D=Xt+o()*6;if(Ht(Jt,D)||wt(Jt,D,.95)||Math.hypot(Jt,D)<58)continue;let w=[[13,0],[-13,0],[0,13],[0,-13]].some(([It,Ut])=>Ht(Jt+It,D+Ut)),J=o();if(!(J>(w?.62:.3)))if(J>(w?.4:.1)){let It=1.5+o()*1.1,Ut=5+o()*5;Bt.push([B(Jt,D,-.15),Ut,It,Ut,o()*6])}else{let It=2.6+o()*2.8,Ut=It*(1.7+o()*.8);Rt.push([B(Jt,D,-.2),Ut,It,Ut,o()*6])}}for(let Ct of L)for(let Xt=0;Xt<13;Xt++){let Jt=o()*6.283,D=.9+o()*.3,w=Math.cos(Jt)*Ct.r*D,J=Math.sin(Jt)*Ct.q*D*1.15,It=3.4+o()*2;_t.push([B(Ct.x+w*Math.cos(-Ct.t)-J*Math.sin(-Ct.t),Ct.y+w*Math.sin(-Ct.t)+J*Math.cos(-Ct.t),-.2),It,It,It,o()*6])}for(let Ct of[Rt,Bt])for(let Xt=Ct.length;Xt--;)Math.hypot(Ct[Xt][0].x-ot[0],-Ct[Xt][0].z-ot[1])<7+Ct[Xt][1]/2&&Ct.splice(Xt,1);for(let[Ct,Xt,Jt,D]of[[Rt,lt,2600,.1],[Bt,j,1900,.3]]){c(R,st(U(Xt,Jt,D),"#d2d6c6"),Ct);let w=st(cs(r,o,Xt,.34),"#d2d6c6");c(H,w,Ct.flatMap(([J,It,Ut,ae,re])=>[[J.clone().setY(J.y+Ut*.34),It*1.04,1,ae*1.04,re],[J.clone().setY(J.y+Ut*.84),It*.66,1,ae*.66,re+1]]))}c(R,st(Dt,"#cfccba"),_t)}}function pp({poly:i,disc:t,F3:e,arcAt:n,g:s,P:r,k:o,pol:a,dirt:l}){let c="#4c6c2a",h=(u,d)=>{s.save(),i(u),s.clip(),d(),s.restore()},f=[[11.5,-23.7],[.5,-24.9],[-10.5,-22.5]];i([...n(-1),e(1,200,25),e(1,1,28),...f,e(-1,1,25.4),e(-1,200,5.5)],c),t(0,46,50,l);for(let u of[-1,1]){let d=u>0?27.6:21,m=u>0?47:50;i([e(u,0,-1),e(u,60,-1),e(u,68.5,2.2),e(u,66.6,4.2),e(u,m,d),e(u,0,u>0?28:25.2)],l)}h([e(1,40,0),e(1,40,28),e(1,1,28),...f,e(-1,1,25.4),e(-1,40,25),e(-1,40,0),[0,40]],()=>{t(0,0,13,l),t(0,-13,19.5,l)}),h([[0,0],a(60,45),[0,84.85],a(60,-45)],()=>{i([[0,3.1*Math.SQRT2],[(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2],[0,84.85-3.1*Math.SQRT2],[-(60-2*3.1)*Math.SQRT1_2,30*Math.SQRT2]],"#4f702c")});for(let u of[-1,1])i([e(u,17,6.2),e(u,17,12.2),e(u,50,12.2),e(u,50,6.2)],"#4d6e2b");for(let u of[a(60,45),[0,84.85],a(60,-45)])h(Array.from({length:72},(d,m)=>[Math.cos(m*5*wi)*50,46+Math.sin(m*5*wi)*50]),()=>h([e(1,-4,3.3),e(1,130,3.3),[0,180],e(-1,130,3.3),e(-1,-4,3.3)],()=>t(...u,11,l)));t(0,0,13,l),t(0,46,6.2,l)}var sv=Math.PI/180,mp=Math.SQRT1_2,Te=2,xn=(i,t,e=0)=>new nt(i,e,-t),V_=(i,t,e)=>Math.max(t,Math.min(e,i)),Ru=(i,t,e)=>i+(t-i)*e,Cu=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n},Zc=.168*Te,hs=(i,t)=>{let e=(i-820)*Zc,n=(t-500)*Zc;return[e*-.2119+n*-.9773,e*-.9773+n*.2119]},gp=(i,t)=>[820+(i*-.2119+t*-.9773)/Zc,500+(i*-.9773+t*.2119)/Zc],ii=(i,t,e)=>[i*(t+e)*mp,(t-e)*mp],Wn={[-1]:22,1:20},Pu=[[17,-29],[-17,-30]],Iu=[[620,40],[1320,350],[1300,655],[1140,655],[1120,965],[1240,975],[1400,1400],[1265,1490],[580,1025],[935,570],[910,440],[500,225]].map(i=>hs(...i));function xp({poly:i,arcAt:t,disc:e,g:n,P:s,k:r,fence:o,pol:a}){let l=[ii(1,o(45),Wn[1]),ii(1,4,Wn[1]),...Pu,ii(-1,4,Wn[-1]),ii(-1,o(-45),Wn[-1])];i([...t(-1.5),...l],"#a19c90"),n.save(),i([...t(-1.5),...l]),n.clip();let c=7,h=()=>(c=c*16807%2147483647)/2147483647;for(let f=0;f<60;f++){let[u,d]=a(h()*200,h()*100-50),m=(12+h()*34)*r,[v,g]=s(u,d),p=n.createRadialGradient(v,g,0,v,g,m),y=f%2?"120,112,98":"190,186,176";p.addColorStop(0,`rgba(${y},.2)`),p.addColorStop(1,`rgba(${y},0)`),n.fillStyle=p,n.fillRect(v-m,g-m,m*2,m*2)}e(0,0,13,"#aaa396"),e(0,62,6,"#aca598");for(let f of[a(100,45),[0,141.4],a(100,-45)])e(...f,7,"#aaa396");n.restore(),n.strokeStyle="#f4f1e8",n.lineWidth=Math.max(2.8,.5*r);for(let f of[-1,1])n.beginPath(),n.moveTo(...s(f*7.4,7.4)),n.lineTo(...s(...a(o(45*f),45*f))),n.stroke(),n.strokeRect(...s(f>0?2.1:-7.1,7),5*r,10.4*r)}function _p({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,fence:a,people:l,by:c,many:h,put:f,run:u,link:d,pipe:m,yellow:v,box:g,later:p,woods:y,cross:R}){let b=(at,N={})=>n(at,{side:Le,...N}),O=Array.from({length:31},(at,N)=>{let k=N*3-45;return t(a(k)+.4,k)}),I=[...O,ii(1,a(45),Wn[1]),ii(1,4,Wn[1]),...Pu,ii(-1,4,Wn[-1]),ii(-1,a(-45),Wn[-1])];{let ot=r(2048,2048,(_,A)=>{let M=A/1100,P=(tt,Y)=>[(tt- -550)*M,A-(Y- -560)*M],C=(tt,Y,wt=0)=>{if(_.beginPath(),tt.forEach((Mt,Ht)=>_[Ht?"lineTo":"moveTo"](...P(...Mt))),_.closePath(),_.fillStyle=Y,_.fill(),wt){_.strokeStyle=Y,_.lineJoin="round";for(let[Mt,Ht]of[[1,.5],[2,.25]])_.globalAlpha=Ht,_.lineWidth=wt*Mt*M,_.stroke();_.globalAlpha=1}},W=(tt,Y,wt,Mt,Ht)=>{let kt=Mt.map(Rt=>Rt[0]),te=Mt.map(Rt=>Rt[1]),lt=Math.min(...kt),j=Math.max(...kt),U=Math.min(...te),Dt=Math.max(...te);for(let Rt=0;Rt<tt;Rt++){let Bt=Ru(lt,j,o()),_t=Ru(U,Dt,o());if(!Cu(Mt,Bt,_t))continue;let[Ct,Xt]=P(Bt,_t);_.globalAlpha=wt*(.4+o()*.6),_.fillStyle=Y[Math.floor(o()*Y.length)],_.fillRect(Ct,Xt,(.6+o()*Ht)*M,(.6+o()*Ht*.7)*M)}_.globalAlpha=1},V=[[-550,-560],[550,-560],[550,540],[-550,540]],H=[[700,-900],[2600,-900],[2600,640],[1330,640],[1330,340],[640,20]].map(tt=>hs(...tt)),st=[[1322,600],[2700,560],[2700,2600],[1700,1750],[1480,1500],[1340,1e3]].map(tt=>hs(...tt)),X=[[355,-10],[560,-10],[640,70],[500,225],[395,120],[200,-420],[360,-470]].map(tt=>hs(...tt));C(V,"#544a30"),W(46e3,["#6a5a38","#3f3a22","#4d5a2c","#7a6540","#5d6a34"],.6,V,4),C(H,"#56692f",6),W(9e3,["#6b7c3a","#475a27","#7d7a48"],.4,H,3),C(st,"#527030",5),W(8e3,["#648540","#456127"],.35,st,3),C([[430,960],[600,1010],[640,1180],[560,1340],[480,1250],[440,1080]].map(tt=>hs(...tt)),"#b0a384",6),C([...I.map(([tt,Y])=>[tt*1.07,Y*1.07+3])],"#9a906f",5),C(X,"#7d7a72",4),C(Iu,"#958d7e",4),W(12e3,["#bdb6a8","#6d6557","#847b6b","#a8a091"],.5,Iu,1.8)});ot.anisotropy=8;let F=new Sn(1100,1100);F.rotateX(-Math.PI/2),e(F,new $e({map:ot,roughness:1}),!1).position.copy(xn(-550+1100/2,-560+1100/2,-.25))}u(O.map(at=>xn(...at)),4*Te,m,.3),u([xn(...O.at(-1)),xn(...ii(1,a(45),Wn[1])),xn(...ii(1,34,Wn[1]))],4*Te,v,.6),u([xn(...O[0]),xn(...ii(-1,a(-45),Wn[-1])),xn(...ii(-1,34,Wn[-1]))],4*Te,v,.6),u([ii(1,34,Wn[1]),ii(1,4,Wn[1]),...Pu,ii(-1,4,Wn[-1]),ii(-1,34,Wn[-1])].map(at=>xn(...at)),8*Te,m,.3);let x=n("#8f7a5c");for(let at of[-1,1]){let N=Math.PI/2-at*Math.PI/4,k=Wn[at]-4;f(c(at,58,k,1.5*Te),14*Te,.16*Te,1.1*Te,N,x),f(c(at,58,k+1.6,2.5*Te),14*Te,.9*Te,.14*Te,N,x),h(g,m,[-.42,0,.42].map(ot=>[c(at,58+ot*14*Te,k,.75*Te),.16*Te,1.5*Te,.9*Te,N]))}{let k=(ot,F,L)=>{e(ot,n(F),!0).position.copy(xn(11,-10,L))};k(new ze(1.5,1.7,.4,5),"#1b1d21",.2),k(new ze(.22,.3,3.8,10),"#2b2e34",2.2),k(new bn(.32,12,10),"#fbfbf6",4.4)}{let at=[],N=-Math.PI*.75,k=(ot,F,L)=>c(-1,ot,Wn[-1]+10+F,L);for(let ot=0;ot<3;ot++){at.push([k(88,ot*4.6,(1.2+ot)*Te),14*Te,.16*Te,1*Te,N]);for(let F=-12;F<13;F+=5)o()<.7&&l.push(k(88+F,ot*4.6,(1.3+ot)*Te))}h(g,n("#b9bec2",{metalness:.4,roughness:.4}),at);for(let[ot,F,L]of[[828,716,"#2f62a8"],[800,742,"#2f62a8"],[625,925,"#dfe3e2"]]){let[_,A]=hs(ot,F);f(xn(_,A,3.7*Te),3.8*Te,7.4*Te,3.8*Te,.7,n(L)),f(xn(_,A,7.7*Te),4*Te,.7*Te,4*Te,.7,n("#e9ecea"))}}{let[at,N]=hs(1238,800),k=.21,ot=22*Te,F=19*Te,L=n("#1f5a3a",{roughness:.8}),_=n("#eef0ea",{roughness:.6}),A=C=>(p.push(C),C);A(f(xn(at,N,.15),34*Te,.3,44*Te,k,n("#a9a49a"),!1)),A(f(xn(at,N,4.5*Te),ot,9*Te,F,k,L)),A(f(xn(at,N,9*Te),ot*1.1,.7*Te,F*1.14,k,_));{let C=(H,st,X)=>xn(at+H*Math.cos(k)+st*Math.sin(k),N-H*Math.sin(k)*-1+st*Math.cos(k),X),W=ot*.56,V=F*.58;A(e(s([[C(-W,V,9.3*Te),C(W,V,9.3*Te),C(W,0,13*Te),C(-W,0,13*Te)],[C(-W,0,13*Te),C(W,0,13*Te),C(W,-V,9.3*Te),C(-W,-V,9.3*Te)]]),b("#6f7376"),!0))}let[M,P]=hs(1178,800);A(f(xn(M,P,5.4*Te),10.4*Te,4.4*Te,.4,k,_)),A(f(xn(M,P,5.4*Te),9.4*Te,3.6*Te,.8,k,n("#e8c47a",{emissive:"#7a5a20",emissiveIntensity:.4})));for(let[C,W]of[[1182,706],[1230,706],[1160,770],[1156,866],[1156,912],[1190,938],[1246,938]]){let[V,H]=hs(C,W);A(f(xn(V,H,2.4*Te),6*Te,.2*Te,2.6*Te,o()*3,n("#2f5fb8"))),A(f(xn(V,H,1.2*Te),5.4*Te,.2*Te,5*Te,o()*3,n("#2a55a6")))}}{let at=n("#20272e",{roughness:.25,metalness:.4}),N=[];for(let[k,ot,F,L,_]of[[1e3,590,.5,"#c9ccd0",0],[960,650,.5,"#7c2430",1],[905,720,.6,"#2b2e33",1],[720,985,.7,"#e9e9e4",0],[780,1070,2.3,"#36506e",1],[880,1140,2.3,"#a3a7aa",1],[1e3,1220,2.3,"#23262b",0],[860,250,2.6,"#5c6b52",1],[980,300,2.6,"#dfe0dc",1],[1110,380,2.6,"#8f2f2c",0]]){let[A,M]=hs(k,ot),P=n(L,{roughness:.35,metalness:.25}),C=(W,V)=>xn(A-W*Math.sin(F),M+W*Math.cos(F),V);f(C(0,1.9*Te),6*Te,1.8*Te,15*Te,F,P),f(C(-.8*Te,(_?3.9:3.5)*Te),5.3*Te,(_?2.2:1.5)*Te,(_?10:7.5)*Te,F,at),f(C(-.8*Te,(_?5.05:4.3)*Te),5.2*Te,.2*Te,(_?9.4:5.8)*Te,F,P);for(let W of[-1,1])for(let V of[-4.7,4.7]){let H=C(V*Te,1.1*Te);H.x+=W*2.8*Te*Math.cos(F),H.z-=W*2.8*Te*Math.sin(F),N.push([H,.5*Te,2.2*Te,2.2*Te,F])}}h(g,n("#17181a"),N)}for(let at=40;at<170;at+=14+o()*18)l.push(c(1,at,Wn[1]+6+o()*6));for(let[at,N]of[[-24,-44],[-9,-42],[8,-43],[30,-40]])l.push(xn(at,N));let E=["#1a2a17","#263c20","#35522b","#476837","#5a7c42"],Q=["#12221a","#1a3023","#24402c","#315538","#42684a"],B=new Sn(1,1).rotateX(-Math.PI/2),dt=(at,N)=>new Je({map:at,alphaTest:.4,side:Le,color:N}),yt=[cs(r,o,E),cs(r,o,Q,.5)],ft=[.76,.72,.48,.45,.54],Pt=[ls(r,o,0),ls(r,o,2),Hi(r,o,1),Hi(r,o,0),Hi(r,o,1)].map((at,N)=>({l:[],up:N<2?.6:.5,top:dt(yt[N<2?0:1],"#d6dccd"),m:dt(at,N>1?"#d3dcd2":"#dadfcf")})),mt=I.map(([at,N])=>{let k=Math.hypot(at,N)||1;return[at+at/k*9,N+N/k*9]}),Tt=(at,N,k,ot)=>[[0,0],[ot,0],[-ot,0],[0,ot],[0,-ot]].some(([F,L])=>Cu(at,N+F,k+L)),xt=(at,N)=>{if(Cu(mt,at,N)||Tt(Iu,at,N,10))return!0;let[k,ot]=gp(at,N);return k>1130&&ot>330&&ot<1500||k>1300&&ot>-200||k>560&&k<1e3&&ot>420&&ot<1010&&at<0||ot<240&&k>180+(ot+470)*.3&&k<420+(ot+470)*.42?!0:k>420&&k<660&&ot>940&&ot<1300};for(let at=-520;at<520;at+=17)for(let N=-540;N<520;N+=17){let k=at+o()*14,ot=N+o()*14;if(Math.hypot(k,ot-30)>500||xt(k,ot))continue;let[F,L]=gp(k,ot),_=[[24,0],[-24,0],[0,24],[0,-24]].some(([V,H])=>xt(k+V,ot+H)),A=L<260&&F>640;if(o()>(A?.28:_?.85:.6))continue;let M=o()<.6,P=(M?128:94)*(.76+o()*.46),C=M?2+Math.floor(o()*3):Math.floor(o()*2),W=P*ft[C];Pt[C].l.push([xn(k,ot,-1),W,P,W,o()*6])}let qt=Ta([[xn(0,-106,47),xn(0,66)],[xn(0,-62,31),xn(0,105)]],200);for(let at of Pt){at.l.sort((k,ot)=>k[0].lengthSq()-ot[0].lengthSq());let N=qt(at.l);for(let[k,ot,F]of[[R,at.m,at.l],[B,at.top,at.l.map(([L,_,A,M,P])=>[L.clone().setY(L.y+A*at.up),_*.96,1,M*.96,P])]]){let L=h(k,ot,F);L&&(L.renderOrder=1,L.frustumCulled=!1,y.push({m:L,hide:k===B?_=>_&&_.E.y>95?N(_):F.map(()=>!0):N,at:F.map(_=>_[0]),was:F.map((_,A)=>{let M=new We;return L.getMatrixAt(A,M),M})}))}}{let at=r(4096,256,(k,ot,F)=>{k.clearRect(0,0,ot,F);for(let[L,_,A]of[[110,.96,.4],[170,.78,.14]]){for(let M=0;M<L;M++){let P=o()<.6?2+Math.floor(o()*3):Math.floor(o()*2),C=P>1?.24:.37,W=F*_*(P>1?.82:.64)*(.82+o()*.38),V=o()*ot;k.drawImage(Pt[P].m.map.image,V-W*C,F-W,W*C*2,W)}k.globalCompositeOperation="source-atop",k.fillStyle=`rgba(150,164,160,${A})`,k.fillRect(0,0,ot,F),k.globalCompositeOperation="source-over"}});at.wrapS=Rn,at.repeat.x=1;let N=new Oe(new ze(530,530,150,72,1,!0),new Je({map:at,side:Tn,transparent:!0,alphaTest:.3}));N.position.copy(xn(0,0,70)),i.add(N)}{let at=["#22331b","#314624","#425b2f","#55703b","#6a8649"],N=["#26381c","#3a5226","#4f6a31","#66823d","#7d984c"],k=(L,_,A)=>r(256,128,(M,P,C)=>{M.clearRect(0,0,P,C);for(let W=0;W<_;W++){let V=o()*2-1,H=P/2+V*P*.48,st=C*(.06+.8*Math.abs(V)**2.6+.1*Math.sin(V*9+1)*(1-V*V)+o()*A),X=Ru(st,C,o()),tt=.86-(X-st)/(C-st)*.8+(o()-.5)*.45;M.fillStyle=L[V_(Math.floor(tt*5),0,4)],M.fillRect(H,X,1.6+o()*3.4,1.4+o()*2.6)}}),ot=[],F=[];for(let L=-340;L<340;L+=9)for(let _=-340;_<340;_+=9){let A=L+o()*9,M=_+o()*9;if(xt(A,M))continue;let P=[[16,0],[-16,0],[0,16],[0,-16]].some(([W,V])=>xt(A+W,M+V)),C=o();if(!(C>(P?.6:.26)))if(C>(P?.4:.1)){let W=(1.5+o())*Te,V=(4+o()*4)*Te;F.push([xn(A,M,-.3),V,W,V,o()*6])}else{let W=(2.4+o()*2.4)*Te,V=W*(1.6+o()*.8);ot.push([xn(A,M,-.4),V,W,V,o()*6])}}for(let[L,_,A,M]of[[ot,at,2600,.1],[F,N,1900,.3]]){h(R,dt(k(_,A,M),"#d2d6c6"),L);let P=dt(cs(r,o,_,.34),"#d2d6c6");h(B,P,L.flatMap(([C,W,V,H,st])=>[[C.clone().setY(C.y+V*.34),W*1.04,1,H*1.04,st],[C.clone().setY(C.y+V*.84),W*.66,1,H*.66,st+1]]))}}}var H_=Math.PI/180,ur=Math.SQRT1_2,Ai=(i,t,e=0)=>new nt(i,e,-t),wa=(i,t,e)=>i+(t-i)*e,Lu=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++){let[o,a]=i[s],[l,c]=i[r];a>e!=c>e&&t<(l-o)*(e-a)/(c-a)+o&&(n=!n)}return n},Wi=(i,t)=>[(t-i)*ur,(i+t)*ur],W_=(i,t)=>[(t-i)*ur,(i+t)*ur],Mp=(i,t)=>{let e=i/(t*ur)-1,n=1/Math.hypot(1,e);return{a:s=>i-e*s,spot:(s,r=0)=>Wi(i-e*s+r*n,s+r*e*n),turn:Math.atan2((1-e)*ur,(1+e)*ur),off:(s,r)=>(s-i+e*r)*n}},Ea=248,X_=[138,266],Xs=123,qs=[40.5,12],Du="#56742f",Aa="#827b71",Jc=[[8,177.4],[32,174.8],[51.6,177.4],[68.6,184],[80.7,192.6],[88,205.3],[89.2,217.4],[86.7,234.3],[80.7,247.7],[68.6,261],[56.5,270.7],[37,273],[14,272],[-.5,265.8],[-5.3,257.3],[-4.1,236.8],[-5.3,222],[-.5,204],[3.2,188.3]].map(i=>Wi(...i)),Nu=[10.2,257.8],hr=5*H_,q_=(i,t)=>[Nu[0]+i*Math.cos(hr)-t*Math.sin(hr),Nu[1]-i*Math.sin(hr)-t*Math.cos(hr)],Uu=i=>[[-34,-30],[20,-37],[110,-37],[i.a(0)-9,-25],[i.a(0)+2,-3],[i.a(0)+2,0],[i.a(Ea)+8,Ea],[i.a(Ea)+6,272],[130,285],[112,293],[101,312],[60,306],[26,309],[6,292],[-8,264],[-9,205],[-11,172],[-36,137],[-44,81],[-37,20]].map(t=>Wi(...t)),yp=i=>[i.spot(300,28),i.spot(256,26),[149,280],[130,285],[112,293],[104,312],[120,334],[150,346]].map((t,e)=>e<2?t:Wi(...t)).concat([i.spot(352,28)]);function vp({poly:i,disc:t,F3:e,g:n,P:s,k:r,pol:o,fence:a}){let l=11,c=()=>(l=l*16807%2147483647)/2147483647,h=(d,m)=>{n.save(),i(d),n.clip(),m(),n.restore()},f=Mp(a(-45),a(0)),u=Uu(f);i(u,Du),h(u,()=>{for(let d=0;d<90;d++){let m=-150+c()*300,v=-40+c()*290,g=(8+c()*26)*r,[p,y]=s(m,v),R=n.createRadialGradient(p,y,0,p,y,g),b=d%3?"150,140,78":"52,84,34";R.addColorStop(0,`rgba(${b},.22)`),R.addColorStop(1,`rgba(${b},0)`),n.fillStyle=R,n.fillRect(p-g,y-g,g*2,g*2)}h([[0,-5],e(1,150,3.4),[0,215],e(-1,150,3.4)],()=>t(0,46.4,51.5,Aa)),i([[-19.3,-.6],[-9.6,-13],[2,-17],[10.4,-13],[11,-2],[8,8],[-2,12],[-9,9]].map(d=>Wi(...d)),Aa),n.strokeStyle=Aa,n.lineJoin="round",n.lineWidth=3*r,n.stroke(),i([e(-1,19,9.5),e(-1,30,9),e(-1,47,13),e(-1,43,18),e(-1,20,18)],Aa),n.lineCap="round",n.lineWidth=5.4*r;for(let d of[-1,1])n.beginPath(),n.moveTo(...s(0,0)),n.lineTo(...s(...o(62,45*d))),n.stroke();i([[8,5],[54,4.6],[57.5,9],[57,52],[53,56],[9,55],[5,51],[5,9]].map(m=>Wi(...m)),"#5a7331"),n.strokeStyle="#5a7331",n.lineWidth=2.4*r,n.stroke();for(let d of[o(60,45),o(60,-45)])t(...d,6,Aa);i([[-4.5,40],[-1.5,26],[1.2,26.5],[5,40]],"#8a8278");for(let[d,m,v]of[[0,46,8.2],[-4,44,5],[4,47,5.6],[1,41,4.6]])t(d,m,v,"#8a8278");for(let d=0;d<5200;d++){let m=c()*6.283,v=Math.sqrt(c())*60,g=Math.cos(m)*v,p=38+Math.sin(m)*v,[y,R]=s(g,p),b=["rgba(196,190,180,.35)","rgba(80,74,66,.35)","rgba(120,130,70,.22)"][d%3];n.fillStyle=b,n.fillRect(y,R,1+c()*3,1+c()*2.4)}i(Jc,"#827f79"),h(Jc,()=>{for(let d=0;d<5200;d++){let[m,v]=Wi(-6+c()*96,174+c()*100),[g,p]=s(m,v);n.fillStyle=["rgba(160,156,148,.4)","rgba(102,99,93,.4)","rgba(143,138,128,.4)"][d%3],n.fillRect(g,p,(.5+c()*1.5)*r,(.5+c())*r)}})}),n.strokeStyle="#f4f1e8",n.lineWidth=Math.max(2.6,.34*r);for(let d of[-1,1])n.beginPath(),n.moveTo(...s(d*4.3,4.3)),n.lineTo(...s(...o(d<0?a(-45)-1:172,45*d))),n.stroke(),n.strokeRect(...s(d>0?1.04:-4.34,3.91),3.3*r,6.4*r)}function Sp({S:i,pol:t,add:e,std:n,sheet:s,paper:r,rnd:o,fence:a,people:l,by:c,many:h,put:f,run:u,link:d,pipe:m,box:v,later:g,woods:p,cross:y,flagpole:R}){let b=Mp(a(-45),a(0)),O=b.turn,I=(F,L={})=>n(F,{side:Le,...L}),x=(F,L,_=0)=>Ai(...b.spot(F,L),_),E=(F,L,_=0)=>Ai(...Wi(F,L),_),Q=(F,L,_,A)=>[b.spot(F,_),b.spot(L,_),b.spot(L,A),b.spot(F,A)];{let A=r(2048,2048,(C,W)=>{let V=W/1100,H=(kt,te)=>[(kt- -550)*V,W-(te- -400)*V],st=(kt,te,lt=0)=>{if(C.beginPath(),kt.forEach((j,U)=>C[U?"lineTo":"moveTo"](...H(...j))),C.closePath(),C.fillStyle=te,C.fill(),lt){C.strokeStyle=te,C.lineJoin="round";for(let[j,U]of[[1,.5],[2,.25]])C.globalAlpha=U,C.lineWidth=lt*j*V,C.stroke();C.globalAlpha=1}},X=(kt,te,lt)=>{C.strokeStyle=te,C.lineWidth=lt*V,C.beginPath(),kt.forEach((j,U)=>C[U?"lineTo":"moveTo"](...H(...j))),C.stroke()},tt=(kt,te,lt,j,U)=>{let Dt=j.map(Jt=>Jt[0]),Rt=j.map(Jt=>Jt[1]),Bt=Math.min(...Dt),_t=Math.max(...Dt),Ct=Math.min(...Rt),Xt=Math.max(...Rt);for(let Jt=0;Jt<kt;Jt++){let D=wa(Bt,_t,o()),w=wa(Ct,Xt,o());if(!Lu(j,D,w))continue;let[J,It]=H(D,w);C.globalAlpha=lt*(.4+o()*.6),C.fillStyle=te[Math.floor(o()*te.length)],C.fillRect(J,It,(.5+o()*U)*V,(.5+o()*U*.7)*V)}C.globalAlpha=1},Y=[[-550,-400],[550,-400],[550,700],[-550,700]],wt=Uu(b),Mt=Q(8,352,10,30),Ht=yp(b);st(Y,"#4c4a2c"),tt(42e3,["#665a38","#3a3d22","#4d5c2c","#74603c","#5a6a34"],.6,Y,3.4),st(Q(-900,900,22,66),"#5f6d36",8),st(Q(-4,300,0,24),Du,5),st(Q(12,112,50,94),"#64753a",14),st(wt,Du,4),tt(15e3,["#6b8238","#476128","#7d7f48","#5f7c33"],.35,wt,2.4),st(Jc,"#807d78"),tt(5e3,["#a09c94","#66635d","#8f8a80"],.5,Jc,1.6);for(let kt of[Mt,Ht])st(kt,"#98928a",3),tt(11e3,["#bdb8ae","#6f6a61","#857f75","#aaa49a"],.5,kt,1.5);st(Q(-900,900,qs[0]-qs[1],qs[0]+qs[1]),"#5d5e61");for(let kt of[-.5,.5])X([b.spot(-900,qs[0]+kt),b.spot(900,qs[0]+kt)],"#c9a93f",.35);for(let kt of[-10.6,10.6])X([b.spot(-900,qs[0]+kt),b.spot(900,qs[0]+kt)],"#dcdcd6",.4)});A.anisotropy=8;let M=new Sn(1100,1100);M.rotateX(-Math.PI/2),e(M,new $e({map:A,roughness:1}),!1).position.copy(Ai(-550+1100/2,-400+1100/2,-.25))}let B=n("#8f989c",{metalness:.5,roughness:.45});u([-4,60,124,188,Ea].map(F=>x(F,0)),6,m,.24);{let F=[x(Ea,.8),E(...X_)];u(F,8,B,.24),h(new ze(1,1,1,8),B,F.map(L=>[L.clone().setY(4.2),.2,8.4,.2]))}{let F=[[137,271,3.4,1.6],[131.5,272,3,1.2],[124.5,275,4.6,1.5],[117,277.5,3.4,2.1],[111.5,275,3.6,1.6],[106,278.5,3.8,1.3],[99.5,283,5,2.6],[97.6,291,3.8,1.5],[96.4,297,4.4,1.4],[97.5,304,4.2,1.8],[98,312,5.2,2]],L=new gi(.62,1),_=L.attributes.position,A=new Map;for(let M=0;M<_.count;M++){let P=[_.getX(M),_.getY(M),_.getZ(M)].map(W=>W.toFixed(2)).join(),C=A.get(P)??(A.set(P,.8+o()*.36),A.get(P));_.setXYZ(M,_.getX(M)*C,_.getY(M)*C,_.getZ(M)*C)}L.computeVertexNormals();for(let[M,P]of[["#85837d",0],["#77756f",1],["#96938b",2]])h(L,n(M,{flatShading:!0}),F.filter((C,W)=>W%3===P).map(([C,W,V,H])=>[E(C,W,H*.34),V,H*1.3,V*(.6+o()*.25),O+o()*1.4-.7]))}{let F=[E(8,-24.8),E(-9.6,-24.2),E(-21.7,-9.7),E(-20.5,20)];u(F,17,B,.24),u(F,8.5,B,.18);let L=_=>_.clone().multiplyScalar(.8).setY(21);g.push(e(s([[F[1].clone().setY(17),F[2].clone().setY(17),L(F[2]),L(F[1])]],()=>[0,0,7,2]),d,!1,!1)),h(new ze(1,1,1,8),B,F.map(_=>[_.clone().setY(9),.3,18,.3]))}for(let[F,L,_,A]of[[-1,21,43,18],[1,22,49,19]]){u([c(F,F<0?8:20,F<0?24.8:20.5),c(F,L,A)],6,B,.2);let M=(X,tt,Y)=>c(F,X,A+tt,Y),P=Math.PI/2-F*Math.PI/4,C=n("#3d443f"),W=I("#2c5b49",{roughness:.55,metalness:.25}),V=I("#3f7f68",{roughness:.5}),H=9.5;e(s([[M(L-1.5,-2.4,9.2),M(_+1.5,-2.4,9.2),M(_+1.5,H+1.2,7.6),M(L-1.5,H+1.2,7.6)]]),W,!0),e(s([[M(L-1.5,-2.4,8.5),M(_+1.5,-2.4,8.5),M(_+1.5,-2.4,9.3),M(L-1.5,-2.4,9.3)],[M(L-1.5,-2.4,8.5),M(L-1.5,H+1.2,6.9),M(L-1.5,H+1.2,7.7),M(L-1.5,-2.4,9.3)],[M(_+1.5,-2.4,8.5),M(_+1.5,H+1.2,6.9),M(_+1.5,H+1.2,7.7),M(_+1.5,-2.4,9.3)]]),V,!1);let st=[];for(let X=0;X<=3;X++)for(let tt of[0,H])st.push([M(wa(L,_,X/3),tt,tt?3.7:4.3),.42,tt?7.4:8.6,.42,P]);h(v,C,st),u([M(L,0,0),M(_-4,0,0)],6,B,.18),u([M(L,0,0),M(L,H,0),M(_,H,0)],6,B,.18),f(M((L+_)/2,H-2,1.6),_-L-3,.22,1.2,P,n("#c3c8ca",{metalness:.4,roughness:.4})),f(M((L+_)/2,4,.06),_-L,.1,H,P,n("#8d8880"),!1)}{let F=n("#20272e",{roughness:.25,metalness:.4}),L=[],_=O,A=["#a8231f","#b32c26","#3a3f46","#1f2226","#c9ccd0","#22252a","#8c9196","#e9e9e4","#d1a321","#2f4a6b","#5c6066","#dfe0dc","#7c2430","#474c52","#b9bdc1","#2b2e33","#93989c","#1d2833"],M=0;for(let P=18;P<240;P+=10.6+o()*1.6){if(M++,M===3||Math.abs(P-Xs-4)<16||o()<.12)continue;let[C,W]=b.spot(P,18.5+o()*1.4),V=o()<.55,H=n(A[M%A.length],{roughness:.35,metalness:.25}),st=(X,tt)=>Ai(C-X*Math.sin(_),W+X*Math.cos(_),tt);f(st(0,1.95),6,1.8,15,_,H),f(st(.9,V?3.9:3.5),5.3,V?2.2:1.5,V?10:7.5,_,F),f(st(.9,V?5.05:4.3),5.2,.2,V?9.4:5.8,_,H);for(let X of[-1,1])for(let tt of[-4.7,4.7]){let Y=st(tt,1.1);Y.x+=X*2.8*Math.cos(_),Y.z-=X*2.8*Math.sin(_),L.push([Y,.5,2.2,2.2,_])}}h(v,n("#17181a"),L)}{let M=r(912,624,(C,W,V)=>{C.clearRect(0,0,W,V);let H="#1f5b3c",st=(X,tt,Y)=>{C.beginPath(),C.moveTo(X,V-X),C.lineTo(X,214+X),C.lineTo(150,214+X),C.arc(W/2,330,318-X,Math.PI*1.128,Math.PI*1.872),C.lineTo(W-150,214+X),C.lineTo(W-X,214+X),C.lineTo(W-X,V-X),C.closePath(),tt&&(C.fillStyle=tt,C.fill()),Y&&(C.strokeStyle=H,C.lineWidth=Y,C.stroke())};st(4,"#f4f5f0"),st(20,0,7),C.fillStyle=H,C.beginPath(),C.arc(W/2,330,208,Math.PI*1.195,Math.PI*1.805),C.closePath(),C.fill();for(let X=0;X<9;X++){let tt=Math.PI*(1.215+X*.0712),Y=W/2+Math.cos(tt)*253,wt=330+Math.sin(tt)*253;for(let[Mt,Ht]of[[-8,2],[8,2],[0,-9]])C.beginPath(),C.arc(Y+Mt,wt+Ht,8.5,0,7),C.fill();C.fillRect(Y-2,wt,4,19)}C.textAlign="center",C.textBaseline="middle",C.fillStyle="#f4f5f0",C.font="700 62px Georgia,'Times New Roman',serif",C.fillText("2006",W/2,176),C.fillStyle=H,C.font="700 118px Georgia,'Times New Roman',serif",C.fillText("Fitzgerald",W/2,350,W-110),C.fillText("Field",W/2,494)}),P=new $e({map:M,alphaTest:.5,roughness:.6,emissive:"#fff",emissiveMap:M,emissiveIntensity:.12});for(let C of[0,1]){let W=e(new Sn(7.6,5.2),P,!C);W.position.copy(x(Xs,-2.2+(C?.06:-.06),7.3)),W.rotation.y=O+(C?Math.PI:0)}h(new ze(1,1,1,8),B,[-5.6,5.6].map(C=>[x(Xs+C,-2.2,4.9),.17,9.8,.17])),f(x(Xs,-2.2,9.7),11.4,.28,.28,O,B)}{let[F,L]=b.spot(Xs+10,8.2);R(F,L,25);let _=n("#6f655a",{flatShading:!0}),A=[],M=17;for(let V=0;V<26;V++)for(let H=0;H<3;H++){let st=(V+H*.5)/26*6.2832;A.push([x(Xs+5+Math.cos(st)*9.5,8.4+Math.sin(st)*3.4,.36+H*.62),1.9,.58,1,O+Math.atan2(Math.cos(st)*3.4,-Math.sin(st)*9.5)])}h(v,_,A);let P=e(new ze(1,1,.2,24),n("#4a3a2a"),!1);P.scale.set(9.3,1,3.2),P.rotation.y=O,P.position.copy(x(Xs+5,8.4,1.7));let C=V=>r(192,160,(H,st,X)=>{H.clearRect(0,0,st,X);for(let tt=0;tt<2400;tt++){let Y=o()*6.283,wt=Math.sqrt(o()),Mt=st/2+Math.cos(Y)*wt*st*.47,Ht=X*.54+Math.sin(Y)*wt*X*.46,kt=.5-Math.sin(Y)*wt*.3+(o()-.5)*.5;H.fillStyle=V[Math.max(0,Math.min(3,Math.floor(kt*4)))],H.fillRect(Mt,Ht,2+o()*4,2+o()*3)}}),W=(V,H)=>h(y,new Je({map:C(V),alphaTest:.4,side:Le}),H.map(([st,X,tt])=>[x(Xs+st,8.4,1.3),tt,X,tt,o()*3]));W(["#2a1a20","#452630","#5e3440","#76505a"],[[8,4.8,6]]),W(["#2c4020","#46602c","#64803c","#9bb060"],[[1,5,5.6],[-2.6,2.4,3]]),W(["#39502c","#55703c","#7c9450","#b8bf8a"],[[13,2,3.4],[4.6,2.2,3.2]])}{let F=n("#6d5a48"),L=[],_=[],A=[-560,-430,-300,-170,-45,78,200,325,450,580],M=33;for(let W of A)L.push([x(W,60,M/2),.85,M,.85,0]),_.push([x(W,60,M-2.4),8,.45,.45,O+Math.PI/2]);h(new ze(.42,.56,1,7),F,L),h(v,n("#5d4c3d"),_);let P=[];for(let W=1;W<A.length;W++)for(let[V,H]of[[-3.4,M-2],[3.4,M-2],[0,M-8]])for(let st=0;st<8;st++)for(let X of[st/8,(st+1)/8]){let tt=x(wa(A[W-1],A[W],X),60+V,H-10*X*(1-X));P.push(tt.x,tt.y,tt.z)}let C=new hn;C.setAttribute("position",new Ve(P,3)),i.add(new zo(C,new Yr({color:"#2c2d2f"})))}{let F=(V,H,st=0)=>E(...q_(V,H),st),L=[E(-5,242),E(-5.4,258),E(4,269),E(25,271)],_=n("#7f8a8f",{metalness:.5,roughness:.45}),A=E(...Nu),M=V=>V.clone().lerp(A,.32).setY(20);u(L,16,_,.3),u(L,8,_,.2),h(new ze(1,1,1,8),_,L.map(V=>[V.clone().setY(8.2),.26,16.4,.26]));let P=L.map(M);e(s([0,1,2].map(V=>[L[V].clone().setY(16),L[V+1].clone().setY(16),P[V+1],P[V]]),()=>[0,0,7,2]),d,!1,!1),h(v,_,P.slice(1).map((V,H)=>{let st=P[H];return[st.clone().lerp(V,.5),st.distanceTo(V),.28,.28,-Math.atan2(V.z-st.z,V.x-st.x)]})),u([E(25,271),E(35,275.5),E(56.5,273.5),E(64,268)],4,m,.2);for(let[V,H,st,X]of[[42,263.5,[.09,1],23],[-4,222,[-1,.03],22]]){let tt=E(V,H),[Y,wt]=Wi(...st),Mt=Math.hypot(Y,wt),Ht=new nt(Y/Mt,0,-wt/Mt),kt=new nt(-Ht.z,0,Ht.x),te=(Dt,Rt,Bt)=>tt.clone().addScaledVector(kt,Dt).addScaledVector(Ht,Rt).setY(Bt),lt=Math.atan2(-kt.z,kt.x),j=X/2,U=n("#333a36");e(s([[te(-j-1,4.6,7.8),te(j+1,4.6,7.8),te(j+1,-4.6,9),te(-j-1,-4.6,9)]]),I("#2c5b49",{roughness:.55,metalness:.25}),!0);for(let Dt of[-4.6,4.6])f(te(0,Dt,Dt<0?8.7:7.5),X+2,.7,.2,lt,n("#3f7f68"));h(v,U,[-1,-.34,.34,1].flatMap(Dt=>[-4,4].map(Rt=>[te(Dt*j,Rt,Rt<0?4.3:3.8),.4,Rt<0?8.6:7.6,.4,lt]))),u([te(-j,-4,0),te(j-4.5,-4,0)],5,B,.18),u([te(-j,-4,0),te(-j,4,0),te(j,4,0),te(j,-4,0)],5,B,.18),f(te(0,2.4,1.6),X-4,.22,1.2,lt,n("#c3c8ca",{metalness:.4,roughness:.4}))}h(v,n("#f4f3ee"),[[60,0],[60,60],[0,60]].map(V=>[F(...V,.1),1.2,.3,1.2,Math.PI/4+hr])),f(F(0,0,.02),1.4,.12,1.4,Math.PI/4+hr,n("#f7f6f1"),!1),f(F(24.7,24.7,.05),2,.14,.5,hr,n("#f7f6f1"),!1);let C=n("#c9c4b8"),W=Math.atan2(Wi(1,-.05)[1],Wi(1,-.05)[0]);for(let[V,H]of[[36,299],[44,298.6]]){let st=Math.cos(W),X=Math.sin(W),tt=(Y,wt,Mt)=>E(V,H,Mt).add(new nt(Y*st+wt*X,0,-Y*X+wt*st));f(tt(0,0,2.5),7,.2,2.5,W,C);for(let Y of[-2.4,2.4])f(tt(0,Y,1.5),7,.18,.9,W,C);for(let Y of[-2.4,2.4])f(tt(Y,0,1.25),.3,2.4,3.4,W,C)}{let V=n("#f1f3f1",{roughness:.6}),H=O;f(E(-2,180,4.7),5.6,2.7,.22,H,V);for(let st of[-2,2])f(E(-2.2,180+st,2.6),.22,5.2,.22,H,n("#7e8486"))}}for(let F=52;F<100;F+=7+o()*9)l.push(c(-1,F,20+o()*6));for(let F=58;F<96;F+=9+o()*10)l.push(c(1,F,22+o()*5));for(let F=24;F<236;F+=22+o()*26)l.push(x(F,5));let dt=["#1d3016","#2c4720","#3f612c","#557c38","#6f9648"],yt=["#12221a","#1a3023","#24402c","#315538","#42684a"],ft=new Sn(1,1).rotateX(-Math.PI/2),Pt=(F,L)=>new Je({map:F,alphaTest:.4,side:Le,color:L}),mt=[cs(r,o,dt),cs(r,o,yt,.5)],Tt=[.78,.74,.76,.48,.46,.54],xt=[ls(r,o,0),ls(r,o,2),ls(r,o,2),Hi(r,o,1),Hi(r,o,0),Hi(r,o,1)].map((F,L)=>({l:[],up:L<3?.6:.5,top:Pt(mt[L<3?0:1],L<3?"#e4ecd2":"#d6dccd"),m:Pt(F,L>2?"#d3dcd2":L?"#eef4d8":"#dfe8cf")})),qt=Uu(b),at=yp(b),N=(F,L)=>Lu(qt,F,L)||Lu(at,F,L),k=(F,L,_=0)=>{let[A,M]=W_(F,L),P=b.off(A,M);return P>24-_&&P<64+_||P>0&&P<=24&&M>-2-_&&M<350+_||P>50&&P<92+_&&M>14-_&&M<110+_?!0:N(F,L)||_>0&&[[_,0],[-_,0],[0,_],[0,-_]].some(([C,W])=>N(F+C,L+W))};for(let F=-480;F<480;F+=14.5)for(let L=-300;L<560;L+=14.5){let _=F+o()*12,A=L+o()*12,M=Math.hypot(_-40,A-120);if(M>440||k(_,A,7))continue;let P=k(_,A,30);if(o()>(P?.88:M>330?.34:.5))continue;let C=o()<(P?.4:.58),W=(C?92:70)*(.74+o()*.5),V=C?3+Math.floor(o()*3):Math.floor(o()*3),H=W*Tt[V];xt[V].l.push([Ai(_,A,-W*(C?.1:.24)),H,W,H,o()*6])}for(let F=-330;F<420;F+=9)for(let L=-110;L<470;L+=9){let _=F+o()*9,A=L+o()*9;if(k(_,A,4)||!k(_,A,20)||o()>.62)continue;let M=24+o()*20,P=Math.floor(o()*3),C=M*.86;xt[P].l.push([Ai(_,A,-M*.3),C,M,C,o()*6])}let ot=Ta([[Ai(0,-106,47),Ai(0,66)],[Ai(0,-62,31),Ai(0,105)]],200);for(let F of xt){F.l.sort((_,A)=>_[0].lengthSq()-A[0].lengthSq());let L=ot(F.l);for(let[_,A,M]of[[y,F.m,F.l],[ft,F.top,F.l.map(([P,C,W,V,H])=>[P.clone().setY(P.y+W*F.up),C*.96,1,V*.96,H])]]){let P=h(_,A,M);P&&(P.renderOrder=1,P.frustumCulled=!1,p.push({m:P,hide:_===ft?C=>C&&C.E.y>95?L(C):M.map(()=>!0):L,at:M.map(C=>C[0]),was:M.map((C,W)=>{let V=new We;return P.getMatrixAt(W,V),V})}))}}{let F=r(4096,256,(_,A,M)=>{_.clearRect(0,0,A,M);for(let[C,W,V]of[[120,.96,.34],[180,.78,.1]]){for(let H=0;H<C;H++){let st=o()<.5?3+Math.floor(o()*3):Math.floor(o()*3),X=st>2?.24:.37,tt=M*W*(st>2?.82:.64)*(.82+o()*.38),Y=o()*A;_.drawImage(xt[st].m.map.image,Y-tt*X,M-tt,tt*X*2,tt)}_.globalCompositeOperation="source-atop",_.fillStyle=`rgba(150,166,156,${V})`,_.fillRect(0,0,A,M),_.globalCompositeOperation="source-over"}for(let C=0;C<A;C+=3){let W=M*(.56+.07*Math.sin(C*.031)+.05*Math.sin(C*.0113+2)+o()*.05);_.fillStyle=["#1f3020","#26391f","#2c4224"][Math.floor(o()*3)],_.fillRect(C,W,4,M-W)}let P=_.createLinearGradient(0,M*.5,0,M);P.addColorStop(0,"rgba(18,28,18,0)"),P.addColorStop(1,"rgba(18,28,18,.55)"),_.globalCompositeOperation="source-atop",_.fillStyle=P,_.fillRect(0,M*.5,A,M*.5),_.globalCompositeOperation="source-over"});F.wrapS=Rn,F.repeat.x=2;let L=new Oe(new ze(448,448,92,72,1,!0),new Je({map:F,side:Tn,transparent:!0,alphaTest:.3}));L.position.copy(Ai(40,100,44)),i.add(L)}{let F=["#22331b","#314624","#425b2f","#587639","#6f8d49"],L=r(256,128,(A,M,P)=>{A.clearRect(0,0,M,P);for(let C=0;C<2600;C++){let W=o()*2-1,V=M/2+W*M*.48,H=P*(.06+.8*Math.abs(W)**2.6+.1*Math.sin(W*9+1)*(1-W*W)+o()*.1),st=wa(H,P,o()),X=.86-(st-H)/(P-H)*.8+(o()-.5)*.45;A.fillStyle=F[Math.max(0,Math.min(4,Math.floor(X*5)))],A.fillRect(V,st,1.6+o()*3.4,1.4+o()*2.6)}}),_=[];for(let A=-260;A<330;A+=8)for(let M=-90;M<420;M+=8){let P=A+o()*8,C=M+o()*8;if(k(P,C,1)||!k(P,C,13)||o()>.5)continue;let W=2+o()*3.4,V=W*(1.7+o()*.9);_.push([Ai(P,C,-.4),V,W,V,o()*6])}h(y,Pt(L,"#dbe2c8"),_)}}var Ei=20,Ri=11,fr=Ei+1,Ys=fr*(Ri+1),Mi=1/90,Y_=i=>{let t=19+5.5*Math.sin(i*.37+1)+3.5*Math.sin(i*.83+2.4)+2*Math.sin(i*1.9),e=.16+.2*Math.sin(i*.29)+.1*Math.sin(i*.71+1);return[t*Math.cos(e),t*Math.sin(e)]};function Z_(i,t,e=1){let n=new Float32Array(Ys*3),s=new Float32Array(Ys*3),r=new Float32Array(Ys*3),o=new Float32Array(Ys*3).fill(1),a=[],l=[],c=[],h=[],f=i/Ei,u=t/Ri,d=(mt,Tt)=>Tt*fr+mt,m=(mt,Tt,xt,qt)=>{a.push(mt),l.push(Tt),c.push(xt),h.push(qt)};for(let mt=0;mt<=Ri;mt++)for(let Tt=0;Tt<=Ei;Tt++){let xt=d(Tt,mt);if(n.set([Tt*f*.96,-mt*u,Math.sin(Tt*.5+mt*.15)*.12*t*Tt/Ei],xt*3),Tt<Ei&&m(xt,xt+1,f,1),mt<Ri&&m(xt,xt+fr,u,1),Tt<Ei&&mt<Ri){let qt=Math.hypot(f,u);m(xt,xt+fr+1,qt,.35),m(xt+1,xt+fr,qt,.35)}Tt<Ei-1&&m(xt,xt+2,f*2,.06),mt<Ri-1&&m(xt,xt+2*fr,u*2,Tt?.06:.3)}s.set(n);let v=a.length,g=[d(0,0),d(0,Ri)],p=g.map(mt=>[n[mt*3],n[mt*3+1],n[mt*3+2]]),y=t/10,R=mt=>mt===g[0]||mt===g[1],b=a.map((mt,Tt)=>R(mt)?0:R(l[Tt])?1:.5),O=l.map((mt,Tt)=>R(mt)?0:R(a[Tt])?1:.5),I=e*7.3,x=0,E=0;function Q(){for(let mt=0;mt<=Ri;mt++)for(let Tt=0;Tt<=Ei;Tt++){let xt=d(Math.max(0,Tt-1),mt)*3,qt=d(Math.min(Ei,Tt+1),mt)*3,at=d(Tt,Math.min(Ri,mt+1))*3,N=d(Tt,Math.max(0,mt-1))*3,k=n[qt]-n[xt],ot=n[qt+1]-n[xt+1],F=n[qt+2]-n[xt+2],L=n[N]-n[at],_=n[N+1]-n[at+1],A=n[N+2]-n[at+2],M=ot*A-F*_,P=F*L-k*A,C=k*_-ot*L,W=Math.hypot(M,P,C)||1,V=d(Tt,mt)*3;r[V]=M/W,r[V+1]=P/W,r[V+2]=C/W}}let B=()=>{for(let mt=0;mt<Ys*3;mt+=3)o[mt]=o[mt+1]=o[mt+2]=Math.max(.42,Math.min(1.12,.42+.78*(-.62*r[mt]+.3*r[mt+1]+.74*r[mt+2])))};function dt(){I+=Mi;let[mt,Tt]=Y_(I),xt=-Tt,qt=Math.hypot(mt,xt),at=(x+=qt*Mi)*.2/y;Q();for(let N=0;N<Ys;N++){let k=N*3,ot=n[k],F=n[k+1],L=n[k+2],_=ot/y,A=qt*(.34+.5*Math.min(1,_/11)),M=A*(Math.sin(_*.72-at+F/y*.22)+.55*Math.sin(_*1.2-at*1.63+F/y*.5+e)),P=qt*.16*Math.sin(_*.4-at*.8+2+e),C=mt-(ot-s[k])/Mi,W=P-(F-s[k+1])/Mi,V=xt+M-(L-s[k+2])/Mi,H=Math.min(60,Math.hypot(C,W,V)),st=C*r[k]+W*r[k+1]+V*r[k+2],X=.62*H*st,tt=.05*H,Y=X*r[k]+tt*C,wt=X*r[k+1]+tt*W-13,Mt=X*r[k+2]+tt*V,Ht=ot+(ot-s[k])*.996+Y*Mi*Mi,kt=F+(F-s[k+1])*.996+wt*Mi*Mi,te=L+(L-s[k+2])*.996+Mt*Mi*Mi;s[k]=ot,s[k+1]=F,s[k+2]=L,n[k]=Ht,n[k+1]=kt,n[k+2]=te}g.forEach((N,k)=>{n.set(p[k],N*3),s.set(p[k],N*3)});for(let N=0;N<5;N++)for(let k=0;k<v;k++){let ot=a[k]*3,F=l[k]*3,L=n[F]-n[ot],_=n[F+1]-n[ot+1],A=n[F+2]-n[ot+2],M=Math.sqrt(L*L+_*_+A*A)||1e-6,P=(M-c[k])/M*h[k],C=P*b[k],W=P*O[k];n[ot]+=L*C,n[ot+1]+=_*C,n[ot+2]+=A*C,n[F]-=L*W,n[F+1]-=_*W,n[F+2]-=A*W}for(let N=0;N<Ys;N++)n[N*3]<-.02&&(n[N*3]=-.02)}let yt=mt=>{for(E=Math.min(.12,E+(mt>0?mt:0));E>=Mi;)dt(),E-=Mi;Q(),B()};for(let mt=0;mt<160;mt++)dt();Q(),B();let ft=new Float32Array(Ys*2),Pt=[];for(let mt=0;mt<=Ri;mt++)for(let Tt=0;Tt<=Ei;Tt++)if(ft.set([Tt/Ei,1-mt/Ri],d(Tt,mt)*2),Tt<Ei&&mt<Ri){let xt=d(Tt,mt),qt=xt+fr;Pt.push(xt,qt,xt+1,xt+1,qt,qt+1)}return{p:n,nm:r,lit:o,uv:ft,ix:Pt,run:yt,held:g,threads:()=>{let mt=0;for(let Tt=0;Tt<v;Tt++)if(h[Tt]===1){let xt=a[Tt]*3,qt=l[Tt]*3;mt=Math.max(mt,Math.abs(Math.hypot(n[qt]-n[xt],n[qt+1]-n[xt+1],n[qt+2]-n[xt+2])/c[Tt]-1))}return mt}}}var J_=(i,t,e)=>{let s=t-7,r=e/13;for(let l=0;l<13;l++)i.fillStyle=l%2?"#f4f3ef":"#b3202f",i.fillRect(7,Math.floor(l*r),s,Math.ceil(r)+1);i.fillStyle="#1d2b5c";let o=s*.4,a=r*7;i.fillRect(7,0,o,a),i.fillStyle="#fff";for(let l=0;l<9;l++)for(let c=l%2;c<11;c+=2){let h=7+(c+1)*o/12,f=(l+1)*a/10,u=e*.031;i.beginPath();for(let d=0;d<10;d++){let m=-Math.PI/2+d*Math.PI/5,v=d%2?u*.4:u;i[d?"lineTo":"moveTo"](h+Math.cos(m)*v,f+Math.sin(m)*v)}i.fill()}i.fillStyle="#e9e6dc",i.fillRect(0,0,7,e)};function Fu({V:i,add:t,paper:e},n,s,r,o,a,l,c=.16){let h=Z_(o,a,1+Math.abs(n+s)%5),f=new hn,u=e(512,270,J_),d=new wn(h.p,3),m=new wn(h.nm,3),v=new wn(h.lit,3),g=l+a*.035;f.setAttribute("position",d.setUsage(_a)),f.setAttribute("normal",m.setUsage(_a)),f.setAttribute("color",v.setUsage(_a)),f.setAttribute("uv",new wn(h.uv,2)),f.setIndex(h.ix);let p=t(f,new $e({map:u,vertexColors:!0,side:Le,roughness:.8,emissive:"#fff",emissiveMap:u,emissiveIntensity:c}),!1,!1);p.position.copy(i(n+g,s,r)),p.frustumCulled=!1,p.name="flag";let y=new $e({color:"#c9ced6",metalness:.5,roughness:.4});for(let R of[0,a])t(new ze(a*.012,a*.012,g,6).rotateZ(Math.PI/2),y,!1,!1).position.copy(i(n+g/2,s,r-R));return R=>{h.run(R),d.needsUpdate=m.needsUpdate=v.needsUpdate=!0}}var Ye=Math.PI/180,Re=(i,t,e=0)=>new nt(i,e,-t),nn=(i,t)=>[Math.sin(t*Ye)*i,Math.cos(t*Ye)*i],bp=i=>()=>(i=i*16807%2147483647)/2147483647,yn=(i,t,e)=>i+(t-i)*e,Ci=i=>i*i*(3-2*i),dn=(i,t,e)=>Math.max(t,Math.min(e,i));function Zn(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Zr(n);return s.colorSpace=Yn,s.anisotropy=8,s}function $_({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,W:l,spec:c,fence:h,within:f,bricks:u,steel:d,glow:m,clock:v,mix:g,blown:p}){let y=N=>{let k=0;for(;k<l.length-2&&N>l[k+1].d;)k++;return k},R=N=>!c.seats[y(N)],b=N=>h(N)+(R(N)?12:f(N,c.berm)?50:56),O=new We,I=new Gn,x=new nt(0,1,0),E=(N,k,ot)=>{let F=new jn(N,k,ot.length);return ot.forEach(([L,_,A,M,P=0],C)=>F.setMatrixAt(C,O.compose(L,I.setFromAxisAngle(x,P),new nt(_,A,M)))),F.castShadow=!1,i.add(F),F},Q=(N,k,ot,F)=>{let L=Math.max(1,Math.round((k-N)*Ye*240/ot));for(let _=0;_<=L;_++)F(g(N,k,_/L),_)},B=(N,k,ot)=>n(new ir(new Ss(N),Math.max(12,N.length*3),k,6),ot,!1,!1),dt=(N,k=.22)=>s(N,{emissive:N,emissiveIntensity:k}),yt=(N,k,ot,F,L,_=30)=>{let A=Math.max(3,Math.round(ot/9)),M=Math.max(2,Math.round(F/11)),P=(Y,wt,Mt,Ht)=>{for(let kt=0;kt<A;kt++)for(let te=0;te<M;te++){let lt=(kt+.3)*wt/A,j=(te+.28)*Mt/M,U=wt/A*.4,Dt=Mt/M*.5;Ht(lt,j,U,Dt,(kt*7+te*13+Math.round(ot))%5<3)}},C=o(512,256,(Y,wt,Mt)=>{u(Y,wt,Mt,L,7),P(Y,wt,Mt,(Ht,kt,te,lt,j)=>{Y.fillStyle="#d8cdb8",Y.fillRect(Ht-3,kt-3,te+6,lt+6),Y.fillStyle=j?"#ffd99a":"#1c2430",Y.fillRect(Ht,kt,te,lt)}),Y.fillStyle="rgba(0,0,0,.35)",Y.fillRect(0,0,wt,6)}),W=o(512,256,(Y,wt,Mt)=>{Y.fillStyle="#150c08",Y.fillRect(0,0,wt,Mt),P(Y,wt,Mt,(Ht,kt,te,lt,j)=>{j&&(Y.fillStyle="#ffcf86",Y.fillRect(Ht,kt,te,lt))})}),V=new $e({map:C,roughness:.9,emissive:"#fff",emissiveMap:W,emissiveIntensity:.75}),H=s("#2b2320"),st=new Oe(new fn(ot,F,_),[V,V,H,H,V,V]),[X,tt]=e(k+_/2,N);return st.position.copy(t(X,tt,F/2-.5)),st.rotation.y=-N*Ye,i.add(st),st},ft=(N,k,ot,F,L=-.2)=>{let _=[];for(let M=N;M<k;M+=3){let P=Math.min(k,M+3),C=(W,V)=>t(...e(W===null?h(Math.max(-45,Math.min(45,V)))+12:W,V),L);_.push([C(ot,M),C(ot,P),C(F,P),C(F,M)])}let A=o(256,256,(M,P)=>{M.fillStyle="#16344f",M.fillRect(0,0,P,P);for(let C=0;C<420;C++)M.fillStyle=["rgba(255,190,130,.35)","rgba(150,190,235,.3)","rgba(5,12,28,.35)"][C%3],M.fillRect(a()*P,a()*P,8+a()*34,1.5)});A.wrapS=A.wrapT=Rn,n(r(_,M=>[M,0,M+1,6]),new $e({map:A,emissive:"#fff",emissiveMap:A,emissiveIntensity:.45,roughness:.25,metalness:.2,side:Le}),!1,!1)},Pt=(N,k,ot,F,L,_,A)=>{let M=new hn,P=[],C=[],W=360,V=new He(ot),H=new He("#c9d3ea"),st=null;for(let tt=0;tt<=W;tt++){let Y=g(F,L,tt/W),wt=tt/W*15,Mt=k*(.45+.3*Math.sin(wt*1.7+1)*Math.sin(wt*.9)+_*(.24*Math.abs(Math.sin(wt*4.3))+.13*Math.abs(Math.sin(wt*9.1+2))+.1*a())),Ht=[Y,Math.max(4,Mt)];if(st){let kt=t(...e(N,st[0]),-5),te=t(...e(N,Y),-5),lt=t(...e(N,st[0]),st[1]),j=t(...e(N,Y),Ht[1]),U=k*.52,Dt=A?[Math.max(-4,Math.min(st[1],U+a()*k*.1)),Math.max(-4,Math.min(Ht[1],U+a()*k*.1))]:[st[1],Ht[1]],Rt=t(...e(N,st[0]),Dt[0]),Bt=t(...e(N,Y),Dt[1]);for(let[_t,Ct]of[[[kt,te,Bt,kt,Bt,Rt],V],[[Rt,Bt,j,Rt,j,lt],H]])for(let Xt of _t)P.push(Xt.x,Xt.y,Xt.z),C.push(Ct.r,Ct.g,Ct.b)}st=Ht}M.setAttribute("position",new Ve(P,3)),M.setAttribute("color",new Ve(C,3));let X=new Oe(M,new Je({vertexColors:!0,side:Le,fog:!1}));X.renderOrder=-1,i.add(X)},mt=(N,k,ot)=>{let F=[],L=[];if(Q(N,k,ot==="palm"?11:ot==="pine"?7:11,(A,M)=>{let P=b(A)+3+a()*9,C=A+(a()-.5)*1.2,[W,V]=e(P,C),H=(R(A),0),st=!R(A),X=ot==="palm"?(st?52:30)+a()*9:ot==="pine"?(st?46:26)+a()*10:(st?42:20)+a()*5;if(ot==="pine"){F.push([t(W,V,X*.1),.8,X*.2,.8]);for(let[tt,Y,wt]of[[.32,.24,.44],[.55,.19,.38],[.8,.125,.36]])L.push([t(W,V,X*tt),X*Y,X*wt,X*Y,a()*6])}else if(ot==="palm"){F.push([t(W,V,X/2),.7,X,.7]);for(let tt=0;tt<9;tt++)L.push([t(W,V,X),1,1,1,tt*.7+a()*.3])}else{F.push([t(W,V,X*.3),.9,X*.6,.9]);for(let tt=0;tt<9;tt++)L.push([t(W+(a()-.5)*13,V+(a()-.5)*9,X*(.62+a()*.36)),4.6+a()*3,3.6+a()*2.4,4.6+a()*3,0])}}),E(new ze(.8,1,1,6),s(ot==="palm"?"#7a6248":"#4b3626"),F),ot==="pine")E(new er(1,1,8),dt("#1f4a2a",.28),L);else if(ot==="palm"){let A=[];for(let M=0;M<5;M++){let P=M/5,C=(M+1)/5,W=(V,H)=>new nt(V*9.5,1.6*Math.sin(V*2.6)-V*V*5,H*1.25*Math.sin(Math.PI*Math.min(.97,V+.08)));A.push([W(P,-1),W(C,-1),W(C,1),W(P,1)])}E(r(A),s("#3d7a35",{side:Le,emissive:"#3d7a35",emissiveIntensity:.3}),L)}else E(new Fs(1,1),dt("#e9a3bd",.3),L)},Tt=(N,k)=>{let ot=dt(k,.35),F=420,L=(V,H)=>{let[st,X]=e(F,N),tt=N*Ye;return t(st+V*Math.cos(tt),X-V*Math.sin(tt),H)},_=150;for(let V of[-60,60])n(new fn(7,92,7),ot,!1,!1).position.copy(L(V,46));let A=V=>{let H=Math.abs(V);return H<=60?30+60*(H/60)**2:90-62*((H-60)/90)},M=[];for(let V=-_;V<=_;V+=10)M.push(L(V,A(V)));B(M,1.5,ot);let P=n(new fn(_*2,4,9),ot,!1,!1);P.position.copy(L(0,26)),P.rotation.y=-N*Ye;let C=[],W=[];for(let V=-_+8;V<_;V+=8){let H=A(V)-26;H>2&&C.push([L(V,26+H/2),.5,H,.5]),W.push([L(V,A(V)+1),1,1,1])}E(new fn(1,1,1),ot,C),E(new bn(1,6,5),new Je({color:"#ffe2a8",fog:!1}),W)},xt=[],qt={hills:N=>Pt(1250,N*1.5,"#33304a",-178,178,.25),mountains:(N,k="#3a3f63",ot=1)=>{Pt(1500,N*1.7,k,-178,178,1,ot),Pt(1300,N*.62,"#2b2d49",-178,178,.5)},brick:(N,k,ot,F,L)=>yt(N,Math.max(k,h(Math.max(-45,Math.min(45,N)))+(R(N)?14:58)),ot,F,L),flats:(N,k)=>{let ot=["#8a4d3a","#a3785a","#74402f","#96604a","#b08a68"],F=0;Q(N,k,40,L=>{let _=48+a()*10,A=h(L)+62;yt(L,A,36,_,ot[F++%5],26);let M=[];for(let P=0;P<4;P++){let C=(W,V,H)=>{let[st,X]=e(A+6+V*4,L),tt=L*Ye;return t(st+W*Math.cos(tt),X-W*Math.sin(tt),_-.5+H)};M.push([C(-14,P,P*2.2),C(14,P,P*2.2),C(14,P+1,P*2.2),C(-14,P+1,P*2.2)],[C(-14,P+1,P*2.2),C(14,P+1,P*2.2),C(14,P+1,P*2.2+2.2),C(-14,P+1,P*2.2+2.2)])}n(r(M),s(c.colors.seat,{side:Le}),!1,!1)})},palms:(N,k)=>mt(N,k,"palm"),pines:(N,k)=>mt(N,k,"pine"),blossoms:(N,k)=>mt(N,k,"blossom"),rocks:N=>{let k=[];for(let F=0;F<46;F++){let L=a(),_=N+(a()-.5)*13,A=b(_)-(R(_)?6:0)+a()*16,M=(R(_)?3:34)+(1-Math.abs(_-N)/6.5)*17*L,P=4+a()*5;k.push([t(...e(A,_),M),P,P*.8,P,a()*6])}E(new gi(1,0),s("#7d6a58",{flatShading:!0}),k),n(new er(23,R(N)?20:48,9),s("#5f5245",{flatShading:!0}),!1).position.copy(t(...e(b(N)+15,N),R(N)?9:24)),qt.jet(N,3,R(N)?24:58,0,b(N)-(R(N)?4:2))},jet:(N,k,ot,F,L)=>{for(let _=0;_<k;_++){let A=N+(k>1?(_/(k-1)-.5)*(F||3.4):0);xt.push([t(...e(L??b(A)+4,A),0),ot])}},fountain:(N,k)=>{let ot=[];for(let _=N;_<k;_+=2){let A=Math.min(k,_+2),M=3;ot.push([t(...e(h(_)+3,_),M),t(...e(h(A)+3,A),M),t(...e(h(A)+34,A),M+2),t(...e(h(_)+34,_),M+2)])}n(r(ot),new $e({color:"#2f7fae",emissive:"#2f8fc4",emissiveIntensity:.55,side:Le,roughness:.2}),!1,!1);let F=(k-N)*Ye*200,L=Math.max(3,Math.round(F/9));for(let _=0;_<L;_++){let A=g(N+1,k-1,_/(L-1));xt.push([t(...e(h(A)+14,A),3),17+9*Math.sin(_*1.4)**2])}},water:(N,k)=>ft(N,k,null,900),pool:N=>{let k=h(N),ot=at(N)+.3,F=(A,M,P=ot)=>t(...e(k+M,N+A),P),L=[[F(-4.4,1.5),F(4.4,1.5),F(4.4,30),F(-4.4,30)]];n(r(L),s("#c9b79a",{side:Le}),!1),n(r([[F(-3,5,ot+.3),F(3,5,ot+.3),F(3,17,ot+.3),F(-3,17,ot+.3)]]),new Je({color:"#39c3ee",side:Le}),!1,!1),n(r([[F(-4.4,30,0),F(4.4,30,0),F(4.4,30,16),F(-4.4,30,16)]]),s("#8d6a4c",{side:Le}),!1);let _=[];for(let A=0;A<7;A++)_.push([F(-4+A*1.3,22,ot+4),2.6,1.3,2.6]);E(new er(1,1,10),dt("#e8ddc4",.3),_)},stacks:N=>{for(let L of[-3,3]){let _=b(N)+16,[A,M]=e(_,N+L);n(new ze(3,3.4,62,16),s("#2a2d33",{metalness:.4,roughness:.5}),!0).position.copy(t(A,M,31));for(let C of[50,62])n(new ze(4,3.1,4,16),dt("#c8423a",.3),!1).position.copy(t(A,M,C))}let[k,ot]=e(b(N)+16,N),F=n(new fn(44,13,12),dt("#d9d3c4",.25),!0);F.position.copy(t(k,ot,7.5)),F.rotation.y=-N*Ye},truss:()=>{let N=s("#aab4c2",{metalness:.4,roughness:.5,emissive:"#5a6880",emissiveIntensity:.35}),k=(_,A,M)=>{let P=[];for(let C=0;C<=24;C++){let W=C/24*2-1;P.push(t(W*250,_-60*W*W,46+A*(1-W*W)))}return B(P,M,N),P},ot=[];for(let _=0;_<4;_++)ot.push([k(272+_*22,34+_*9,1.3),k(272+_*22,26+_*9,.8)]);let F=[];for(let[_,A]of ot)for(let M=1;M<24;M++){let P=_[M],C=A[M+(M%2?0:-1)],W=P.distanceTo(C),V=new Oe(new ze(.5,.5,W,5),N);V.position.copy(P).add(C).multiplyScalar(.5),V.quaternion.setFromUnitVectors(x,P.clone().sub(C).normalize()),i.add(V)}let L=[];for(let _=0;_<3;_++)for(let A=0;A<24;A++)L.push([ot[_][0][A],ot[_][0][A+1],ot[_+1][0][A+1],ot[_+1][0][A]]);n(r(L),s("#3a4658",{side:Le,roughness:.7,emissive:"#1b2432",emissiveIntensity:.6}),!1,!1);for(let _ of[-1,1])n(new fn(16,58,60),s("#4b5566"),!1,!1).position.copy(t(_*252,240,28))},fan:()=>{let N=s("#8d99aa",{metalness:.3,emissive:"#46546a",emissiveIntensity:.4}),k=330,ot=170,F=[];for(let _=0;_<=30;_++){let A=Math.PI*_/30;F.push(t(Math.cos(A)*ot*1.25,k,34+Math.sin(A)*ot*.72))}B(F,3,N);let L=[];for(let _=0;_<30;_++)L.push([t(0,k+1,34),F[_],F[_+1],t(0,k+1,34)]);n(r(L),new Je({color:"#2b3f5c",side:Le,transparent:!0,opacity:.8,fog:!1}),!1,!1);for(let _=0;_<=30;_+=2.5){let A=F[Math.round(_)];B([t(0,k-1,34),t(0,k-1,34).lerp(A,.5),A],1.1,N)}for(let _ of[.4,.7])B(F.map(A=>t(0,k-1,34).lerp(A,_)),.8,N)},dome:()=>{let N=new Oe(new bn(330,36,14,0,6.284,0,1.5),new Je({color:"#8e97a6",side:Tn,fog:!1}));N.scale.y=.58,N.position.copy(t(0,100,0)),i.add(N);let k=new Oe(new bn(327,36,14,0,6.284,0,1.5),new Je({color:"#5c6675",wireframe:!0,fog:!1}));k.scale.y=.58,k.position.copy(N.position),i.add(k);let ot=new Oe(new ze(322,322,72,48,1,!0),new Je({color:"#39424f",side:Tn,fog:!1}));ot.position.copy(t(0,100,20)),i.add(ot);for(let[F,L]of[[205,118],[150,138]]){let _=[];for(let A=0;A<=48;A++)_.push(t(Math.cos(A/24*Math.PI)*F,100+Math.sin(A/24*Math.PI)*F,L));B(_,1.4,s("#d6dde6",{emissive:"#d6dde6",emissiveIntensity:.4}))}},frieze:()=>{let N=o(256,128,(F,L,_)=>{F.clearRect(0,0,L,_),F.fillStyle="#f4f6fa",F.fillRect(0,0,L,26),F.beginPath(),F.moveTo(0,26),F.lineTo(0,120),F.quadraticCurveTo(L*.06,60,L*.25,52),F.quadraticCurveTo(L*.45,46,L*.5,70),F.quadraticCurveTo(L*.55,46,L*.75,52),F.quadraticCurveTo(L*.94,60,L,120),F.lineTo(L,26),F.fill(),F.globalCompositeOperation="destination-out";for(let A=0;A<8;A++)F.fillRect(10+A*31,31,17,13);F.globalCompositeOperation="source-over"});N.wrapS=Rn;let k=[],ot=[];for(let F=-45;F<45;F+=3){let L=(A,M)=>t(...e(h(A)+49,A),M),_=(c.hiTop||34)+21;k.push([L(F,_-12),L(F+3,_-12),L(F+3,_),L(F,_)]),ot.push([L(F,_/2),.6,_,.6])}n(r(k,F=>[F*.5,0,F*.5+.5,1]),new $e({map:N,transparent:!0,alphaTest:.4,side:Le,emissive:"#fff",emissiveMap:N,emissiveIntensity:.38}),!1,!1),E(new fn(1,1,1),s("#d9dfe8"),ot)},zigzag:(N,k)=>{let ot=[],F=Math.round((k-N)/2.6),L=[];for(let _=0;_<F;_++){let A=g(N,k,_/F),M=g(N,k,(_+1)/F),P=W=>40+(W%2?6:0),C=(W,V,H)=>t(...e(h(W)+V,W),P(H)+(V-22)*.1);ot.push([C(A,22,_),C(M,22,_+1),C(M,52,_+1),C(A,52,_)]),_%2===0&&L.push([t(...e(h(A)+47,A),21),.7,42,.7])}n(r(ot),s("#e6e9ee",{side:Le,flatShading:!0,emissive:"#7f8da3",emissiveIntensity:.35}),!1,!1),E(new ze(1,1,1,6),s("#c9d0da"),L)},span:Tt,arch:N=>{let[k,ot]=e(640,N),F=[];for(let L=0;L<=40;L++){let _=L/40*2-1,A=150*(1-(Math.cosh(_*2.1)-1)/(Math.cosh(2.1)-1));F.push(t(k+_*78,ot,A))}n(new ir(new Ss(F),90,4.2,3),new $e({color:"#c9d2de",metalness:.7,roughness:.35,emissive:"#8a93a8",emissiveIntensity:.45,fog:!1}),!1,!1)},needle:N=>{let[k,ot]=e(620,N),F=dt("#b9c0ca",.35),L=(_,A,M,P,C=F)=>{n(new ze(_,A,M,18),C,!1,!1).position.copy(t(k,ot,P))};L(2.6,7,116,58),L(11,7,7,117),L(11,11,4,122,new Je({color:"#ff6a5a",fog:!1})),L(6,10,5,127),L(1.8,2.6,24,141),L(.4,1.2,28,166)},pins:N=>{let k=c.board[1],ot=(c.board[2]||47)+12,F=N*Ye,L=["#e8453c","#f5c542","#3b82f6","#34c16b","#f58a2c","#c25be0","#e8453c"];for(let _=0;_<7;_++){let A=(_-3)*8.4,[M,P]=e(k,N),C=t(M+A*Math.cos(F),P-A*Math.sin(F),ot+8);n(new ze(.3,.3,8,6),d,!1,!1).position.copy(C).setY(ot+4);let V=new Us;for(let st=0;st<16;st++){let X=st/16*6.283,tt=st%2?1.5:3.7;V[st?"lineTo":"moveTo"](Math.cos(X)*tt,Math.sin(X)*tt)}let H=n(new na(V),new Je({color:L[_],side:Le,fog:!1}),!1,!1);H.position.copy(C),H.rotation.y=-F}}};Object.assign(qt,{flag:N=>{let[k,ot]=e(h(N)+74,N);n(new ze(.35,.6,68,8),s("#e8ebf0"),!1,!1).position.copy(t(k,ot,34)),p.push(Fu({V:t,add:n,paper:o},k,ot,67,19,10,.4))},pens:(N,k)=>{let ot=(c.seats[y((N+k)/2)]?.[0]||11)-.6,F=(C,W,V)=>t(...e(h(C)+1.2+(ot-1.2)*W,C),V),L=(C,W,V)=>{let H=[];for(let st=N;st<k-.01;st+=1.5){let X=Math.min(k,st+1.5);H.push([F(st,C,V),F(X,C,V),F(X,W,V),F(st,W,V)])}return H};n(r(L(0,1,.1)),s("#7d5236",{side:Le}),!1),n(r(L(.3,.72,.18)),s("#356b26",{side:Le}),!1);let _=(N+k)/2,A=n(r([[F(_,0,0),F(_,1,0),F(_,1,5),F(_,0,2.6)]]),s("#1f5a40",{side:Le}),!1),M=[];for(let C of[-1,1])for(let W=0;W<6;W++)M.push([F(_+C*(3+W*.8),.86,.9),1.1,1.8,1]);E(new ze(.42,.5,1,8),s("#e4e8ee"),M);let P=M.map(([C])=>[C.clone().setY(2.1),1,1,1]);E(new bn(.36,8,6),s("#c98f68"),P);for(let C of[-1,1]){let W=n(new bn(3,16,6,0,7,0,1.2),s("#96633f"),!1);W.scale.set(1,.12,.8),W.position.copy(F(_+C*5.4,.5,0))}},ladder:()=>{let N=l[0],k=l[1],ot=.085,[F,L]=e(N.r,N.d),[_,A]=e(k.r,k.d),M=Math.hypot(_-F,A-L),P=(_-F)/M,C=(A-L)/M,W=C,V=-P,H=W*-F+V*-L>0?1:-1,st=(Mt,Ht)=>t(F+P*(M*ot+Mt)+W*H*.35,L+C*(M*ot+Mt)+V*H*.35,Ht),X=N.h1,tt=[];for(let Mt of[-.7,.7])tt.push([st(Mt,X*.66),.16,X*.68,.16]);E(new fn(1,1,1),s("#dfe8e2"),tt);let Y=Math.atan2(C,P),wt=[];for(let Mt=X*.34;Mt<X;Mt+=.95)wt.push([st(0,Mt),1.4,.11,.11,Y]);E(new fn(1,1,1),s("#dfe8e2"),wt)},backwall:(N,k)=>{let ot=[],F=[],L=[],_=M=>{let P=c.seats[y(M)];return[h(M)+P[1]+.4,P[3]]};for(let M=N;M<k-.01;M+=1.5){let P=Math.min(k,M+1.5),[C,W]=_(M),[V,H]=_(P-.01),st=(X,tt,Y)=>t(...e(tt,X),Y);ot.push([st(M,C,0),st(P,V,0),st(P,V,H+6),st(M,C,W+6)]),F.push([st(M,C-.5,W+6.05),st(P,V-.5,H+6.05),st(P,V+.7,H+6.05),st(M,C+.7,W+6.05)]),L.push([st(M,C-.15,W+3),.35,6,.35,M*Ye])}n(r(ot),s("#35705a",{side:Le,emissive:"#35705a",emissiveIntensity:.12}),!1),n(r(F),s("#5d9a80",{side:Le}),!1),E(new fn(1,1,1),s("#2b5a48"),L);let A=(M,P,C,W,V,H=512)=>{let[st,X]=_(M),tt=o(H,Math.round(H*C/P),V),Y=new Fn,wt=new Oe(new fn(P+.8,C+.8,1),s("#1b3a2e")),Mt=new Oe(new Sn(P,C),new Je({map:tt,fog:!1}));Mt.position.z=.56,Y.add(wt,Mt),Y.position.copy(t(...e(st+3,M),X+6+W+C/2)),Y.lookAt(t(0,0,30)),i.add(Y);for(let Ht of[-P*.36,P*.36]){let[kt,te]=e(st+3.6,M),lt=M*Ye;n(new ze(.4,.5,X+6+W,8),d,!1,!1).position.copy(t(kt+Ht*Math.cos(lt),te-Ht*Math.sin(lt),(X+6+W)/2))}};A(-4.6,22,11,3.5,(M,P,C)=>{M.fillStyle="#071224",M.fillRect(0,0,P,C),M.textBaseline="middle",M.fillStyle="#f5a623",M.font=`400 ${C*.2}px 'Bebas Neue',Impact,sans-serif`,M.textAlign="center",M.fillText("LINE SCORE",P/2,C*.15),M.fillStyle="#fff",["GUEST","HOME"].forEach((W,V)=>{let H=C*(.46+V*.3);M.font=`400 ${C*.22}px 'Bebas Neue',Impact,sans-serif`,M.textAlign="left",M.fillText(W,P*.06,H),M.textAlign="center",["3 7 0","4 8 1"][V].split(" ").forEach((st,X)=>{M.fillStyle=X?"#fff":"#f5a623",M.fillText(st,P*(.62+X*.14),H),M.fillStyle="#fff"})})}),A(20.5,17,7,1.2,(M,P,C)=>{M.fillStyle="#0d1f3c",M.fillRect(0,0,P,C),M.strokeStyle="#f5a623",M.lineWidth=9,M.strokeRect(9,9,P-18,C-18),M.textAlign="center",M.textBaseline="middle",M.font=`400 ${C*.58}px 'Bebas Neue',Impact,sans-serif`,M.fillStyle="#fff",M.fillText("CAGE NIGHT",P/2,C*.54)}),A(29.5,17,7,1.2,(M,P,C)=>{M.fillStyle="#f2efe2",M.fillRect(0,0,P,C),M.fillStyle="#b0273a",M.textAlign="center",M.textBaseline="middle",M.font=`400 ${C*.58}px 'Bebas Neue',Impact,sans-serif`,M.fillText("HIT IT HERE",P/2,C*.54)})},redseat:N=>{let k=c.seats[y(N)];if(!k)return;let ot=.62,F=n(new fn(1.7,1.9,1.5),new Je({color:"#e0202c"}),!1,!1);F.position.copy(t(...e(h(N)+g(k[0],k[1],ot),N),g(k[2],k[3],ot)+1.1)),F.rotation.y=-N*Ye}});let at=N=>{let k=y(N);return Math.max(l[k].h1,l[k+1].h0)};for(let[N,...k]of c.props)qt[N]?.(...k);if(xt.length){let N=new Je({color:"#bfe4ff",transparent:!0,opacity:.42,depthWrite:!1,blending:yi});N.onBeforeCompile=F=>{F.uniforms.clock=v,F.vertexShader=`uniform float clock;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float q=instanceMatrix[3].x;transformed.y*=.9+.1*sin(clock*5.+q);transformed.xz*=.8+.3*sin(clock*9.+q*3.+position.y*9.);`)};let k=new ze(.35,1,1,8,6,!0);k.translate(0,.5,0),E(k,N,xt.map(([F,L])=>[F,1.1,L,1.1]));let ot=xt.map(([F,L])=>{let _=new Ls(new Ms({map:m,color:"#9fd4ff",transparent:!0,opacity:.32,blending:yi,depthWrite:!1}));return _.scale.set(11,L*.9,1),_.position.copy(F),_.position.y+=L*.55,_});i.add(...ot)}}function K_({S:i,V:t,pol:e,add:n,std:s,paper:r,W:o,spec:a,fence:l,veil:c}){let h=[];if(a.props?.some(H=>H[0]==="dome"))return h;let f=bp((a.seed||11)+77),u=a.city??.7,d=(a.props||[]).filter(H=>H[0]==="water"),m=(a.props||[]).filter(H=>H[0]==="brick"||H[0]==="flats"),v=(a.props||[]).filter(H=>H[0]==="span"),g=(a.props||[]).filter(H=>H[0]==="arch"||H[0]==="needle"),p=.32,y=Math.cos(p),R=Math.sin(p),b=132,O=88,I=24,x={clippingPlanes:[c]},E=[[o[0],-45],[o.at(-1),45]].map(([H,st])=>e(H.r*1.12,st)),Q=(H,st,[X,tt])=>{let Y=dn((H*X+st*tt)/(X*X+tt*tt),0,1);return Math.hypot(H-X*Y,st-tt*Y)},B=(H,st,X=0)=>{let tt=Math.hypot(H,st),Y=Math.atan2(H,st)/Ye,wt=Math.abs(Y),Mt=a.boston&&Y>-37&&Y<-9;return tt>1130||!Mt&&E.some(Ht=>Q(H,st,Ht)<150+X)||wt<=50&&tt<l(dn(Y,-45,45))+(Mt?34:80)+X||Mt&&[[-128,158],[-62,232]].some(([Ht,kt])=>Math.hypot(H-Ht,st-kt)<19)||d.some(([,Ht,kt])=>Y>Ht-1&&Y<kt+1&&tt<915)||m.some(([Ht,kt,te])=>Ht==="flats"?Y>kt-4&&Y<te+4&&tt<l(dn(Y,-45,45))+116:wt<=60&&Math.abs(Y-kt)<22&&tt<370)||g.some(Ht=>{let[kt,te]=e(Ht[0]==="arch"?640:620,Ht[1]);return Math.hypot(H-kt,st-te)<(Ht[0]==="arch"?96:34)})?!1:!v.some(Ht=>Math.abs(Y-Ht[1])<24&&Math.abs(tt-420)<34)},dt=new We,yt=new Gn,ft=new nt(0,1,0),Pt=new He,mt=(H,st)=>[H*y-st*R,H*R+st*y],Tt=(H,st,X,tt)=>{if(!X.length)return;let Y=new jn(H,st,X.length);X.forEach(([wt,Mt,Ht,kt,te,lt,j,U],Dt)=>{Y.setMatrixAt(Dt,dt.compose(t(wt,Mt,Ht),yt.setFromAxisAngle(ft,j),new nt(kt,te,lt))),tt&&Y.setColorAt(Dt,Pt.set(U))}),i.add(Y),X.close&&h.push(Y)},xt=[],qt=[],at=[],N=[],k=[],ot=9,F=["#7d4a3b","#8c5a46","#6e4438","#94705a","#7a6a62","#a08a78","#5f4a48"],L=["#4a4f66","#565469","#3d455e","#625a68","#70606a"];for(let H=-ot;H<=ot;H++)for(let st=-13;st<=13;st++){let X=f()<.05+.1*(1-u),tt=4,Y=2,wt=(b-I)/tt,Mt=(O-I)/Y;for(let Ht=0;Ht<tt;Ht++)for(let kt=0;kt<Y;kt++){let[te,lt]=mt(H*b+(Ht+.5)*wt-(b-I)/2,st*O+(kt+.5)*Mt-(O-I)/2),j=Math.hypot(te,lt);if(!B(te,lt)){f();continue}if(X||f()<.1*(1.4-u)){for(let Ct=0;Ct<3;Ct++){let Xt=5+f()*4;N.push([te+(f()-.5)*wt,lt+(f()-.5)*Mt,Xt*.95+2,Xt,Xt*1.05,Xt,f()*6,["#24482b","#2c5530","#1d3d28"][Ct]])}continue}let U=dn((j-420)/560,0,1),Dt=f()<.1+U*(.25+.6*u),Rt=Dt?30+f()**1.8*(26+74*U*(.35+u)):15+f()*13,Bt=wt-1.5-f()*3,_t=Mt-3-f()*5;(Dt?qt:xt).push([te,lt,Rt/2-.5,Bt,Rt,_t,p,(Dt?L:F)[Math.floor(f()*(Dt?5:7))]]),!Dt&&f()<.62&&at.push([te,lt,Rt-.5,Bt+1.4,5+f()*4,_t+1.4,p,["#2b2a33","#33292b","#26303a","#3b2e2c"][Math.floor(f()*4)]])}for(let[Ht,kt]of[[-b/2,-O/2],[0,-O/2],[-b/2,0],[b/4,-O/2],[-b/4,-O/2]]){let[te,lt]=mt(H*b+Ht,st*O+kt);if(B(te,lt,6)&&(k.push(t(te,lt,11)),f()<.75)){let j=4.2+f()*3,[U,Dt]=mt(H*b+Ht+9,st*O+kt+9);N.push([U,Dt,j+2.5,j,j*1.1,j,0,"#28502e"])}}}let _=(H,st,X)=>r(256,256,(tt,Y)=>{tt.fillStyle="#000",tt.fillRect(0,0,Y,Y);for(let wt=0;wt<st;wt++)for(let Mt=0;Mt<H;Mt++)f()<X&&(tt.fillStyle=["#ffd9a0","#ffc680","#ffe9c4","#bcd6ff"][Math.floor(f()**1.5*4)],tt.globalAlpha=.35+f()*.65,tt.fillRect((Mt+.28)*Y/H,(wt+.26)*Y/st,Y/H*.44,Y/st*.5));tt.globalAlpha=1}),A=(H,st,X,tt)=>new $e({roughness:.9,emissive:"#fff",emissiveMap:_(H,st,X),emissiveIntensity:tt,userData:{grid:[H,st]},...x}),M=new $e({color:"#8b8794",roughness:1,...x}),P=new fn(1,1,1),C=H=>[H,H,M,M,H,H],W=([H,st])=>{let X=Math.atan2(H,st)/Ye;return!!a.boston&&X>-40&&X<-6&&Math.hypot(H,st)<l(X)+96},V=(H,st,X)=>{Tt(H,st,X.filter(Y=>!W(Y)),!0);let tt=X.filter(W);tt.close=!0,Tt(H,st,tt,!0)};V(P,C(A(4,3,.5,.8)),xt),V(P,C(A(7,11,.34,.6)),qt);{let H=new hn,st=[-.5,0,.5],X=[.5,0,.5],tt=[.5,0,-.5],Y=[-.5,0,-.5],wt=[-.5,1,0],Mt=[.5,1,0];H.setAttribute("position",new Ve([st,X,Mt,st,Mt,wt,tt,Y,wt,tt,wt,Mt,X,tt,Mt,Y,st,wt].flat(),3)),H.computeVertexNormals(),V(H,new $e({roughness:.95,...x}),at)}V(new Fs(1,1),new $e({roughness:1,emissive:"#16301c",emissiveIntensity:.5,...x}),N),k.length&&i.add(new ns(new hn().setFromPoints(k),new Bi({color:"#ffc67a",size:7,map:Q_(r),transparent:!0,depthWrite:!1,blending:yi,...x})));{let H=r(528,352,(Y,wt,Mt)=>{let Ht=wt/b;Y.fillStyle="#262a36",Y.fillRect(0,0,wt,Mt),Y.fillStyle="#39403c",Y.fillRect(I/2*Ht,I/2*Ht,wt-I*Ht,Mt-I*Ht),Y.strokeStyle="#5a5d68",Y.lineWidth=6,Y.strokeRect(I/2*Ht,I/2*Ht,wt-I*Ht,Mt-I*Ht),Y.fillStyle="rgba(240,205,130,.5)";for(let kt=0;kt<12;kt++)Y.fillRect(kt*wt/12,-1,wt/26,3),Y.fillRect(-1,kt*Mt/12,3,Mt/26);for(let[kt,te]of[[0,0],[wt/2,0],[wt/4,0],[wt*.75,0],[0,Mt/2]])for(let[lt,j]of[[0,0],[wt,0],[0,Mt],[wt,Mt]]){let U=Y.createRadialGradient(kt+lt,te+j,0,kt+lt,te+j,70);U.addColorStop(0,"rgba(255,196,120,.55)"),U.addColorStop(1,"rgba(255,196,120,0)"),Y.fillStyle=U,Y.fillRect(0,0,wt,Mt)}});H.wrapS=H.wrapT=Rn;let st=new Sn(2640,2640),X=st.attributes.uv;for(let Y=0;Y<X.count;Y++)X.setXY(Y,X.getX(Y)*2640/b+.5,X.getY(Y)*2640/O+.5);st.rotateX(-Math.PI/2);let tt=n(st,new $e({map:H,emissive:"#fff",emissiveMap:H,emissiveIntensity:.35,roughness:1}),!1,!1);tt.rotation.y=p,tt.position.y=-.4}{let H=r(4096,256,(X,tt,Y)=>{X.clearRect(0,0,tt,Y);for(let[wt,Mt,Ht]of[["#5d4b6e",1,60],["#433c5c",.72,46],["#2f2f4a",.46,34]])for(let kt=0;kt<tt;){let te=Ht*(.4+f()),lt=Y*Mt*(.22+f()**2.2*.7*(.35+.65*u)+.08);X.fillStyle=wt,X.fillRect(kt,Y-lt,te+1,lt),X.fillStyle="#ffd9a0";for(let j=0;j<te*lt/260;j++)X.globalAlpha=.25+f()*.6,X.fillRect(kt+2+f()*(te-4),Y-lt+4+f()*(lt-6),2,2);X.globalAlpha=1,kt+=te}}),st=new Oe(new ze(1190,1190,150,96,1,!0),new Je({map:H,side:Tn,transparent:!0,alphaTest:.5,fog:!1}));H.wrapS=Rn,H.repeat.x=2,st.position.y=70,i.add(st)}return h}var Q_=i=>i(64,64,(t,e)=>{let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,e,e)});function j_({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,spec:l,fence:c,people:h,blown:f}){let u=new We,d=new Gn,m=new nt(0,1,0),v=[],g=[],p=200,y=new fn(1,1,1),R=(q,Z,ct,ht=0)=>{let[rt,Gt]=e(Z,45*q);return t(rt+q*ct*Math.SQRT1_2,Gt-ct*Math.SQRT1_2,ht)},b=(q,Z,ct)=>{if(!ct.length)return;let ht=new jn(q,Z,ct.length);return ct.forEach(([rt,Gt,ie,At,Se=0],Kt)=>ht.setMatrixAt(Kt,u.compose(rt,d.setFromAxisAngle(m,Se),new nt(Gt,ie,At)))),i.add(ht),ht},O=(q,Z,ct,ht,rt,Gt,ie=!0)=>{let At=n(y,Gt,ie);return At.scale.set(Z,ct,ht),At.position.copy(q),At.rotation.y=rt,At},I=(q,Z,ct)=>Ci(dn((q-Z)/(ct-Z),0,1)),x=(q,Z,ct)=>(q*Z-ct)*Math.SQRT1_2,E=(q,Z,ct)=>(q*Z+ct)*Math.SQRT1_2,Q=o(256,256,(q,Z)=>{q.clearRect(0,0,Z,Z),q.strokeStyle="rgba(196,203,206,.85)",q.lineWidth=5;for(let ct=-8;ct<=8;ct++)q.beginPath(),q.moveTo(ct*32,0),q.lineTo(ct*32+Z,Z),q.stroke(),q.beginPath(),q.moveTo(ct*32+Z,0),q.lineTo(ct*32,Z),q.stroke()});Q.wrapS=Q.wrapT=Rn;let B=new $e({map:Q,transparent:!0,side:Le,depthWrite:!1,roughness:.6,metalness:.2}),dt=s("#aeb6ba",{metalness:.5,roughness:.45}),yt=s("#f2c81e",{roughness:.55,emissive:"#7a5c00",emissiveIntensity:.35}),ft=(q,Z,ct,ht=.3)=>{let rt=[],Gt=[],ie=[],At=[];q.slice(0,-1).forEach((Kt,jt)=>{let _e=q[jt+1],pe=Kt.distanceTo(_e),ue=Math.max(1,Math.round(pe/9)),zt=-Math.atan2(_e.z-Kt.z,_e.x-Kt.x);rt.push([Kt,_e,_e.clone().setY(_e.y+Z),Kt.clone().setY(Kt.y+Z)]),Gt.push(pe);for(let de=0;de<=ue;de++)ie.push([Kt.clone().lerp(_e,de/ue).add(new nt(0,Z/2,0)),.17,Z,.17]);let be=Kt.clone().lerp(_e,.5);be.y+=Z,At.push(new We().compose(be,new Gn().setFromEuler(new Fi(0,zt,Math.atan2(_e.y-Kt.y,Math.hypot(_e.x-Kt.x,_e.z-Kt.z)),"YXZ")),new nt(pe+.1,ht,ht)))});let Se=new jn(y,ct,At.length);At.forEach((Kt,jt)=>Se.setMatrixAt(jt,Kt)),i.add(Se),n(r(rt,Kt=>[0,0,Gt[Kt]/3,Z/3]),B,!1,!1),b(new ze(1,1,1,6),dt,ie)},Pt=new We().makeScale(0,0,0),mt=q=>{v.forEach(ct=>{ct.visible=!!q});let Z=q&&q.A.clone().sub(q.E).setY(0).normalize();for(let ct of g){let ht=ct.hide?.(q);ct.at.forEach((rt,Gt)=>ct.m.setMatrixAt(Gt,(ht?ht[Gt]:Z&&rt.clone().sub(q.E).dot(Z)<215)?Pt:ct.was[Gt])),ct.m.instanceMatrix.needsUpdate=!0}};mt.all=q=>{v.forEach(ct=>{ct.visible=!0});let Z=q.map(ct=>ct.A.clone().sub(ct.E).setY(0).normalize());for(let ct of g){let ht=q.map(rt=>ct.hide?.(rt));ct.at.forEach((rt,Gt)=>ct.m.setMatrixAt(Gt,q.some((ie,At)=>ht[At]?ht[At][Gt]:rt.clone().sub(ie.E).dot(Z[At])<150)?Pt:ct.was[Gt])),ct.m.instanceMatrix.needsUpdate=!0}};let Tt=q=>o(256,512,(Z,ct,ht)=>{if(Z.clearRect(0,0,ct,ht),q==="pine"){Z.fillStyle="#4b3a2c",Z.fillRect(ct/2-4,ht*.1,8,ht*.9);for(let At=ht*.04,Se=0;At<ht*.86;At+=ht*.033,Se++){let Kt=(8+At/ht*118)*(.72+a()*.42);for(let jt of[-1,1])for(let _e=0;_e<26;_e++){let pe=a(),ue=ct/2+jt*pe*Kt,zt=At+pe*12+(a()-.5)*17;Z.fillStyle=["#23401f","#2f5228","#1a3219","#3c6330","#294a26"][Math.floor(a()*5)],Z.globalAlpha=.9,Z.beginPath(),Z.ellipse(ue,zt,5+a()*9,2+a()*3,jt*.35,0,7),Z.fill()}}Z.globalAlpha=1;return}let rt=q==="birch",Gt=rt?["#d9d6cc","#c4bfb3"]:[["#75695e","#8b7e72"],["#64594f","#7d7166"],["#857a6e","#988c7f"]][Math.floor(a()*3)],ie=(At,Se,Kt,jt,_e,pe)=>{let ue=At+Math.sin(Kt)*jt,zt=Se-Math.cos(Kt)*jt;if(Z.strokeStyle=Gt[pe>3?0:1],Z.lineWidth=Math.max(1.1,_e),Z.lineCap="round",Z.beginPath(),Z.moveTo(At,Se),Z.quadraticCurveTo((At+ue)/2+(a()-.5)*jt*.16,(Se+zt)/2,ue,zt),Z.stroke(),!pe){if(q==="oak")for(let de=0;de<2;de++)a()<.5&&(Z.fillStyle=["#8a5a33","#a06a3a","#6f4628"][Math.floor(a()*3)],Z.fillRect(ue+a()*6-3,zt+a()*6-3,4,3));return}let be=pe>4?2:2+(a()<.55?1:0);for(let de=0;de<be;de++)ie(ue,zt,Kt*.82+(de-(be-1)/2)*(.52+a()*.28)+(a()-.5)*.16,jt*(.68+a()*.16),_e*.64,pe-1);pe>2&&ie(yn(At,ue,.6),yn(Se,zt,.6),Kt+(a()<.5?-1:1)*(.6+a()*.35),jt*.6,_e*.45,pe-2)};ie(ct/2,ht,(a()-.5)*.1,ht*(rt?.3:.27),rt?9:15,6)}),xt=(()=>{let q=new Sn(1,1),Z=q.clone().rotateY(Math.PI/2),ct=Yc([q,Z]);return ct.translate(0,.5,0),ct})(),qt=(q,Z,ct,ht=0)=>{n(new ze(.16,.3,ct,8),s("#eef1f3",{metalness:.3,roughness:.4}),!0).position.copy(t(q,Z,ht+ct/2)),n(new bn(.42,10,8),s("#e3b93c",{metalness:.5}),!1).position.copy(t(q,Z,ht+ct+.2)),f.push(Fu({V:t,add:n,paper:o},q,Z,ht+ct-.7,9.5,5.2,.18))};if(l.own===2)return ty({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:b,put:O,run:ft,link:B,pipe:dt,yellow:yt,box:y,offOf:x,alongOf:E,later:v,woods:g,paintTree:Tt,cross:xt,flagpole:qt}),mt;if(l.own===4)return dp({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,people:h,by:R,many:b,put:O,run:ft,link:B,pipe:dt,box:y,offOf:x,alongOf:E,later:v,woods:g,cross:xt,flagpole:qt}),mt;if(l.own===5)return _p({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:b,put:O,run:ft,link:B,pipe:dt,yellow:yt,box:y,later:v,woods:g,cross:xt}),mt;if(l.own===6)return Sp({S:i,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:c,people:h,by:R,many:b,put:O,run:ft,link:B,pipe:dt,box:y,later:v,woods:g,cross:xt,flagpole:qt}),mt;let at=l.own===3,N=Math.SQRT1_2,k=(q,Z={})=>s(q,{side:Le,...Z}),ot=11,F=[[70,33,60],[112,53,63],[140,55,76],[190,57,82],[199,82,158],[232,88,162],[250,180,224],[314,180,232],[344,134,286]],L=q=>{let Z=0;for(;Z<F.length-2&&q>F[Z+1][0];)Z++;let[ct,ht,rt]=F[Z],[Gt,ie,At]=F[Z+1],Se=I(q,ct,Gt);return[yn(ht,ie,Se),yn(rt,At,Se)]},_=(q,Z)=>Math.max(ot*I(-Z,...L(q)),8*I(-(q+Z)*N,31,58)*(1-I((Z-q)*N,45,120)))*(1-.72*I(-q,74,126)*I(-Z,-40,20)),A=(q,Z)=>11*I(Math.max(-q-17,Math.hypot(q,Z)-p-7),0,50)*I(Z,118,165)*(1-I(q,50,130)),M=(q,Z,ct=0)=>{let ht=_(q,Z)-A(q,Z)+ct-(at?ot:0),rt=-100-Z,Gt=q+12;return at?t((rt-Gt)*N,(rt+Gt)*N,ht):t((q-Z)*N,(q+Z)*N,ht)},P=(q,Z)=>at?[(Z-q)*N-12,-100-(q+Z)*N]:[(q+Z)*N,(Z-q)*N],C=(q,Z)=>({P:q,turn:Z,by:(ct,ht,rt,Gt=0)=>{let[ie,At]=e(ht,45*ct);return q(ie+ct*rt*N,At-rt*N,Gt)}}),W=C((q,Z,ct=0)=>M((q+Z)*N,(Z-q)*N,ct),at?Math.PI/2:0),V=C((q,Z,ct=0)=>M((Z-q)*N-12,-100-(q+Z)*N,ct),at?0:-Math.PI/2),H=at?Math.PI*.75:Math.PI/4,st=q=>q.box||=[Math.min(...q.map(Z=>Z[0])),Math.max(...q.map(Z=>Z[0])),Math.min(...q.map(Z=>Z[1])),Math.max(...q.map(Z=>Z[1]))],X=(q,Z,ct,ht=0)=>{let rt=st(q);return Z<rt[0]-ht||Z>rt[1]+ht||ct<rt[2]-ht||ct>rt[3]+ht},tt=(q,Z,ct)=>{if(X(q,Z,ct))return!1;let ht=!1;for(let rt=0,Gt=q.length-1;rt<q.length;Gt=rt++){let[ie,At]=q[rt],[Se,Kt]=q[Gt];At>ct!=Kt>ct&&Z<(Se-ie)*(ct-At)/(Kt-At)+ie&&(ht=!ht)}return ht},Y=[[255,-325],[73,-318],[69,-292],[130,-254],[162,-216],[182,-181],[189,-161],[213,-168],[255,-183],[253,-287],[420,-287],[420,-325]],wt=[[205,-62],[197,50],[196,88],[277,84],[305,38],[262,-35],[276,-65],[327,-108],[340,-120],[324,-140],[258,-110],[232,-92],[208,-74]],Mt=(q,Z)=>{let ct=new Ss(q.map(([Gt,ie])=>new nt(Gt,0,ie))).getPoints(28),ht=[],rt=[];return ct.forEach((Gt,ie)=>{let At=ct[Math.max(0,ie-1)],Se=ct[Math.min(ct.length-1,ie+1)],Kt=Math.hypot(Se.x-At.x,Se.z-At.z),jt=-(Se.z-At.z)/Kt*Z/2,_e=(Se.x-At.x)/Kt*Z/2;ht.push([Gt.x+jt,Gt.z+_e]),rt.unshift([Gt.x-jt,Gt.z-_e])}),[...ht,...rt]},Ht=[[[204,-174],[216,-142],[221,-114],[218,-86],[214,-60]],[[318,-122],[346,-136],[370,-168],[384,-212],[392,-262],[408,-306]],[[400,-306],[450,-309],[510,-319],[580,-338]]],kt=Ht.map((q,Z)=>Mt(q,Z>1?26:21)),te=Ht.map((q,Z)=>Mt(q,Z>1?33:28)),lt=[271,-36],j=(q,Z)=>[lt[0]+q*Math.cos(Z*Ye),lt[1]+q*Math.sin(Z*Ye)],U=[[280,-53],[264,-47],[260,-36],[264,-25],[280,-19],...Array.from({length:13},(q,Z)=>j(86,48-Z*8))],Dt=[[196,-27],[230,-27],[230,28],[196,28]],Rt=[[256,-174],[256,-136],[314,-146],[316,-180]],Bt=[[-438,-321],[-438,-69],[-362,-35],[-265,-24],[-235,6],[-197,-13],[-99,-20],[-93,-189],[-80,-194],[-80,-268],[-126,-332],[-144,-355],[-235,-344],[-347,-329]],_t=(q,Z)=>{let[ct,ht]=e(q,Z);return[(ct+ht)*N,(ht-ct)*N]},Ct=(q,Z)=>{let[ct,ht]=e(q,Z);return[(ht-ct)*N-12,-100-(ct+ht)*N]},Xt=(q,Z,ct=-45,ht=45)=>Array.from({length:31},(rt,Gt)=>q(Z,yn(ct,ht,Gt/30))),Jt=(q,Z,ct)=>q>0?[Z,-ct]:[-ct,Z],D=(q,Z,ct)=>q>0?[ct-12,-100-Z].map((ht,rt)=>rt?ht:-ct-12):[Z-12,-100+ct];{let Z=o(2048,2048,(At,Se)=>{let Kt=Se/1040,jt=(de,T)=>{At.beginPath(),de.forEach((ut,et)=>At[et?"lineTo":"moveTo"](...ut)),At.closePath(),At.fillStyle=T,At.fill()},_e=(de,T,ut,et,pt,Et,le,Me=1.6,fe)=>{for(let ye=0;ye<de;ye++){let Pe=yn(et,Et,a()),ke=yn(pt,le,a());fe&&!fe(Pe,ke)||(At.globalAlpha=ut*(.4+a()*.6),At.fillStyle=T[Math.floor(a()*T.length)],At.fillRect(Pe,ke,.5+a()*Me,.5+a()*Me*.7))}At.globalAlpha=1};At.setTransform(Kt,0,0,Kt,460*Kt,520*Kt),At.fillStyle="#6a5037",At.fillRect(-460,-520,1040,1040),_e(34e3,["#8a6a45","#553f2a","#9a774b","#75603f","#8c5f38"],.7,-456,-516,576,516,1.5),jt(Bt,"#526f30"),_e(9e3,["#6f8a40","#4d6a2c","#5f7a35"],.3,-430,-350,-82,0,3,(de,T)=>tt(Bt,de,T));{let[de,T]=[-398,-161],ut="#97846f",et=(Et,le)=>[de+(Et+le)*N,T+(Et-le)*N],pt=(Et,le,Me,fe)=>{At.beginPath(),At.arc(Et,le,Me,0,6.2832),At.fillStyle=fe,At.fill()};At.save(),jt([et(-6,-6),et(240,-6),et(240,240),et(-6,240)],"rgba(0,0,0,0)"),At.clip(),pt(de+60,T,95,ut),At.restore(),jt([et(7,7),et(84,7),et(84,84),et(7,84)],"#526f30"),pt(de,T,14,ut),pt(de+60,T,9,ut),At.strokeStyle="#efece2",At.lineWidth=.6;for(let Et of[et(300,0),et(0,300)])At.beginPath(),At.moveTo(de,T),At.lineTo(...Et),At.stroke()}jt([[-96,-62],[-96,-34],[-14,-27],[30,-29],[70,-29],[110,-18],[196,-9],[196,-84],[150,-76],[60,-62]],"#6d6a3d"),jt([[100,-17],[204,-8],[204,-96],[96,-58]],"#5a7434");for(let de of[-16,-21.5])jt([[92,de],[92,de-1.6],[199,de-5.6],[199,de-3.6]],"rgba(118,104,76,.55)");jt([[116,-33],[116,-39],[166,-38.5],[166,-33.5]],"rgba(150,125,96,.95)");for(let[de,T]of[[118,6.5],[165,6]])At.beginPath(),At.arc(de,-36,T,0,6.2832),At.fillStyle="#96765f",At.fill();_e(700,["#5a7434","#7d7159","#a39478"],.5,110,-43,172,-30,1.2),_e(6e3,["#8a6a45","#7b7a45","#5c4a30","#9a7a50"],.6,-60,-62,190,-20,2),jt([[60,-60],[110,-58],[196,-70],[208,-98],[206,-150],[180,-150],[180,-98],[60,-98]],"#636b38"),_e(900,["#5a7434","#7d7159","#7a5b3c"],.5,100,-96,200,-66,1.4),jt([[-96,-80],[-96,-61],[96,-61],[118,-70],[118,-80],[30,-78]],"#77736b");for(let de of te)jt(de,"#857d6c");for(let[de,T]of[...kt.map(ut=>[ut,"#737477"]),[Y,"#978d7b"],[wt,"#7e7d7b"],[Dt,"#85837e"],[U,"#8f8e8a"],[Rt,"#a08a68"]]){jt(de,T);let ut=de.map(pt=>pt[0]),et=de.map(pt=>pt[1]);_e(2600,["#fff","#2c2c2e","#5c5a55"],.16,Math.min(...ut),Math.min(...et),Math.max(...ut),Math.max(...et),1,(pt,Et)=>tt(de,pt,Et))}{let de=(T,ut,et)=>{At.beginPath(),At.arc(...T,ut,0,6.2832),At.fillStyle=et,At.fill()};At.save(),jt([j(-4,0),j(86,-45),j(110,0),j(86,45)],"rgba(0,0,0,0)"),At.clip(),de(j(30,0),40,"#9b8f7d"),At.restore(),de(j(0,0),7,"#9b8f7d"),de(j(32,0),3,"#b3a893"),At.strokeStyle="#f2efe6",At.lineWidth=.7;for(let T of[-45,45])At.beginPath(),At.moveTo(...j(1,T)),At.lineTo(...j(85,T)),At.stroke()}{let de=5,T=()=>(de=de*16807%2147483647)/2147483647;for(let ut=0;ut<14e3;ut++){let et=69+T()*351,pt=-325+T()*164;tt(Y,et,pt)&&(At.globalAlpha=.2+T()*.3,At.fillStyle=["#c9c1b2","#6c6354","#857a68","#b3a998"][ut%4],At.fillRect(et,pt,.5+T()*1.2,.5+T()*.9))}At.globalAlpha=1}{let de=At.createLinearGradient(-97,0,-46,0);de.addColorStop(0,"rgba(106,80,55,1)"),de.addColorStop(.25,"rgba(106,80,55,1)"),de.addColorStop(1,"rgba(106,80,55,0)"),At.fillStyle=de,At.fillRect(-97,-81,52,56),_e(700,["#8a6a45","#553f2a","#9a774b"],.7,-100,-82,-58,-26)}let pe=de=>{At.save(),At.beginPath(),[de(0,0),...Xt(de,200)].forEach((T,ut)=>At[ut?"lineTo":"moveTo"](...T)),At.clip();for(let T=-45;T<60;T++)At.fillStyle=T&1?"rgba(255,255,190,.03)":"rgba(0,25,0,.045)",At.fillRect(-440,T*9.5,880,9.5),At.fillRect(T*9.5,-440,9.5,880);At.restore()},ue="#4b6b2c",zt="#96765f",be="#6d6e69";jt([...Xt(_t,201),Jt(1,200,7),Jt(1,80,14),Jt(1,40,24),Jt(1,0,24),[-24,-14],[-24,0],Jt(-1,40,24),Jt(-1,80,14),Jt(-1,200,7)],ue),pe(_t),jt([[-20,-20],[58,-19],...Xt((de,T)=>{let[ut,et]=e(de,T);return[(ut+et+50)*N,(et+50-ut)*N]},59,-78,78).reverse(),[-19,58]],zt),jt([[6,6],[64,4],[66,66],[4,64]],ue);{let[de,T]=_t(50,0);At.beginPath(),At.arc(de,T,5.6,0,6.2832),At.fillStyle=zt,At.fill()}jt([...Xt(Ct,201),D(1,200,25),D(1,0,28),D(-1,0,25),D(-1,200,5.5)],ue),pe(Ct);{let[de,T]=Ct(43,0);At.beginPath(),At.arc(de,T,58,0,6.2832),At.fillStyle=be,At.fill(),jt([D(1,48,27.4),D(1,-3,28.4),D(-1,-3,25.8),D(-1,51,20.4),[de,T]],be)}At.strokeStyle="#efece2",At.lineWidth=.5;for(let[de,T]of[[_t,45],[_t,-45],[Ct,45],[Ct,-45]])At.beginPath(),At.moveTo(...de(2,T)),At.lineTo(...de(200,T)),At.stroke()});Z.anisotropy=8;let ct=188,ht=1130,rt=new Sn(ht,ht,ct,ct);rt.rotateX(-Math.PI/2);let Gt=rt.attributes.position,ie=rt.attributes.uv;for(let At=0;At<Gt.count;At++){let Se=Gt.getX(At)+45,Kt=-Gt.getZ(At)-12,jt=M(Se,Kt,-.25);Gt.setXYZ(At,jt.x,jt.y,jt.z),ie.setXY(At,dn((Se+460)/1040,.004,.996),dn(1-(Kt+520)/1040,.004,.996))}rt.computeVertexNormals(),n(rt,new $e({map:Z,roughness:1}),!1)}let w=k("#1b5a3f",{roughness:.85}),J=k("#17181b",{roughness:1}),It=q=>{let Z=[];for(let ct=-45;ct<=45;ct+=3)Z.push(q.P(...e(p+.3,ct)));return Z},Ut=(q,Z,ct)=>{let ht=[],rt=(Gt,ie)=>q.P(...e(p-.1,Gt),ie);for(let Gt=0;Gt<6;Gt++){let ie=yn(Z,ct,Gt/6),At=yn(Z,ct,(Gt+1)/6);ht.push([rt(ie,.15),rt(At,.15),rt(At,3.7),rt(ie,3.7)])}n(r(ht),w,!0)};ft(It(W),4,yt,.4),ft(It(V),4,yt,.4),Ut(W,-9,4),Ut(V,-10,-.8),Ut(V,.4,9),ft([W.by(1,68,19),W.by(1,130,12),W.by(1,p,7),W.P(...e(p+.3,45))],4,yt,.3),ft([W.by(-1,75,19),W.by(-1,140,12),W.by(-1,p,7),W.P(...e(p+.3,-45))],4,dt,.22);for(let q of[-1,1])ft([W.by(q,6,25),W.by(q,42,20)],5,dt,.2);let ae=(q,Z)=>q>0?28-(Z-1)*.015:25.4-(Z-1)*.1;for(let[q,Z,ct,ht]of[[1,21,45,60],[-1,24,48,76]]){let rt=Gt=>V.by(q,Gt,ae(q,Gt));ft([V.P(...e(p+.3,45*q)),rt(p),rt(ht)],4,yt,.3),ft([rt(ht),rt(ct)],5,dt,.2),ft([rt(Z),rt(6)],5,dt,.2)}for(let q of[W,V])b(new ze(1,1,1,8),s("#f2c81e"),[-1,1].map(Z=>[q.P(...e(p+.6,45*Z),6),.3,12,.3]));let re=()=>{let q=V,Z=14,ct=(At,Se,Kt)=>[(At*Se+At*Kt)*N,(Se-Kt)*N],ht=[ct(-1,1,ae(-1,1)),[-10.5,-22.8],[.5,-25.2],[11.5,-24],ct(1,1,ae(1,1))],rt=(At,Se,Kt,jt=0)=>{let[_e,pe]=ht[At],[ue,zt]=ht[At+1];return q.P(yn(_e,ue,Se),yn(pe,zt,Se)+jt,Kt)},Gt=[],ie=[];ft(ht.map(At=>q.P(...At)),Z,dt,.2);for(let At=0;At<4;At++){Gt.push([rt(At,0,Z),rt(At,1,Z),rt(At,1,Z+3.2,3.6),rt(At,0,Z+3.2,3.6)]);let Se=At?0:.3,Kt=At<3?1:.97;ie.push([rt(At,Se,.1,.3),rt(At,Kt,.1,.3),rt(At,Kt,4.7,.3),rt(At,Se,4.7,.3)])}n(r(Gt,()=>[0,0,4,1.6]),B,!1,!1),n(r(ie),J,!0)};((q,Z,ct,ht,rt)=>{ft([q.by(-1,4,26),q.P(-Z,ct),q.P(Z,ct),q.by(1,4,26)],ht,dt,.2),n(r([[q.P(-Z,ct,ht),q.P(Z,ct,ht),q.P(Z,ct+4,ht+3.5),q.P(-Z,ct+4,ht+3.5)]],()=>[0,0,9,2]),B,!1,!1),n(r([[q.P(-rt,ct+.3,.1),q.P(rt,ct+.3,.1),q.P(rt,ct+.3,4.6),q.P(-rt,ct+.3,4.6)]]),J,!0)})(W,14,-25,13,11),re();{let q=W,Z=(rt,Gt,ie,At,Se,Kt,jt)=>{let _e=q.P(rt,Gt,0);return _e.y=q.P(rt,-45,0).y+ie,O(_e,At,Se,Kt,q.turn,jt)};Z(2,-45,4.6,10,9.6,8,s("#23914c")),Z(2,-45,9.7,11.4,.6,9.6,s("#17633a")),Z(2,-40.9,6.4,5,3,.25,s("#1a743c")),Z(2,-40.7,4.7,5.6,.3,.8,s("#1a743c"));let ct=[],ht=[q.by(-1,46,28),q.by(-1,8,32),q.P(-15,-30),q.P(15,-30),q.by(1,8,32),q.by(1,40,28)];ht.slice(0,-1).forEach((rt,Gt)=>{let ie=ht[Gt+1],At=rt.distanceTo(ie),Se=Math.atan2(-(ie.z-rt.z),ie.x-rt.x);for(let Kt=0;Kt<At;Kt+=1.75)for(let jt=0;jt<3;jt++)ct.push([rt.clone().lerp(ie,(Kt+jt%2*.8)/At).setY(at?-ot+.5+jt*.95:.5+jt*.95),1.9+a()*.8,1.1,1.5,Se+a()*.25])}),b(new gi(.62,0),s("#74757a",{flatShading:!0}),ct)}let Nt=(()=>{let q=o(256,256,(Z,ct,ht)=>{Z.fillStyle="#27315c",Z.fillRect(0,0,ct,ht);for(let rt=0;rt<ht;rt+=16)Z.fillStyle="rgba(0,0,12,.4)",Z.fillRect(0,rt,ct,2.6),Z.fillStyle="rgba(255,255,255,.05)",Z.fillRect(0,rt+3,ct,3)});return new $e({map:q,roughness:.75,side:Le})})(),Qt=k("#f1f1ec",{roughness:.6}),he=s("#8b8a86");{let q=V,Z=-2,ct=-36,ht=9.6,rt=5.2,Gt=jt=>(jt&&v.push(jt),jt),ie=(jt,_e,pe,ue,zt,be,de)=>Gt(O(q.P(jt,_e,pe),ue,zt,be,q.turn,de)),At=s("#4f6fae",{roughness:.8}),Se=s("#8a7660"),Kt=(jt,_e,pe)=>q.P(Z+jt,ct+_e,pe);ie(Z,ct,.5,20,1,11,he),ie(Z,ct,4.4,19,7.4,10.2,At);for(let jt of[-1,1])ie(Z+jt*6.4,ct+rt+.1,4.6,5.4,6.4,.3,s("#456099"));ie(Z,ct+rt+.1,4.2,6.2,6.8,.3,s("#5b7cbc")),ie(Z,ct,8.2,19.5,.4,10.7,s("#1c2446"));{let ue=[[Kt(-ht,rt,8.3),Kt(ht,rt,8.3),Kt(ht,rt,19),Kt(-ht,rt,19)],[Kt(ht,-rt,8.3),Kt(-ht,-rt,8.3),Kt(-ht,-rt,17.4),Kt(ht,-rt,17.4)],...[-1,1].map(be=>[Kt(be*ht,-rt,8.3),Kt(be*ht,rt,8.3),Kt(be*ht,rt,19),Kt(be*ht,-rt,17.4)])];Gt(n(r(ue,be=>be<2?[0,0,1.4,1]:[0,0,.8,1]),Nt,!0));let zt=(be,de,T)=>Kt(be,de,T+(de+rt)/(2*rt)*(19-17.4)+17.4);Gt(n(r([[zt(-ht-.9,rt+1.4,.95),zt(ht+.9,rt+1.4,.95),zt(ht+.9,-rt-3.4,.95),zt(-ht-.9,-rt-3.4,.95)]]),k("#4a4d50"),!0)),Gt(n(r([[zt(-ht-.9,rt+1.4,-.35),zt(ht+.9,rt+1.4,-.35),zt(ht+.9,rt+1.4,.95),zt(-ht-.9,rt+1.4,.95)],[zt(-ht-.9,-rt-3.4,-.1),zt(ht+.9,-rt-3.4,-.1),zt(ht+.9,-rt-3.4,.95),zt(-ht-.9,-rt-3.4,.95)],...[-1,1].map(be=>[zt(be*(ht+.9),-rt-3.4,-.1),zt(be*(ht+.9),rt+1.4,-.35),zt(be*(ht+.9),rt+1.4,.95),zt(be*(ht+.9),-rt-3.4,.95)]),[zt(-ht-.9,rt+1.4,-.1),zt(ht+.9,rt+1.4,-.1),zt(ht+.9,-rt-3.4,-.1),zt(-ht-.9,-rt-3.4,-.1)]]),Qt,!0))}for(let jt of[-1,1])ie(Z+jt*3.75,ct+rt+.15,15.6,6.6,4.4,.25,s("#1f2850")),ie(Z+jt*7.15,ct+rt+.2,15.6,.25,4.5,.3,Qt),ie(Z+jt*9.45,ct+rt+.1,13.6,.3,10.4,.3,Qt),ie(Z+jt*3.75,ct+rt+.22,13.3,6.8,.2,.3,Qt);ie(Z,ct+rt+.22,15.6,.55,4.8,.35,s("#e9e4c9")),ie(Z,ct+rt+.2,11.2,9.4,2.4,.25,Qt);{let ut=function(et){Gt(b(y,Se,et))},jt=-ht-2.7,_e=[],pe=(et,pt,Et,le,Me,fe)=>_e.push([Kt(et,pt,Et),le,Me,fe,q.turn]);pe(jt,2.2,8.4,5.2,.35,6.2);for(let et of[jt-2.4,jt+2.4])for(let pt of[5,-.7])pe(et,pt,4.2,.4,8.4,.4);for(let[et,pt,Et,le]of[[jt,5.1,5.2,.25],[jt-2.5,2.2,.25,6]]){pe(et,pt,11.7,Et,.3,le),pe(et,pt,9.2,Et,.2,le);let Me=8;for(let fe=0;fe<=Me;fe++)pe(et+(Et>1?(fe/Me-.5)*Et:0),pt+(le>1?(fe/Me-.5)*le:0),10.2,.16,3,.16)}let ue=11,zt=-1,be=.98,de=8.4/ue;for(let et=0;et<ue;et++){let pt=zt-et*be,Et=8.4-(et+1)*de;pe(jt,pt,Et+.1,4.2,.2,1.1),pe(jt-2.2,pt,Et+1.75,.16,3.4,.16),pe(jt+2.2,pt,Et+1.75,.16,3.4,.16)}ut(_e);let T=[];for(let et of[jt-2.2,jt+2.2])for(let[pt,Et]of[[3.45,.3],[.1,.7]])T.push([Kt(et,zt+.5,8.4+pt-.4),Kt(et,zt-ue*be+.4,pt),Kt(et,zt-ue*be+.4,pt+Et),Kt(et,zt+.5,8.4+pt+Et-.4)]);Gt(n(r(T),k("#8a7660"),!0)),ie(Z-ht-.1,ct+1.6,11.9,.25,6.6,3,Qt)}}let $=o(512,128,(q,Z,ct)=>{q.fillStyle="#d3ad77",q.fillRect(0,0,Z,ct);for(let ht=0;ht<170;ht++){q.strokeStyle=`rgba(${a()<.5?"120,74,30":"240,205,150"},${.08+a()*.16})`,q.lineWidth=1+a()*2;let rt=a()*ct;q.beginPath(),q.moveTo(0,rt),q.bezierCurveTo(Z*.3,rt+a()*14-7,Z*.6,rt+a()*14-7,Z,rt),q.stroke()}q.fillStyle="rgba(70,40,15,.45)";for(let ht=0;ht<8;ht++)q.fillRect(ht*64,0,1.8,ct)}),Ft=new $e({map:$,roughness:.85,side:Le}),bt=k("#4b372b"),Wt=k("#4a4d50"),$t=s("#c59d64"),se=(q,Z,ct,ht,rt,Gt,ie,At,Se)=>{let Kt=rt+Gt,jt=Math.PI/2-Z*Math.PI/4+q.turn,_e=(et,pt,Et)=>q.by(Z,et,pt,Et),pe=(et,pt,Et,le,Me,fe,ye=fe)=>[_e(et,Et,Me),_e(pt,le,Me),_e(pt,le,ye),_e(et,Et,fe)],ue=Nt,zt=ie?1:0,be=(ct+ht)/2,de=ht-ct;n(r([pe(ct,ht,Kt,Kt,zt,7.9),pe(ct,ct,rt,Kt,zt,9,7.9),pe(ht,ht,rt,Kt,zt,9,7.9)],et=>et?[0,0,.5,1]:[0,0,3,1]),ue,!0),n(r([pe(ct+.2,ht-.2,Kt-.15,Kt-.15,zt,7.8),pe(ct+.15,ct+.15,rt+.5,Kt,zt,8.8,7.8),pe(ht-.15,ht-.15,rt+.5,Kt,zt,8.8,7.8)],et=>et?[0,0,.5,1]:[0,0,1,1]),ie?bt:Ft,!1),ie&&O(_e(be,(rt+Kt)/2,.5),de,1,Gt,jt,he),n(r([[_e(ct-1,rt-1.8,9.9),_e(ht+1,rt-1.8,9.9),_e(ht+1,Kt+1,8.1),_e(ct-1,Kt+1,8.1)]]),Wt,!0),n(r([pe(ct-1,ht+1,rt-1.85,rt-1.85,8.8,9.95),pe(ct-1.05,ct-1.05,rt-1.8,Kt+1,9.1,9.95,8.15).map((et,pt)=>pt===1?_e(ct-1.05,Kt+1,7.3):et),pe(ht+1.05,ht+1.05,rt-1.8,Kt+1,9.1,9.95,8.15).map((et,pt)=>pt===1?_e(ht+1.05,Kt+1,7.3):et),pe(ct-1,ht+1,Kt+1.05,Kt+1.05,7.4,8.15)]),Qt,!1);let T=[],ut=s("#24272b");for(let et=0;et<5;et++)T.push([_e(yn(ct+.3,ht-.3,et/4),rt,4.5),et%4?.35:.8,9,et%4?.35:.8,jt]);if(b(y,Qt,T.filter((et,pt)=>!(pt%4)||!ie)),ie&&b(y,ut,T.filter((et,pt)=>pt%4)),ie||b(y,Qt,[ct,ht].map(et=>[_e(et,Kt,4),.8,8,.8,jt])),O(_e(be,Kt-1.6,zt+1.6),de-2,.3,1.5,jt,ie?s("#4a608c"):$t),O(_e(be,Kt-.5,zt+2.9),de-2,1.2,.3,jt,ie?s("#4a608c"):$t),Se&&(n(r([pe(ht-5,ht,rt-.1,rt-.1,0,9)],()=>[0,0,.5,1]),Nt,!0),n(r([pe(ht-4.9,ht-.1,rt+.1,rt+.1,0,8.9)],()=>[0,0,.3,1]),Ft,!1),b(y,Qt,[[_e(ht-5,rt-.1,4.5),.5,9,.5,jt]])),n(r([pe(ct,ht-(Se?9:5),rt,rt,0,ie?6:Se?8.6:3.8)],()=>[0,0,de/3,1.6]),B,!1,!1),ie){let et=[],pt=[];for(let ye of[-.3,0,.3])for(let Pe of[Kt+.1,Kt-.3])et.push([_e(be+ye*de,Pe,6.2),2.9,1.7,.25,jt]),pt.push([_e(be+ye*de,Pe+(Pe>Kt?.1:-.1),6.2),2.3,1.1,.3,jt]);b(y,Qt,et),b(y,s("#2b3440"),pt),n(new ze(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(_e(Z<0?ht-2.4:ct+2.4,rt+3,2.5));let le=o(512,64,(ye,Pe,ke)=>{ye.fillStyle="#f4f5f2",ye.fillRect(0,0,Pe,ke),ye.fillStyle="#27407c",ye.font="bold 50px Arial",ye.textAlign="center",ye.textBaseline="middle",[...At].forEach((tn,Ce)=>ye.fillText(tn,Pe/2+(Ce-(At.length-1)/2)*50,ke/2+3))}),Me=rt-2,fe=(ye,Pe)=>_e(be-Z*ye,Me,Pe);n(r([[fe(-4.4,8.75),fe(4.4,8.75),fe(4.4,9.95),fe(-4.4,9.95)]],()=>[0,0,1,1]),new $e({map:le,side:Le}),!1,!1)}};se(W,1,42,68,18,10,!1,"",!0),se(W,-1,46,74,18,10,!1),se(V,1,21,45,27.4,10,!0,"VISITORS"),se(V,-1,24,48,21.6,10,!0,"HOME");let we=(q,Z)=>b(y,Z,q.flatMap(([ct,ht])=>{let rt=(Gt,ie,At)=>ct.clone().add(new nt(Gt*Math.cos(ht)+At*Math.sin(ht),ie,-Gt*Math.sin(ht)+At*Math.cos(ht)));return[[rt(0,2.5,0),6.4,.25,2.6,ht],[rt(0,1.5,2.4),6.4,.2,.9,ht],[rt(0,1.5,-2.4),6.4,.2,.9,ht],[rt(-2,1.2,0),.3,2.4,3.6,ht],[rt(2,1.2,0),.3,2.4,3.6,ht]]}));we([[V.by(-1,15,29.5),H],[V.by(1,12,34),H+Math.PI/2],[M(133,-25.5),H],[M(144,-26),H]],s("#2b56a8")),we([[V.by(-1,58,25),H],[M(155,-26.5),H],[M(214,-20),H],[M(214,23),H]],s("#6b5a49"));{let ct=Math.cos(H+Math.PI/2),ht=Math.sin(H+Math.PI/2),rt=M(140,-76),Gt=(et,pt,Et)=>new nt(rt.x+et*ct+Et*ht,rt.y+pt,rt.z-et*ht+Et*ct),ie=[],At=["#77736c","#8a857b","#625f5a","#7f7566"].map(et=>s(et,{flatShading:!0})),Se=[[],[],[],[]],Kt=H+Math.PI/2;O(Gt(0,1.35,0),6,2.9,3.5,Kt,s("#4a4742"));for(let et=0;et<5;et++){let pt=.28+et*.6,Et=et%2*.55;for(let le of[-1,1]){for(let Me=-3.2+Et;Me<3.3;Me+=1.08)Se[Math.floor(a()*4)].push([Gt(Me+a()*.2,pt,le*(1.85+a()*.22)),.98+a()*.25,.56+a()*.1,.7,Kt+a()*.2-.1]);for(let Me=-1.5+Et;Me<1.6;Me+=1.05)Se[Math.floor(a()*4)].push([Gt(le*(3.12+a()*.22),pt,Me),.7,.56+a()*.1,.95+a()*.25,Kt+a()*.2-.1])}}Se.forEach((et,pt)=>b(new gi(.62,0),At[pt],et.map(([Et,le,Me,fe,ye])=>[Et,le,Me,fe,ye])));let jt=13,_e=Array.from({length:jt},(et,pt)=>{let Et=pt/jt*6.2832,le=.9+a()*.2;return[Math.cos(Et)*5.3*le,Math.sin(Et)*3.2*le]}),pe=[],ue=(et,pt,Et)=>_e.map(([le,Me],fe)=>Gt(le*et,pt+Math.sin(fe*2.3+Et)*.08,Me*et)),zt=ue(.9,2.85,0),be=ue(1,3.3,1),de=ue(.97,3.85,2),T=ue(.6,4.02,3),ut=Gt(0,4.05,0);for(let et=0;et<jt;et++){let pt=(et+1)%jt;pe.push([zt[pt],zt[et],be[et],be[pt]],[be[pt],be[et],de[et],de[pt]],[de[pt],de[et],T[et],T[pt]],[T[pt],T[et],ut,ut],[zt[et],zt[pt],Gt(0,2.85,0),Gt(0,2.85,0)])}n(r(pe),k("#8b8a84",{flatShading:!0}),!0)}O(M(272,58,2.8),9,4.6,6,H-.3,s("#b3282a")),O(M(272,58,5.3),9.4,.4,6.4,H-.3,s("#2a2c30"));{let q=[];for(let rt=-48;rt<106;rt+=6)q.push([M(rt,-60.5,.3),5.8,1.5,1.6,H]);b(y,s("#86857f"),q);let[Z,ct]=[177,-51];O(M(Z,ct,4),20,8.4,8,H,s("#d9d8cd"));let ht=[];for(let rt=-9;rt<=9;rt++)for(let Gt of[-4.05,4.05])ht.push([M(Z+rt,ct+Gt,4),.25,7.8,.2,H]);b(y,s("#bfbeb2"),ht)}ft([[198,-44],[150,-44],[104,-43],[103,-25]].map(([q,Z])=>M(q,Z)),8,dt,.2);{let q=n(new bn(4.6,24,8,0,7,0,1.2),s("#9d7d66"),!1);q.scale.set(1,.13,1),q.position.copy(M(118,-36,-.15)),b(y,s("#f2efe6"),[[M(118,-36,.5),.45,.16,1.9,H],[M(165,-36,.06),1.4,.2,1.4,H+Math.PI/4]])}{let q=new Fn,Z=s("#1f5a3a",{roughness:.8}),ct=s("#eef0ea",{roughness:.6}),ht=o(256,128,(jt,_e,pe)=>{jt.fillStyle="#6f7376",jt.fillRect(0,0,_e,pe);for(let ue=0;ue<12;ue++)for(let zt=-1;zt<18;zt++)jt.fillStyle=`rgba(${a()<.5?"20,22,24":"210,214,216"},${a()*.28})`,jt.fillRect(zt*16+ue%2*8,ue*pe/12,15,pe/12-1)}),rt=new $e({map:ht,roughness:.95,side:Le});q.position.copy(M(213,4)),q.rotation.y=(at?Math.PI/2:0)-Math.PI/4,i.add(q);let Gt=(jt,_e,pe,ue,zt,be,de)=>{let T=new Oe(y,de);return T.scale.set(jt,_e,pe),T.position.set(ue,zt,be),T.castShadow=T.receiveShadow=!0,q.add(T),T};Gt(22,9,11,0,4.5,-1,Z);for(let jt of[-10.8,10.8])Gt(.9,9,.9,jt,4.5,7.2,ct),Gt(.7,9,.7,jt,4.5,4.5,ct);Gt(10.5,4.6,.3,.6,5.6,4.6,ct),Gt(9.7,3.8,.3,.6,5.6,4.75,s("#dfe0da"));for(let jt=1;jt<6;jt++)Gt(9.7,.08,.35,.6,3.7+jt*.63,4.75,s("#b9bab3"));Gt(11.4,.35,1.6,.6,3.3,5.2,ct),Gt(2.2,2.6,.3,-7.8,5.6,4.6,ct),Gt(1.6,2,.3,-7.8,5.6,4.75,s("#20272c"));for(let jt=0;jt<4;jt++)Gt(2.2,.6,.2,8.6,7.2-jt*.85,4.6,ct);let ie=(jt,_e,pe)=>new nt(jt,_e,pe),At=new Oe(r([[ie(-12.2,9.1,8.6),ie(12.2,9.1,8.6),ie(12.2,13,-1),ie(-12.2,13,-1)],[ie(-12.2,13,-1),ie(12.2,13,-1),ie(12.2,9.1,-8),ie(-12.2,9.1,-8)]],()=>[0,0,1.6,1]),rt);At.castShadow=!0,q.add(At),Gt(24.6,.8,.4,0,8.9,8.6,ct);for(let jt of[-11.05,11.05]){let _e=new Oe(r([[ie(jt,9,7.6),ie(jt,9,-7),ie(jt,12.8,-1),ie(jt,12.8,-.9)]]),k("#1f5a3a"));q.add(_e)}for(let jt of[13,21.4]){let _e=new Oe(new ze(1,1,3,10),s("#191b1e"));_e.position.set(jt,1.5,2.6),q.add(_e)}let Se=[],Kt=(jt,_e,pe,ue,zt)=>{for(let be=0;be<zt;be++)Se.push([M(yn(jt,pe,be/(zt-1)),yn(_e,ue,be/(zt-1)),.7),3.4,1.7,1.8,H+a()*.3])};Kt(203,-28,228,-28,5),Kt(230,-22,230,24,7),Kt(203,29,228,29,5),b(y,s("#5d5e60"),Se)}qt(...(q=>[q.x,-q.z])(W.P(...e(p+4,-3.7))),34,W.P(...e(p+4,-3.7)).y),n(new ze(.14,.22,30,7),dt,!1).position.copy(V.P(...e(p+7,1),15));{let q=[],Z=[];for(let[ue,zt]of[[-17,24],[-26,14]]){let be=de=>-de*Ye+V.turn;for(let de=0;de<5;de++){let T=ut=>{let[et,pt]=e(p+9+de*2.3,ue);return V.P(et+ut*Math.cos(ue*Ye),pt-ut*Math.sin(ue*Ye),1.2+de*1.2)};q.push([T(0),zt,.28,1.4,be(ue)]);for(let ut of[-zt/2+.2,0,zt/2-.2]){let et=T(ut),pt=1.2+de*1.2;et.y-=pt/2,Z.push([et,.2,pt,.2,be(ue)])}}}b(y,s("#b9bec2",{metalness:.4,roughness:.4}),q),b(y,s("#6f767b"),Z);let[ct,ht]=e(p+15,4),rt=[];for(let ue=0;ue<16;ue++){let zt=ue/16*6.283;rt.push([V.P(ct+Math.cos(zt)*9,ht+Math.sin(zt)*7,.5),2.6,1.8,2,a()*3])}b(new gi(.6,0),s("#8b8984",{flatShading:!0}),rt),b(new bn(1,8,6),s("#3c5a2e"),[[-3,0,2.6],[3,1,2.2],[0,-2,1.9]].map(([ue,zt,be])=>[V.P(ct+ue,ht+zt,be*.6),be,be,be]));let Gt=(ue,zt,be)=>V.by(1,ue,zt,be),ie=[],At=[],Se=Math.PI/4+V.turn;for(let[ue,zt,be,de]of[[100,168,45,45],[100,168,59,59],[100,100,45,59],[168,168,45,59]])ie.push([Gt(ue,be,0),Gt(zt,de,0),Gt(zt,de,11),Gt(ue,be,11)]);ie.push([Gt(100,45,11),Gt(168,45,11),Gt(168,59,11),Gt(100,59,11)]),n(r(ie,ue=>ue===2||ue===3?[0,0,5,4]:[0,0,22,ue===4?5:4]),B,!1,!1);for(let ue of[100,117,134,151,168]){for(let zt of[45,59])At.push([Gt(ue,zt,5.5),.3,11,.3,Se]);At.push([Gt(ue,52,11),.3,.3,14,Se])}for(let ue of[45,59])At.push([Gt(134,ue,11),68,.3,.3,Se]);b(y,dt,At);let Kt=s("#e0a92a"),jt=s("#2f62b5"),_e=s("#b8402f"),pe=(ue,zt,be,de,T,ut,et,pt=0)=>O(M(ue,zt,be),de,T,ut,H+pt,et);for(let ue of[268,288]){pe(ue,-154,5,.6,10,.6,jt);for(let zt of[-1,1]){let be=pe(ue,-154+zt*2,5,.45,10.6,.45,jt);be.rotation.order="YXZ",be.rotation.x=zt*.38}}pe(278,-154,10,21,.5,.5,jt);for(let ue of[274,282])pe(ue,-154,2,2,.3,1,s("#22252a")),pe(ue,-154,6,.1,8,.1,dt);pe(302,-157,5,8,.5,8,Kt);for(let[ue,zt]of[[298,-161],[306,-161],[298,-153],[306,-153]])pe(ue,zt,5.5,.6,11,.6,jt);pe(302,-157,11.2,9.4,.6,9.4,_e);{let ue=pe(293,-157,2.7,12,.3,3,Kt);ue.rotation.order="YXZ",ue.rotation.z=.46;for(let zt of[-1.5,1.5]){let be=pe(293,-157+zt,3,12,.9,.2,_e);be.rotation.order="YXZ",be.rotation.z=.46}pe(308,-157,2.8,.3,5.6,2.6,jt)}for(let[ue,zt]of[[259,-214],[259,-206],[279,-6]])O(M(ue,zt,4),4,8,4,H,s("#2f7a4b")),O(M(ue,zt,8.2),4.4,.5,4.4,H,s("#e9ecea"));ft([j(26,72),...Array.from({length:13},(ue,zt)=>j(85,48-zt*8)),j(26,-72)].map(([ue,zt])=>M(ue,zt)),3.4,yt,.35),ft([j(18,84),j(-9,40),j(-9,-40),j(18,-84)].map(([ue,zt])=>M(ue,zt)),8,dt,.2),b(y,s("#fff"),[j(50,-45),j(70.7,0),j(50,45)].map(([ue,zt])=>[M(ue,zt,.15),1.3,.25,1.3,H]))}{let[q,Z]=[-398,-161],ct=s("#3d4348"),ht=s("#b9ad97"),rt=at?0:-Math.PI/2;for(let Gt of[-1,1])O(M(q+14,Z+Gt*62,3.6),30,7.2,9,rt+Gt*Math.PI/4*-1+Math.PI/4*1,ht),O(M(q+14,Z+Gt*62,7.6),33,.8,12,rt+Gt*Math.PI/4*-1+Math.PI/4,ct);ft([M(q+6,Z-40),M(q-22,Z-14),M(q-22,Z+14),M(q+6,Z+40)],16,dt,.3),b(y,s("#fff"),[[q+127,Z],[q+64,Z-64],[q+64,Z+64]].map(([Gt,ie])=>[M(Gt,ie,.2),1.4,.3,1.4,H]))}{let q=at?W:V,Z=o(512,at?300:256,(pe,ue,zt)=>{pe.fillStyle="#f4f5f2",pe.fillRect(0,0,ue,zt);let be=at?74:8;pe.fillStyle="#2446a4",pe.fillRect(8,be,ue-16,zt-be-8),pe.textAlign="center",pe.font="bold 40px Arial",pe.fillStyle="#f4f5f2",pe.fillText("HOME",92,be+46),pe.fillText("GUEST",ue-96,be+46),pe.font="bold 30px Arial",pe.fillText("INN",256,be+140);for(let[de,T]of[["BALL",96],["STRIKE",256],["OUT",ue-96]])pe.fillText(de,T,zt-44);pe.fillStyle="#15181c",pe.fillRect(48,be+58,88,66),pe.fillRect(ue-140,be+58,88,66),pe.fillRect(232,be+24,48,78)}),[ct,ht,rt,Gt,ie]=at?[123,20,15,8.8,12]:[168,22,14,7,17],At=q.by(-1,ct,ht,ie),Se=new Fn,Kt=s(at?"#6a5a48":"#3b3a3c");Se.position.copy(At),Se.lookAt(q.P(0,30,ie-3));let jt=new Oe(y,s("#83898d")),_e=new Oe(new Sn(rt,Gt),new Je({map:Z,color:"#c9c9c9"}));jt.scale.set(rt+.4,Gt+.4,.8),jt.castShadow=!0,_e.position.z=.45,Se.add(jt,_e);for(let pe of[-rt*.25,rt*.25]){let ue=new Oe(y,Kt);ue.scale.set(1.1,ie,.9),ue.position.set(pe,-ie/2-1,-.7),Se.add(ue)}i.add(Se)}let ee=["oak","oak","bare","bare","bare","birch","pine","pine"].map(q=>({k:q,l:[],m:new Je({map:Tt(q),alphaTest:.32,side:Le,color:q==="pine"?"#b9c5b2":"#cfcdca"})})),Ge=(q,Z,ct,ht)=>!X(q,Z,ct,ht)&&[[0,0],[ht,0],[-ht,0],[0,ht],[0,-ht]].some(([rt,Gt])=>tt(q,Z+rt,ct+Gt)),Ne=(q,Z,ct,ht)=>{let rt=Math.hypot(q,Z),Gt=Math.atan2(q,Z)/Ye,ie=x(1,q,Z),At=x(-1,q,Z),Se=E(1,q,Z),Kt=E(-1,q,Z);return Math.abs(Gt)<=47&&rt<p+9||Se>-34&&Se<p+12&&ie>-2&&ie<ct(Se)||Kt>-34&&Kt<p+12&&At>-2&&At<ht(Kt)||rt<52},ve=(q,Z)=>{if([Y,Dt].some(rt=>Ge(rt,q,Z,5))||Ge(wt,q,Z,12)||te.some(rt=>Ge(rt,q,Z,6))||[U,Rt,Bt].some(rt=>Ge(rt,q,Z,4))||q>150&&q<200&&Z<-24&&Z>-96||q>-64&&q<200&&Z<-20&&Z>-104||Ne((q-Z)*N,(q+Z)*N,()=>30,rt=>rt<78?36:rt<130?27:12))return!0;let ct=-100-Z,ht=q+12;return!!Ne((ct-ht)*N,(ct+ht)*N,rt=>rt>88&&rt<176?66:40,()=>30)},Fe=M(45,-12),Mn=(q,Z,ct,ht,rt)=>{let Gt=rt??(ht?6+(a()<.5?0:1):a()<.06?5:Math.floor(a()*5)),ie=Gt>5?.48:.7;ee[Gt].l.push([M(q,Z,-.5),ct*ie,ct,ct*ie,a()*6])};for(let q=-500;q<560;q+=10)for(let Z=-520;Z<460;Z+=10){let ct=q+a()*9,ht=Z+a()*9,rt=M(ct,ht),Gt=A(ct,ht);if(Gt>.1&&Gt<7.5||Math.hypot(rt.x-Fe.x,rt.z-Fe.z)>432||ve(ct,ht))continue;let ie=[[34,0],[-34,0],[0,34],[0,-34]].some(([Se,Kt])=>ve(ct+Se,ht+Kt));if(a()>(ie?.97:.46))continue;let At=a()<(ht<-230&&ct<40&&ct>-110?.75:ht<-100?.3:.24);Mn(ct,ht,(At?50:43)*(.72+a()*.5),At)}for(let[q,Z,ct,ht]of[[116,-60,74,0],[90,-50,62,1],[76,-54,66,2],[38,-43,60,3],[22,-47,74,0],[6,-52,70,4],[-24,-46,62,0],[-62,-78,68,1],[-44,-96,72,3],[-58,-118,74,0],[-62,-138,60,6],[-70,-160,64,7],[-66,-186,58,6],[-34,-302,74,6],[-52,-312,78,7],[-74,-296,70,6],[-22,-318,66,7],[-88,-316,74,7],[184,-100,46,2]])Mn(q,Z,ct,ht>5,ht);let qn=[[0,0]];for(let q of[70,130,196])for(let Z=-45;Z<=45;Z+=7.5)qn.push(e(q,Z));for(let q of[-1,1])qn.push([q*62,26],[q*40,6]);let ws=(q,Z,ct)=>{let ht=q.x,rt=-q.z,Gt=Math.atan2(Z.x-ht,-Z.z-rt),ie=qn.map(([Se,Kt])=>[Math.atan2(Se-ht,Kt-rt),Math.hypot(Se-ht,Kt-rt)]),At=(Se,Kt)=>Math.abs(((Se-Kt)/Ye+540)%360-180);return ct.map(([Se,Kt,jt])=>{let _e=Se.x-ht,pe=-Se.z-rt,ue=Math.hypot(_e,pe),zt=Math.atan2(_e,pe);if(ue<120&&At(zt,Gt)<85||ue<Kt*.9)return!0;let be=Math.atan(Kt*.5/ue)/Ye+1.5;return ie.some(([de,T])=>ue<T&&At(zt,de)<be&&q.y*(1-ue/T)<Se.y+jt*.97)})},As=[[t(0,at?-106:-124,at?47:54),t(0,66)],[t(0,-62,31),t(0,105)]];for(let q of ee)q.l.sort((Z,ct)=>Z[0].lengthSq()-ct[0].lengthSq());for(let q of ee){let Z=b(xt,q.m,q.l);Z&&(Z.renderOrder=1,Z.frustumCulled=!1,g.push({m:Z,hide:(ct=>ht=>ht?ws(ht.E,ht.A,q.l):ct??=As.map(([rt,Gt])=>ws(rt,Gt,q.l)).reduce((rt,Gt)=>rt.map((ie,At)=>ie||Gt[At])))(null),at:q.l.map(ct=>ct[0]),was:q.l.map((ct,ht)=>{let rt=new We;return Z.getMatrixAt(ht,rt),rt})}))}{let q=o(4096,256,(ct,ht,rt)=>{ct.clearRect(0,0,ht,rt);for(let[Gt,ie,At]of[[100,.92,.5],[160,.74,.22]]){for(let Se=0;Se<Gt;Se++){let Kt=rt*ie*(.72+a()*.28),jt=a()*ht;ct.drawImage(ee[a()<.3?6:Math.floor(a()*5)].m.map.image,jt-Kt*.36,rt-Kt,Kt*.72,Kt)}ct.globalCompositeOperation="source-atop",ct.fillStyle=`rgba(170,162,158,${At})`,ct.fillRect(0,0,ht,rt),ct.globalCompositeOperation="source-over"}});q.wrapS=Rn;let Z=new Oe(new ze(465,465,86,72,1,!0),new Je({map:q,side:Tn,transparent:!0,alphaTest:.3}));q.repeat.x=2,Z.position.set(Fe.x,at?31:40,Fe.z),i.add(Z)}{let q=o(256,128,(ct,ht,rt)=>{ct.clearRect(0,0,ht,rt);for(let Gt=0;Gt<230;Gt++){let ie=ht*(.5+(a()-.5)*.5),At=(ie-ht/2)/ht*2.4+(a()-.5)*.8,Se=rt*(.35+a()*.6);ct.strokeStyle=["#6b5f50","#7d6f5c","#544a3c","#887a63","#5f6440","#6f5a45"][Math.floor(a()*6)],ct.lineWidth=1+a()*1.8,ct.beginPath(),ct.moveTo(ie,rt),ct.quadraticCurveTo(ie+At*Se*.3,rt-Se*.6,ie+At*Se*.8,rt-Se),ct.stroke(),a()<.5&&(ct.fillStyle=["#80593a","#66683c","#4b562f"][Math.floor(a()*3)],ct.fillRect(ie+At*Se*.7,rt-Se*.9,5,4))}}),Z=[];for(let ct=-330;ct<420;ct+=8)for(let ht=-400;ht<340;ht+=8){let rt=ct+a()*7,Gt=ht+a()*7,ie=Math.hypot(rt-(at?0:60),Gt-(at?-190:60));if(ie>330||ve(rt,Gt)||a()>(ie<210?.85:.3))continue;let At=4+a()*5;Z.push([M(rt,Gt,-.3),At*1.9,At,At*1.9,a()*6])}b(xt,new Je({map:q,alphaTest:.4,side:Le,color:"#c9bda9"}),Z)}{let q=o(512,128,(ht,rt,Gt)=>{ht.clearRect(0,0,rt,Gt);for(let ie=0;ie<900;ie++){let At=a()*rt,Se=Gt*(.25+a()*.6);ht.strokeStyle=["#7c6448","#8d7452","#5f5038","#9b8258","#6c6a3c"][Math.floor(a()*5)],ht.lineWidth=1+a()*1.6,ht.beginPath(),ht.moveTo(At,Gt),ht.quadraticCurveTo(At+a()*14-7,Gt-Se*.6,At+a()*34-17,Gt-Se),ht.stroke()}}),Z=[],ct=(ht,rt)=>ht.slice(0,-1).forEach((Gt,ie)=>{let At=ht[ie+1];Z.push([Gt,At,At.clone().setY(At.y+rt),Gt.clone().setY(Gt.y+rt)])});q.wrapS=Rn;for(let ht of[5,12,20]){let rt=[];for(let Gt=-45;Gt<=9;Gt+=3)rt.push(W.P(...e(p+ht+a()*2,Gt)));ct(rt,5+ht*.2)}for(let ht of[13,21,30]){let rt=[];for(let Gt=80;Gt<=206;Gt+=9)rt.push(W.by(-1,Gt,(Gt<130?8:0)+ht+a()*3));ct(rt,5+ht*.14)}for(let ht of[5,12]){let rt=[];for(let Gt=26;Gt<=45;Gt+=3)rt.push(V.P(...e(p+ht,Gt)));ct(rt,5+ht*.2)}n(r(Z,ht=>[ht*.31,0,ht*.31+.31,1]),new Je({map:q,alphaTest:.35,side:Le,color:"#ded3c0"}),!1,!1)}let ro=at?V:W;for(let q of at?[-1,1]:[1])for(let Z=78;Z<(at?170:104);Z+=7+a()*12)h.push(ro.by(q,Z,(at&&q>0?34:24)+a()*4));for(let q=0;q<7;q++)h.push(M(201-a()*1.5,-12+q*4+a()*2));for(let q=0;q<9;q++)h.push(M(66+q*4.4+a()*3,at?-66-a()*6:-46-a()*10));return mt.thin=q=>{for(let Z of g)Z.m.count=Math.ceil(Z.at.length*(.25+.75*q))},mt}function ty({S:i,V:t,pol:e,add:n,std:s,sheet:r,paper:o,rnd:a,fence:l,people:c,by:h,many:f,put:u,run:d,link:m,pipe:v,yellow:g,box:p,offOf:y,alongOf:R,later:b,woods:O,paintTree:I,cross:x,flagpole:E}){let Q=[21.8,230.5],B=74/99.6,dt=-66.6/99.6,yt=(_,A,M=0)=>t(Q[0]+B*_-dt*A,Q[1]+dt*_+B*A,M),ft=(_,A)=>(_-Q[0])*-dt+(A-Q[1])*B,Pt=Math.atan2(-dt,B)*-1,mt=(_,A)=>{let M=Math.atan2(_,A)/Ye,P=Math.hypot(_,A);return M>-46&&M<-9&&P>207+Math.max(0,M+20)*1.6&&P<330&&ft(_,A)<-13},Tt=(_,A={})=>s(_,{side:Le,...A});{let M=new Sn(1300,1300,170,170);M.rotateX(-Math.PI/2),M.translate(0,0,-60);let P=M.attributes.position,C=[],W=new He,V=new He("#5f7236"),H=new He("#7d7a45"),st=new He("#97928b"),X=new He("#6b5239");for(let Y=0;Y<P.count;Y++){let wt=P.getX(Y),Mt=-P.getZ(Y),Ht=Math.hypot(wt,Mt),kt=Math.atan2(wt,Mt)/Ye,te=Ht<212&&Math.abs(kt)<70||Math.max(Math.abs(wt),Math.abs(Mt))<60;P.setY(Y,te?-.8:-.25),W.copy(V).lerp(H,a()*.9),(y(1,wt,Mt)>38&&R(1,wt,Mt)<175&&(Mt>-60||wt>40)||Ht>345&&kt<0&&kt>-75)&&W.lerp(X,.55+a()*.4),mt(wt,Mt)&&W.copy(st).multiplyScalar(.9+a()*.16),C.push(W.r,W.g,W.b)}M.setAttribute("color",new Ve(C,3)),M.computeVertexNormals();let tt=o(512,512,(Y,wt)=>{Y.fillStyle="#fff",Y.fillRect(0,0,wt,wt);for(let Mt=0;Mt<9e3;Mt++)Y.fillStyle=["#cfcdb0","#a7a88c","#f6f0df","#9a9474"][Math.floor(a()*4)],Y.globalAlpha=.2+a()*.4,Y.fillRect(a()*wt,a()*wt,1+a()*3,1+a()*3)});tt.wrapS=tt.wrapT=Rn,tt.repeat.set(30,30),n(M,new $e({vertexColors:!0,map:tt,roughness:1}),!1).receiveShadow=!1}n(r([[yt(-420,-11,.06),yt(520,-11,.06),yt(520,11,.06),yt(-420,11,.06)]]),Tt("#6e6e73"),!1);{let _=[];for(let A=-300;A<420;A+=26)_.push([yt(A,-.25,.12),yt(A+12,-.25,.12),yt(A+12,.25,.12),yt(A,.25,.12)]);n(r(_),Tt("#cfc27a"),!1)}{let _=[],A=[];for(let M of[-250,-150,-58,34,200])_.push([yt(M,14,16),.9,32,.9,0]),A.push([yt(M,14,29),7,.5,.5,Pt+Math.PI/2]);f(new ze(.42,.55,1,7),s("#6d5a48"),_),f(p,s("#5d4c3d"),A)}{let _=[];for(let P=-45;P<=45;P+=3)_.push(t(...e(l(P)+.3,P)));d(_,4,g,.34);let A=[],M=(P,C)=>t(...e(l(P)-.1,P),C);for(let[P,C]of[[-12,-4],[-2.4,14.6]])for(let W=0,V=6;W<V;W++){let H=yn(P,C,W/V),st=yn(P,C,(W+1)/V);A.push([M(H,.25),M(st,.25),M(st,3.75),M(H,3.75)])}n(r(A),Tt("#1d5f45",{roughness:.85}),!0),f(new ze(1,1,1,7),v,[-4,-3.2,-2.4].map(P=>[M(P,2.3),.24,4.6,.24]))}d([t(...e(l(-45)+.3,-45)),h(-1,178,35),h(-1,101,35),h(-1,101,28),h(-1,41,28)],4,v,.22),d([t(...e(l(45)+.3,45)),h(1,156,17),h(1,34,24)],4,v,.22);{let _=[h(-1,14,27),t(-15,-20),t(12,-20),h(1,14,24)],A=s("#8a7862");d(_,14,v,.22),d(_,7,v,.16),b.push(n(r([[t(-15,-20,14),t(12,-20,14),t(12,-15.5,18),t(-15,-15.5,18)]],()=>[0,0,9,2]),m,!1,!1));for(let M=0;M<3;M++){let P=_[M].clone().lerp(_[M+1],.5),C=_[M+1].clone().sub(_[M]);P.y=.5,u(P,C.length(),1,.5,-Math.atan2(C.z,C.x),A)}n(r([[t(-13,-20.3,1.4),t(9.5,-20.3,1.4),t(9.5,-20.3,6.2),t(-13,-20.3,6.2)]]),Tt("#174f3a",{roughness:1}),!0)}b.push(u(t(-1,-30,4.3),34,8.6,8.5,0,s("#6f8796")));for(let[_,A,M,P]of[[-1,17,39,24],[1,14,34,20]]){let C=(Y,wt,Mt)=>h(_,Y,wt,Mt),W=P+9,V=s("#1f3a2c"),H=(Y,wt,Mt,Ht,kt,te)=>[C(Y,Mt,kt),C(wt,Ht,kt),C(wt,Ht,te),C(Y,Mt,te)],st=Math.PI/2-_*Math.PI/4;_<0?n(r([H(A,M,W,W,.6,6.6),H(A,A,P,W,.6,6.8),H(M,M,P+3,W,.6,6.8)]),Tt("#1f7152",{roughness:.9}),!0):n(r([H(A,A,P,W,0,7),H(M,M,P,W,0,7)],()=>[0,0,3,2.3]),m,!1,!1),n(r([[C(A-1.4,P-2,8.8),C(M+1.4,P-2,8.8),C(M+1.4,W+1,7.3),C(A-1.4,W+1,7.3)]]),Tt("#33423b"),!0),n(r([H(A-1.4,M+1.4,P-2,P-2,7.7,8.7),H(A-1.4,M+1.4,W+1,W+1,6.4,7.25)]),Tt("#1a2f24"),!1),n(r([H(A-1.4,M+1.4,P-2.05,P-2.05,8.68,8.92)]),Tt("#c9d2cf"),!1),u(C((A+M)/2,W-1.6,1.7),M-A-2,.25,1.4,st,s("#b9bdb8")),u(C((A+M)/2,W-.3,3),M-A,.5,.3,st,V),u(C((A+M)/2,P,.5),M-A,1,.4,st,V);let X=[],tt=4;for(let Y=0;Y<=tt;Y++)for(let wt of[P,W])X.push([C(yn(A+.3,M-.3,Y/tt),wt,wt===P?3.8:3.4),.5,wt===P?7.6:6.8,.5,st]);f(p,V,X);for(let Y=0;Y<=tt;Y++)for(let wt of[-1,1]){let Mt=yn(A+.3,M-.3,Y/tt),Ht=C(Mt,P,5.6),kt=C(dn(Mt+wt*2.3,A,M),P,7.7),te=Ht.distanceTo(kt);if(te<2.4)continue;let lt=n(new ze(.2,.2,te,5),V,!1);lt.position.copy(Ht).lerp(kt,.5),lt.quaternion.setFromUnitVectors(new nt(0,1,0),kt.clone().sub(Ht).normalize())}if(n(r([H(A,M-3.5,P,P,1,6.6)],()=>[0,0,6,1.9]),m,!1,!1),n(new ze(1,1,3,12),s("#1d4fae",{roughness:.45}),!0).position.copy(C(M-2,P+3,1.5)),_<0){let Y=o(256,64,(Ht,kt,te)=>{Ht.fillStyle="#e9ebe6",Ht.fillRect(0,0,kt,te),Ht.fillStyle="#2a62b8",Ht.font="bold 50px Arial",Ht.textAlign="center",Ht.textBaseline="middle",[..."HOME"].forEach((lt,j)=>Ht.fillText(lt,kt*(.16+j*.227),te/2+3))}),wt=P-2.15,Mt=(A+M)/2;n(r([[C(Mt+3,wt,7.5),C(Mt-3,wt,7.5),C(Mt-3,wt,8.65),C(Mt+3,wt,8.65)]],()=>[1,0,0,1]),new Je({map:Y,side:Le}),!1,!1)}}let xt=(_,A,M,P,C)=>{let W=[],V=[];for(let H=0;H<5;H++)W.push([_(0,H*2.3,1.2+H*1.25-(P==="#f0f2f0"?.3:0)),M,P==="#f0f2f0"?.9:.28,1.5,A]),V.push([_(0,H*2.3-1.1,.5+H*1.2),M,.2,.9,A]);f(p,s(P,{roughness:.5}),W);for(let H of[-M/2+.2,M/2-.2])for(let st=0;st<5;st++)V.push([_(H,st*2.3,(4+st*1.25)/2),.18,4+st*1.25,.18,A]);V.push([_(0,10.4,9.2),M,.2,.2,A],[_(0,10.4,7.6),M,.2,.2,A]),f(p,s(P==="#f0f2f0"?"#dfe3e2":"#aab3b8",{metalness:.3,roughness:.45}),V);for(let H=0;H<5;H++)for(let st=1.5-M/2;st<M/2;st+=2.4)a()<C&&c.push(_(st,H*2.3,1.2+H*1.25))};for(let[_,A,M]of[[-1,66,33],[1,52,30]])xt((P,C,W)=>h(_,A+P,M+C,W),Math.PI/2-_*Math.PI/4,17,"#2b63c9",.45);{let _=16.3*Ye;xt((A,M,P)=>{let[C,W]=e(l(-16.3)+5+M,-16.3);return t(C+A*Math.cos(_),W+A*Math.sin(_),P)},_,22,"#f0f2f0",.3)}E(...e(214,-8.3),27);{let[_,A]=e(200,-2.2),M=2.2*Ye,P=s("#e6e9e4");u(t(_,A,4.4),17,8.8,11,M,s("#23402f")),u(t(_,A,9),19,.5,13,M,P),u(t(_+4,A-5.6,5.4),4.6,3,.3,M,s("#141a17")),u(t(_-4.6,A-5.6,3.6),3,6.8,.3,M,P)}{let _=[];for(let M=-40;M<-20;M+=1.9+a()*2.4){let P=1.5+a()*1.7;_.push([t(...e(l(M)+11+a()*5,M),P*.35),P*1.3,P*.85,P,a()*3])}f(new gi(1,0),s("#96938c",{flatShading:!0}),_);let A=s("#6b5a49");for(let M of[-35.5,-27]){let P=t(...e(l(M)+23,M)),C=-M*Ye,W=Math.cos(C),V=Math.sin(C),H=(st,X)=>P.clone().add(new nt(st*V,X,st*W));u(H(0,2.5),6,.25,2.5,C,A),u(H(2.3,1.5),6,.2,.9,C,A),u(H(-2.3,1.5),6,.2,.9,C,A),u(H(0,1.2),4.4,2.3,.3,C,A)}}{let[_,A]=e(187,-48.5);u(t(_,A,4),4.2,8,4.2,.6,s("#e9ecea")),u(t(_,A,8.2),4.6,.5,4.6,.6,s("#ffffff"))}let qt=(_,A,M,P,C,W,V,H=.32)=>{let st=new Fn;st.position.copy(_),st.rotation.y=C;let X=new Oe(p,W);X.scale.set(A,P,M),X.position.y=P/2,X.castShadow=!0,st.add(X);let tt=(te,lt,j)=>new nt(te,lt,j),Y=A/2+1,wt=M/2+1,Mt=P+A*H,Ht=new Oe(r([[tt(-Y,P,wt),tt(-Y,P,-wt),tt(0,Mt,-wt),tt(0,Mt,wt)],[tt(Y,P,-wt),tt(Y,P,wt),tt(0,Mt,wt),tt(0,Mt,-wt)]]),V);Ht.castShadow=!0;let kt=new Oe(r([[tt(-A/2,P,M/2),tt(A/2,P,M/2),tt(0,Mt-.4,M/2),tt(0,Mt-.4,M/2)],[tt(-A/2,P,-M/2),tt(A/2,P,-M/2),tt(0,Mt-.4,-M/2),tt(0,Mt-.4,-M/2)]]),W);return st.add(Ht,kt),i.add(st),st},at=[[-128,58,"#cbbf9f","#43484f",30,44,10],[-22,50,"#eceeea","#5b6168",26,36,10],[52,54,"#f1f2ee","#666a6e",26,34,12],[178,50,"#e4e6e1","#4b4f55",28,32,17],[-262,62,"#efe9c9","#4a4e54",26,40,10]],N=new Je({color:"#39434d"}),k=s("#f7f7f3"),ot=[[],[]];at.forEach(([_,A,M,P,C,W,V],H)=>{let st=qt(yt(_,A),C,W,V,Pt+(H%2?0:Math.PI/2),Tt(M),Tt(P),.3);for(let X of[-1,1])for(let tt of[-1,0,1])for(let Y of["z","x"]){let wt=tt*(Y==="z"?C:W)*.31;for(let[Mt,Ht,kt]of[[ot[0],1,.16],[ot[1],.74,.26]]){let te=new On;te.scale.set(Y==="z"?3.4*Ht:kt,4.6*(Ht+.06),Y==="z"?kt:3.4*Ht),te.position.set(Y==="z"?wt:X*(C/2+.05),V*.55,Y==="z"?X*(W/2+.05):wt),st.add(te),Mt.push(te)}}}),[k,N].forEach((_,A)=>{i.updateMatrixWorld(!0);let M=ot[A],P=new jn(p,_,M.length);M.forEach((C,W)=>P.setMatrixAt(W,C.matrixWorld)),i.add(P)});{let _=qt(yt(122,32),22,44,9,Pt+Math.PI/2,Tt("#d9d8cf"),Tt("#8a938f"),.2),A=(M,P,C,W,V,H,st)=>{let X=new Oe(p,st);X.scale.set(M,P,C),X.position.set(W,V,H),_.add(X)};for(let M of[-1,1])A(.3,7,11,M*11.1,3.6,-14,k),A(.3,7.4,24,M*11.1,3.8,7,s("#2a2d30"))}{let _=(A,M,P,C,W)=>{let V=new Fn;V.position.copy(t(A,M)),V.rotation.y=W;let H=o(1024,256,(kt,te,lt)=>{kt.fillStyle="#cbbd9f",kt.fillRect(0,0,te,lt),kt.fillStyle="rgba(90,75,50,.12)";for(let j=0;j<lt;j+=7)kt.fillRect(0,j,te,1.5);for(let j=0;j<14;j++)for(let U=0;U<3;U++){let Dt=(j+.32)*te/14,Rt=(U+.24)*lt/3;kt.fillStyle="#f3f0e6",kt.fillRect(Dt-3,Rt-3,32,46),kt.fillStyle=(j*5+U*3)%7<2?"#ffdf9e":"#3a4650",kt.fillRect(Dt,Rt,26,40)}}),st=new $e({map:H,roughness:.9}),X=Tt("#3f444c"),tt=new Oe(p,st);tt.scale.set(P,30,C),tt.position.y=15,V.add(tt);let Y=(kt,te,lt)=>new nt(kt,te,lt),wt=P/2+2,Mt=C/2+2,Ht=P/2-C*.42;V.add(new Oe(r([[Y(-wt,30,Mt),Y(wt,30,Mt),Y(Ht,46,0),Y(-Ht,46,0)],[Y(wt,30,-Mt),Y(-wt,30,-Mt),Y(-Ht,46,0),Y(Ht,46,0)],[Y(wt,30,Mt),Y(wt,30,-Mt),Y(Ht,46,0),Y(Ht,46,0)],[Y(-wt,30,-Mt),Y(-wt,30,Mt),Y(-Ht,46,0),Y(-Ht,46,0)]]),X)),i.add(V)};_(-12,-185,118,56,.16),_(-205,-330,118,56,-.3)}let F=["oak","bare","bare","bare","pine","pine"].map(_=>({k:_,l:[],m:new Je({map:I(_),alphaTest:.32,side:Le,color:_==="pine"?"#aebba9":"#c4c2c0"})})),L=(_,A,M,P,C)=>{let W=Math.atan2(_,A)/Ye,V=Math.hypot(_,A);if(!C){if(mt(_,A)||Math.abs(ft(_,A))<20||Math.abs(W)<=46&&V<l(dn(W,-45,45))+34||A>-150&&V<190&&Math.abs(_)<(A+126)*.6+26||_<0&&y(-1,_,A)<90&&R(-1,_,A)>-20&&R(-1,_,A)<235)return;for(let[Y,wt]of[...at,[122,32]]){let Mt=yt(Y,wt);if(Math.hypot(Mt.x-_,-Mt.z-A)<34)return}if(V<62||Math.abs(_+12)<92&&A<-128&&A>-260||Math.hypot(_+205,A+330)<90||_<-40&&A<-20&&A>-300&&a()<.85)return;let X=y(1,_,A),tt=R(1,_,A);if(tt>10&&tt<160&&X>-5&&X<45)return}let H=P?4+(a()<.5?0:1):Math.floor(a()*4),st=P?.5:.72;F[H].l.push([t(_,A,-.5),M*st,M,M*st,a()*6])};for(let[_,A,M,P]of[[176,49.5,50],[190,54,56],[232,51,44],[268,-53,74],[292,-50,70],[338,-43,78],[342,-36,62],[330,2.5,46,1]])L(...e(_,A),M,P,!0);for(let _=140;_>-60;_-=13)for(let A of[47,66,90,118]){let M=h(1,_+a()*9,A+a()*9);L(M.x,-M.z,46+a()*24,a()<.55)}for(let _=-62;_<-13;_+=1.5)for(let A of[348,372,398])L(...e(A+a()*14,_+a()),44+a()*18,a()<.55);for(let _=0;_<480;_++){let A=a()*360-180,M=80+a()**.7*330;A<-52&&A>-118&&M<300||A>-52&&A<3&&M<335||A>=3&&A<62&&a()<.35||L(...e(M,A),36+a()*20,a()<(A>60?.4:.12))}for(let _ of F){let A=f(x,_.m,_.l);A&&(A.renderOrder=1,A.frustumCulled=!1,O.push({m:A,at:_.l.map(M=>M[0]),was:_.l.map((M,P)=>{let C=new We;return A.getMatrixAt(P,C),C})}))}{let _=o(4096,256,(M,P,C)=>{M.clearRect(0,0,P,C);for(let[W,V,H]of[[110,.9,.5],[170,.72,.22]]){for(let st=0;st<W;st++){let X=C*V*(.72+a()*.28),tt=a()*P;M.drawImage(F[a()<.28?4:Math.floor(a()*4)].m.map.image,tt-X*.36,C-X,X*.72,X)}M.globalCompositeOperation="source-atop",M.fillStyle=`rgba(166,162,164,${H})`,M.fillRect(0,0,P,C),M.globalCompositeOperation="source-over"}});_.wrapS=Rn;let A=new Oe(new ze(455,455,72,72,1,!0),new Je({map:_,side:Tn,transparent:!0,alphaTest:.3}));_.repeat.x=2,A.position.y=33,i.add(A)}for(let _=84;_<170;_+=6+a()*11)c.push(h(-1,_,(_>98?38:31)+a()*4));for(let _=66;_<108;_+=7+a()*9)c.push(h(1,_,28+a()*4));for(let[_,A]of[[-25,197],[-31,195],[-5.5,193]])c.push(t(...e(A,_)))}function ey({S:i,V:t,paper:e,sky:n,air:s,key:r,side:o,back:a,near:l,city:c,stars:h,props:f}){i.fog.color.set("#b7c9dc"),i.fog.near=420,i.fog.far=1750,n.material.fragmentShader=n.material.fragmentShader.replace(/void main[^]*?float s=[^;]*;/,"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.56,.68,.80),vec3(.27,.46,.76),smoothstep(0.,.16,h));c=mix(c,vec3(.09,.25,.60),smoothstep(.10,.45,h));c=mix(c,vec3(.04,.14,.42),smoothstep(.4,.9,h));float s=.92+.08*max(0.,-p.z);"),s.color.set("#c4d8ff"),s.groundColor.set("#6d6a4c"),s.intensity=2,r.color.set("#fff1d6"),r.intensity=2.9,r.position.copy(t(-150,-60,250)),o.intensity=.8,a.intensity=.5,h.visible=!1,l.bulbs.material.color.setRGB(.62,.66,.7);for(let[m]of l)m.isSprite&&(m.material.opacity=0);let u=(m,v)=>e(256,256,(g,p)=>{g.fillStyle="#fff",g.fillRect(0,0,p,p),g.fillStyle="#56657c";for(let y=0;y<v;y++)for(let R=0;R<m;R++)g.fillRect((R+.26)*p/m,(y+.24)*p/v,p/m*.48,p/v*.5)});for(let m of f)m.traverse(v=>{for(let g of[].concat(v.material||[]))if(g.emissiveMap)g.emissiveIntensity*=.15;else if(g.isMeshBasicMaterial&&g.vertexColors){let p=v.geometry.attributes.color;for(let y=0;y<p.count;y++)p.getX(y)>.3?p.setXYZ(y,.78,.84,.92):p.setXYZ(y,p.getX(y)*4,p.getY(y)*6,p.getZ(y)*3.6)}});let d=new Set;for(let m of c)m.traverse(v=>{v.isPoints&&(v.visible=!1);for(let g of[].concat(v.material||[]))d.has(g)||(d.add(g),g.isMeshBasicMaterial?g.color.setRGB(3,5.2,3.2):g.emissiveMap&&(g.emissiveIntensity=0,g.userData.grid&&(g.map=u(...g.userData.grid)),g.color.multiplyScalar(v.instanceColor?1.9:3)))})}var ny=i=>[...[-31,31].map(t=>[...nn(i(t)+16,t),68]),...[-1,1].map(t=>[t*122,62,66]),...[-1,1].map(t=>[t*58,-46,62])];function iy({S:i,V:t,paper:e,rnd:n,sky:s,air:r,key:o,side:a,back:l,glow:c,own:h}){let f=new Set;i.traverse(m=>{for(let v of[].concat(m.material||[]))v.isMeshBasicMaterial&&!f.has(v)&&!(v.color.r>1)&&(f.add(v),v.color.multiplyScalar(h?.07:.4))}),i.fog.color.set(h?"#04070f":"#070a18"),i.fog.near=h?250:330,i.fog.far=h?760:1300,s.material.fragmentShader=s.material.fragmentShader.replace(/void main[^]*?float s=[^;]*;/,`void main(){float h=max(p.y,0.);vec3 c=mix(${h?"vec3(.016,.022,.044),vec3(.008,.014,.036)":"vec3(.060,.040,.052),vec3(.014,.018,.046)"},smoothstep(0.,.20,h));c=mix(c,vec3(.002,.004,.014),smoothstep(.18,.7,h));float s=.8+.2*max(0.,-p.z);`),r.color.set("#7f9be0"),r.groundColor.set("#141c10"),r.intensity=h?.26:.34,o.color.set("#fff3da"),o.intensity=h?.13:.6,o.position.copy(t(70,-70,260)),o.castShadow=!1,a.intensity=.14,a.color.set("#9fb8f0"),i.remove(l);let u=new oa("#fff8ea",4.5,0,h?.43:.47,.34,0);if(u.position.copy(t(46,20,420)),u.target.position.copy(t(0,h?82:90,0)),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.35,u.shadow.camera.near=200,u.shadow.camera.far=560,i.add(u,u.target),h){let m=[];for(let g=0;g<520;g++){let p=n()*6.283,y=.16+n()*1.25;m.push(Math.cos(p)*Math.cos(y)*1700,Math.sin(y)*1700,Math.sin(p)*Math.cos(y)*1700)}let v=new hn;v.setAttribute("position",new Ve(m,3)),i.add(new ns(v,new Bi({color:"#d8e4ff",size:1.7,sizeAttenuation:!1,transparent:!0,opacity:.75,fog:!1})))}let d=e(128,128,(m,v)=>{m.clearRect(0,0,v,v),m.fillStyle="#f3efdf",m.beginPath(),m.arc(64,64,58,0,6.2832),m.fill();for(let[g,p,y]of[[44,48,13],[78,40,9],[70,76,16],[40,84,8],[92,66,7]])m.fillStyle="rgba(150,150,150,.26)",m.beginPath(),m.arc(g,p,y,0,6.2832),m.fill()});for(let[m,v,g]of[[c,300,.3],[d,58,1]]){let p=new Ls(new Ms({map:m,transparent:!0,opacity:g,depthWrite:!1,fog:!1,blending:g<1?yi:bs}));p.scale.set(v,v,1),p.position.copy(t(-420,1330,375)),i.add(p)}}function sy(i,t){let e=new Wc({canvas:i,antialias:!0,powerPreference:"high-performance"});e.outputColorSpace=Yn,e.toneMapping=ca,e.toneMappingExposure=1.12,e.shadowMap.enabled=!0,e.shadowMap.autoUpdate=!1;let n=new Fo,s=new Qn(40,1.78,.5,2600),r=bp(t.seed||11),o=Object.assign({seat:"#1f5a3e",seat2:"#1f5a3e",wall:t.boston?"#35705a":"#1f5a40",line:"#f7c948",roof:"#24483a"},t.colors),a=[],l=!!t.own,c=t.own===2,h=t.own===3,f=t.own===4,u=t.own===5,d=t.own===6,m=u?62:c||f||d?46:h?40:l?50:t.base*.67;n.fog=l?new kr("#c9b9a8",260,1300):new kr("#6a5577",300,1500);let v=t.wall,g=S=>{let G=dn(S,-45,45),z=0;for(;z<v.length-2&&G>v[z+1].d;)z++;let it=v[z],K=v[z+1],[gt,Lt]=nn(it.r,it.d),[St,Zt]=nn(K.r,K.d),[oe,Be]=nn(1,G);return(gt*(Zt-Lt)-Lt*(St-gt))/(oe*(Zt-Lt)-Be*(St-gt))},p=(S,G,z,it=!0)=>{let K=new Oe(S,G);return K.castShadow=!!z,K.receiveShadow=it,n.add(K),K},y=(S,G={})=>new $e({color:S,roughness:.85,...G}),R=(S,G)=>{let z=[],it=[];S.forEach((gt,Lt)=>{let St=G?G(Lt):[0,0,1,1],Zt=[[St[0],St[1]],[St[2],St[1]],[St[2],St[3]],[St[0],St[3]]];for(let oe of[0,1,2,0,2,3])z.push(gt[oe].x,gt[oe].y,gt[oe].z),it.push(...Zt[oe])});let K=new hn;return K.setAttribute("position",new Ve(z,3)),K.setAttribute("uv",new Ve(it,2)),K.computeVertexNormals(),K},b={value:1},O=new Oe(new bn(1900,32,20),new Ti({uniforms:{dusk:b},side:Tn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float dusk;"+(l?"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.78,.66,.50),vec3(.40,.57,.80),smoothstep(.03,.17,h));c=mix(c,vec3(.13,.31,.66),smoothstep(.10,.38,h));c=mix(c,vec3(.045,.14,.40),smoothstep(.4,.9,h));float s=.82+.18*max(0.,-p.z);":"void main(){float h=max(p.y,0.);vec3 c=mix(vec3(.95,.46,.22),vec3(.42,.30,.42),smoothstep(0.,.10,h));c=mix(c,vec3(.10,.17,.36),smoothstep(.06,.30,h));c=mix(c,vec3(.018,.032,.10),smoothstep(.25,.75,h));float s=.6+.4*max(0.,-p.z);")+`gl_FragColor=vec4(c*s*dusk,1.);
#include <colorspace_fragment>
}`}));n.add(O);let I=null;if(!l){let S=[];for(let z=0;z<420;z++){let it=r()*6.283,K=.32+r()*1.1;S.push(Math.cos(it)*Math.cos(K)*1700,Math.sin(K)*1700,Math.sin(it)*Math.cos(K)*1700)}let G=new hn;G.setAttribute("position",new Ve(S,3)),n.add(I=new ns(G,new Bi({color:"#cfe0ff",size:1.6,sizeAttenuation:!1,transparent:!0,opacity:.7,fog:!1})))}let x=[];if(!l){let S=Math.round(130*(t.city??1)),G=Math.round(S*1.6),z=Zn(256,512,(gt,Lt,St)=>{gt.fillStyle="#000",gt.fillRect(0,0,Lt,St);for(let Zt=6;Zt<St;Zt+=9)for(let oe=4;oe<Lt;oe+=11)r()<.27&&(gt.fillStyle=["#ffd9a0","#ffe9c4","#bcd6ff","#ffc680"][Math.floor(r()*4)],gt.globalAlpha=.15+r()**2*.85,gt.fillRect(oe,Zt,5,4))}),it=new jn(new fn(1,1,1),new $e({color:"#1a2236",roughness:.8,emissive:"#fff",emissiveMap:z,emissiveIntensity:.7,userData:{grid:[14,30]}}),Math.max(1,G)),K=new We;for(let gt=0;gt<G;gt++){let Lt=gt<S?-85+r()*170:95+r()*170,St=620+r()*420,Zt=22+r()**2.4*(t.city==null?105:40+100*t.city),[oe,Be]=nn(St,Lt);K.compose(Re(oe,Be,Zt/2-4),new Gn().setFromAxisAngle(new nt(0,1,0),r()*.5),new nt(28+r()*42,Zt,28+r()*42)),it.setMatrixAt(gt,K)}G&&(n.add(it),x.push(it))}let E=l?new Qr("#bcd2ff","#6b5a3c",1.05):new Qr("#8fa8ee","#2b3a22",.62);n.add(E);let Q=new sr(l?"#ffe2b4":"#fff4dc",l?3:2.7);Q.position.copy(l?Re(-190,-40,190):Re(70,-70,260)),Q.target.position.copy(Re(0,105)),Q.castShadow=!0,Q.shadow.mapSize.set(2048,2048),Q.shadow.bias=-4e-4,Q.shadow.normalBias=.35,Object.assign(Q.shadow.camera,{left:-190,right:190,top:170,bottom:-170,near:40,far:620}),n.add(Q,Q.target);let B=new sr("#dfeaff",.9);B.position.copy(Re(-150,40,120)),n.add(B);let dt=new sr("#cfe0ff",.8);dt.position.copy(Re(30,330,120)),n.add(dt);let yt=(S,G)=>{let[z,it]=nn((S<0?v[0]:v.at(-1)).r*G,45*S),K=1-Math.min(1,G*G);return{x:z,y:it,nx:S*Math.SQRT1_2,ny:-Math.SQRT1_2,u:K,o:9+17*K,b:S>0?135:225}},ft=[];{let S=(G,z)=>({...yt(G,1.02),nx:Math.sin(z*Ye),ny:Math.cos(z*Ye),b:z,corner:!0});for(let G of[54,70,86,102,118])ft.push(S(1,G));for(let G=1.02;G>.03;G-=.11)ft.push(yt(1,G));for(let G=135;G<=225;G+=7.5)ft.push({x:0,y:0,nx:Math.sin(G*Ye),ny:Math.cos(G*Ye),u:1,o:26,b:G});for(let G=.03;G<1.03;G+=.11)ft.push(yt(-1,G));for(let G of[242,258,274,290,306])ft.push(S(-1,G))}let Pt=-150,mt=-50,Tt=300,xt=t.base,qt=Zn(2048,2048,(S,G)=>{let z=G/Tt,it=(Yt,ge)=>[(Yt-Pt)*z,G-(ge-mt)*z],K=(Yt,ge)=>{S.beginPath(),Yt.forEach((Vt,ne)=>S[ne?"lineTo":"moveTo"](...it(...Vt))),S.closePath(),ge&&(S.fillStyle=ge,S.fill())},gt=(Yt,ge,Vt,ne)=>{S.beginPath(),S.arc(...it(Yt,ge),Vt*z,0,6.2832),S.fillStyle=ne,S.fill()},Lt=d?"#8b8379":u?"#a19c90":f?"#a3988a":c?"#77777b":h?"#6d6e69":l?"#96765f":"#8f5d3a",St=Yt=>{let ge=[];for(let Vt=-45;Vt<=45;Vt+=.5)ge.push(nn(g(Vt)-Yt,Vt));return ge};S.fillStyle=c?"#62743a":l?"#6f573b":"#23401f",S.fillRect(0,0,G,G),l&&!c&&S.clearRect(0,0,G,G);let Zt=Yt=>ft.filter(ge=>!ge.corner).map(ge=>{let Vt=Math.max(0,ge.o-Yt);return[ge.x+ge.nx*Vt,ge.y+ge.ny*Vt]});if(!(f||u||d))if(c){K([...Array.from({length:23},(ge,Vt)=>nn(212+Math.max(0,Vt*2-34)*1.2,Vt*1.6-46)),nn(330,-10),nn(360,-46)],"#97928b");let Yt=(ge,Vt,ne)=>[(ge*Vt+ge*ne)*Math.SQRT1_2,(Vt-ne)*Math.SQRT1_2];K([[0,0],...St(0)],"#5d7a33"),K([[0,0],Yt(-1,0,4),Yt(-1,42,17),Yt(-1,44,24),[-22,-16],[-14,-19],[12,-19],Yt(1,16,20),Yt(1,36,20),Yt(1,32,14),Yt(1,8,9)],Lt),S.strokeStyle=Lt,S.lineJoin="round",S.lineWidth=4*z,S.stroke()}else if(l){let Yt=(Ot,xe,Ie)=>[(Ot*xe+Ot*Ie)*Math.SQRT1_2,(xe-Ie)*Math.SQRT1_2],ge=h?{[-1]:[[200,5.5],[1,25.4]],1:[[200,25],[1,28]]}:{[-1]:[[200,7],[140,12],[75,18],[4,26]],1:[[200,7],[130,12],[68,18],[4,26]]},Vt=h?11:14,ne=-25;K([...St(-1),...ge[1].map(Ot=>Yt(1,...Ot)),[Vt,ne],[-Vt,ne],...ge[-1].reverse().map(Ot=>Yt(-1,...Ot))],"#4b6b2c"),K(h?[Yt(1,48,27.2),Yt(1,1,27.9),[Vt,ne],[-Vt,ne],Yt(-1,1,25.2),Yt(-1,51,20.2),[0,60]]:[Yt(1,68,17.8),Yt(1,4,25.8),[Vt,ne],[-Vt,ne],Yt(-1,4,25.8),Yt(-1,75,17.8),[0,60]],Lt),h&&gt(0,43,58,Lt)}else K([...St(-1),...Zt(-3)],Lt),K([[0,0],...Zt(7).filter((Yt,ge,Vt)=>ge&&ge<Vt.length-1)],"#356b26"),K([[0,0],...St(8)],"#356b26");if(f&&pp({poly:K,disc:gt,F3:(Yt,ge,Vt)=>[(Yt*ge+Yt*Vt)*Math.SQRT1_2,(ge-Vt)*Math.SQRT1_2],arcAt:St,g:S,pol:nn,dirt:Lt}),u)xp({poly:K,disc:gt,arcAt:St,g:S,P:it,k:z,fence:g,pol:nn});else if(d)vp({poly:K,disc:gt,F3:(Yt,ge,Vt)=>[(Yt*ge+Yt*Vt)*Math.SQRT1_2,(ge-Vt)*Math.SQRT1_2],g:S,P:it,k:z,pol:nn,fence:g});else{S.save(),K([[0,0],...St(l?0:8)]),S.clip(),l&&(S.globalAlpha=.28),S.translate(...it(0,0)),S.rotate(-Math.PI/4);for(let Yt=-40;Yt<40;Yt++)for(let ge of[0,1]){S.fillStyle=Yt&1?"rgba(255,255,190,.075)":"rgba(0,25,0,.10)";let Vt=9.5*z;ge?S.fillRect(Yt*Vt,-400*z,Vt,800*z):S.fillRect(-400*z,Yt*Vt,800*z,Vt)}S.restore()}S.save();{let Yt=1.7*Math.SQRT1_2,[ge,Vt]=nn(xt*2.4,45);K([[0,-1.7/Math.SQRT1_2],[-ge-Yt,Vt-Yt],[0,xt*3.6],[ge+Yt,Vt-Yt]])}S.clip(),f||u||d||(c?gt(0,46,50,Lt):h?gt(0,43,58,Lt):l?gt(0,50,59,Lt):gt(0,xt*.67,xt*1.055,Lt)),S.restore();let oe=4.4;if(!(f||u||d)){h||K([[0,oe*1.5],nn(xt-oe*.6,41.6),[0,xt*1.414-oe*1.1],nn(xt-oe*.6,-41.6)],c?"#4f7d2e":l?"#4f702f":"#3a7229"),gt(0,0,c||h?12:l?10:8.2,Lt),S.strokeStyle=Lt,S.lineWidth=3.4*z;for(let Yt of[-1,1])S.beginPath(),S.moveTo(...it(0,0)),S.lineTo(...it(...nn(xt,45*Yt))),S.stroke(),gt(Yt*14,-10,1.8,Lt);c&&K([[-3.4,41.6],[0,38.4],[3.4,41.6]],"#86868a"),h?(S.strokeStyle="rgba(240,238,230,.55)",S.lineWidth=.3*z,S.beginPath(),S.arc(...it(0,m),8*z,0,6.2832),S.stroke()):gt(0,m,l?5.6:4.4,c?"#8e8e93":l?"#9d7d66":"#96633f")}if(!(u||d))if(t.own){let Yt=[4.3,.33,3.3,6.4,.71],ge=Math.max(2.6,.34*z);S.strokeStyle="#f4f1e8",S.lineWidth=ge;for(let Vt of[-1,1])S.beginPath(),S.moveTo(...it(Vt*Yt[0],Yt[0])),S.lineTo(...it(...nn(g(45*Vt),45*Vt))),S.stroke(),S.strokeRect(...it(Vt>0?.71+Yt[1]:-.71-Yt[1]-Yt[2],Yt[4]+Yt[3]/2),Yt[2]*z,Yt[3]*z)}else{S.lineWidth=Math.max(2.4,.28*z),S.strokeStyle="#f4f1e8";for(let Yt of[-1,1])S.beginPath(),S.moveTo(...it(Yt*1.6,1.6)),S.lineTo(...it(...nn(g(45*Yt),45*Yt))),S.stroke(),S.lineWidth=1.7,S.strokeRect(...it(Yt>0?.7:-2.7,1.6),2*z,3.1*z),S.lineWidth=Math.max(2.4,.28*z)}let Be=S.getImageData(0,0,G,G),Ae=Be.data,ce=5;for(let Yt=0;Yt<Ae.length;Yt+=4){ce=ce*16807%2147483647;let ge=ce%100/100-.5,Vt=Ae[Yt]>Ae[Yt+1]?17:26;Ae[Yt]+=ge*Vt,Ae[Yt+1]+=ge*Vt,Ae[Yt+2]+=ge*Vt*.7}S.putImageData(Be,0,0);for(let Yt=0;Yt<260;Yt++){let[ge,Vt]=[Pt+r()*Tt,mt+r()*Tt],ne=(4+r()*16)*z,[Ot,xe]=it(ge,Vt),Ie=S.createRadialGradient(Ot,xe,0,Ot,xe,ne);Ie.addColorStop(0,r()<.5?"rgba(0,0,0,.05)":"rgba(255,240,170,.035)"),Ie.addColorStop(1,"rgba(0,0,0,0)"),S.fillStyle=Ie,S.fillRect(Ot-ne,xe-ne,2*ne,2*ne)}}),at=Zn(256,256,(S,G)=>{let z=S.createImageData(G,G);for(let it=0;it<z.data.length;it+=4){let K=90+r()*165;z.data[it]=z.data[it+1]=z.data[it+2]=K,z.data[it+3]=255}S.putImageData(z,0,0)});at.wrapS=at.wrapT=Rn,at.repeat.set(70,70),at.colorSpace=Vi;{let S=new Sn(Tt,Tt,24,24);S.rotateX(-Math.PI/2);let G=p(S,new $e({map:qt,bumpMap:at,bumpScale:1.1,roughness:.96}));G.position.copy(Re(Pt+Tt/2,mt+Tt/2)),l&&(G.material.transparent=!0,G.material.alphaTest=.5);let z=new is(1500,40);z.rotateX(-Math.PI/2),p(z,y(c?"#4b6a2c":l?"#6d5238":"#161d29",{roughness:1})).position.y=h?-23:c?-1.4:l?-12:-.6}{let S=p(new bn(4.4,28,10,0,7,0,1.2),y(f?"#b0a596":d?"#968e84":c?"#8e8e93":l?"#9d7d66":"#96633f",{bumpMap:at,bumpScale:1}),!1);S.scale.set(1,.09,1),S.position.copy(Re(0,m,h||u?-1:-.1)),p(new fn(1,.12,.3),y("#fff"),!1).position.copy(Re(0,m,h||u?.07:.42));for(let[z,it]of[nn(xt,45),[0,xt*1.414],nn(xt,-45)]){let K=p(new fn(.9,.22,.9),y("#fff",{roughness:.5}),!0);K.position.copy(Re(z,it,.12)),K.rotation.y=Math.PI/4,a.push(K)}p(new ze(.62,.62,.06,5),y("#fff"),!1).position.copy(Re(0,.2,.06))}let N=Zn(2048,512,(S,G,z)=>{S.fillStyle=o.wall,S.fillRect(0,0,G,z);for(let St=0;St<26;St++)for(let Zt=0;Zt<4;Zt++)S.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*.05})`,S.fillRect(St*G/26,Zt*z/4,G/26,z/4),S.strokeStyle="rgba(0,0,0,.35)",S.lineWidth=2,S.strokeRect(St*G/26,Zt*z/4,G/26,z/4);for(let St=0;St<500;St++){let Zt=r()*G,oe=z*.35+r()*z*.6;S.fillStyle=`rgba(${r()<.5?"10,20,14":"220,230,220"},${.06+r()*.16})`,S.beginPath(),S.arc(Zt,oe,1.5+r()*3,0,6.2832),S.fill()}let it=G*.26,K=G*.48,gt=z*.56,Lt=z*.38;S.fillStyle="#123524",S.fillRect(it,gt,K,Lt),S.strokeStyle="#d9e3da",S.lineWidth=3,S.strokeRect(it,gt,K,Lt),S.font="bold 40px Arial",S.textAlign="center",S.textBaseline="middle";for(let St=0;St<3;St++){S.fillStyle="#e8eee6",S.textAlign="left",S.fillText(["INNING","GUEST","HOME"][St],it+24,gt+Lt*(St+.5)/3+2),S.textAlign="center";for(let Zt=0;Zt<12;Zt++){let oe=it+254+Zt*58+(Zt>8?22:0),Be=gt+Lt*(St+.5)/3;S.fillStyle="#0b2417",S.fillRect(oe-25,Be-25,50,50),S.fillStyle=St?"#f4f6f0":"#f7c948",S.fillText(St?Zt<6?String([0,1,0,2,0,0,0,3,0,0,1,0][Zt+St*6-6]):Zt>8?String([[3,7,0],[4,8,1]][St-1][Zt-9]):"":Zt<9?String(Zt+1):"RHE"[Zt-9],oe,Be+2)}}S.font="bold 26px Arial",[["BALL",3,"#46e07c",2],["STRIKE",2,"#ff4a3a",1],["OUT",2,"#ff4a3a",1]].forEach(([St,Zt,oe,Be],Ae)=>{let ce=gt+Lt*(Ae+.5)/3;S.fillStyle="#e8eee6",S.textAlign="right",S.fillText(St,it-122,ce+2);for(let Yt=0;Yt<Zt;Yt++)S.fillStyle=Yt<Be?oe:"#0b2417",S.beginPath(),S.arc(it-98+Yt*32,ce,11,0,6.2832),S.fill()})}),k=Zn(512,128,(S,G,z)=>{S.fillStyle=o.wall,S.fillRect(0,0,G,z);for(let it=0;it<8;it++){let K=S.createLinearGradient(it*64,0,it*64+64,0);K.addColorStop(0,"rgba(0,0,0,.4)"),K.addColorStop(.12,"rgba(255,255,255,.09)"),K.addColorStop(.88,"rgba(0,0,0,.02)"),K.addColorStop(1,"rgba(0,0,0,.4)"),S.fillStyle=K,S.fillRect(it*64,0,64,z)}S.fillStyle=o.line,S.fillRect(0,0,G,9)});k.wrapS=Rn;let ot=t.boston?Zn(2048,256,(S,G,z)=>{S.fillStyle=o.wall,S.fillRect(0,0,G,z);for(let K=0;K<9;K++)S.fillStyle=`rgba(${K&1?"0,0,0":"255,255,255"},.03)`,S.fillRect(K*G/9,0,G/9,z),S.fillStyle="rgba(0,0,0,.28)",S.fillRect(K*G/9,0,2,z);S.fillStyle="rgba(255,255,255,.10)",S.fillRect(0,0,G,10),S.fillStyle="rgba(0,0,0,.18)",S.fillRect(0,10,G,4),S.fillRect(0,z-14,G,14);let it=(K,gt,Lt,St,Zt)=>{S.fillStyle="#16382b",S.fillRect(K-6,gt-6,Lt+12,St+12),S.fillStyle=Zt,S.fillRect(K,gt,Lt,St)};it(G*.47,z*.3,190,z*.7,"#24483a"),S.strokeStyle="rgba(0,0,0,.35)",S.lineWidth=3;for(let K=1;K<6;K++)S.beginPath(),S.moveTo(G*.47,z*(.3+K*.7/6)),S.lineTo(G*.47+190,z*(.3+K*.7/6)),S.stroke();it(G*.78,z*.24,150,z*.76,"#2b5a48"),S.fillStyle="rgba(0,0,0,.4)",S.fillRect(G*.78+74,z*.24,3,z*.76),S.fillStyle="#f2efe2",S.font="bold 74px Arial",S.textAlign="center",S.textBaseline="middle",S.fillText(String(Math.round(v[1].r*(t.size||1))),G*.045,z*.62),S.fillText(String(Math.round(v[2].r*(t.size||1))),G*.945,z*.62);for(let K=0;K<260;K++)S.fillStyle=`rgba(${r()<.5?"10,24,18":"225,235,228"},${.05+r()*.12})`,S.beginPath(),S.arc(r()*G,z*(.35+r()*.6),1.5+r()*2.5,0,6.2832),S.fill()}):null,F=(S,G,z,it,K=8)=>{S.fillStyle=it,S.fillRect(0,0,G,z);for(let gt=0,Lt=0;gt<z;gt+=K,Lt++)for(let St=Lt%2?-K*1.3:0;St<G;St+=K*2.6)S.fillStyle=`rgba(${r()<.5?"0,0,0":"255,220,190"},${r()*.16})`,S.fillRect(St+1,gt+1,K*2.6-2,K-2),S.fillStyle="rgba(30,20,15,.35)",S.fillRect(St,gt,K*2.6,1),S.fillRect(St,gt,1,K)},L=t.tex?Zn(512,256,(S,G,z)=>{if(F(S,G,z,"#8a4b38",14),t.tex==="ivy")for(let it=0;it<5200;it++){let K=r()*G,gt=r()**1.25*z;S.fillStyle=["#1f4d22","#2c6a2c","#3b7d35","#173c1b","#4c8f40"][Math.floor(r()*5)],S.globalAlpha=.85,S.beginPath(),S.ellipse(K,gt,3+r()*6,2+r()*4,r()*3,0,7),S.fill()}S.globalAlpha=1}):null;L&&(L.wrapS=Rn);let _=S=>L&&(t.tex==="ivy"||v[S].d>=17);if(l||v.slice(0,-1).forEach((S,G)=>{let z=v[G+1],[it,K]=nn(S.r,S.d),[gt,Lt]=nn(z.r,z.d),[St,Zt]=nn(S.r+1.1,S.d),[oe,Be]=nn(z.r+1.1,z.d),Ae=Math.hypot(gt-it,Lt-K),ce=G===t.tall,Yt=t.boston&&(G===1||G===2)?G:0;if(p(R([[Re(it,K,0),Re(gt,Lt,0),Re(gt,Lt,z.h0),Re(it,K,S.h1)]],()=>Yt===2?[.12,0,.42,1]:[0,0,ce||Yt?1:Ae/24,1]),new $e({map:ce?N:Yt?ot:_(G)?L:k,roughness:_(G)?.95:.72}),!0),p(R([[Re(it,K,S.h1),Re(gt,Lt,z.h0),Re(oe,Be,z.h0),Re(St,Zt,S.h1)]]),y(ce?"#a33428":Yt?"#5d9a80":o.line,{roughness:.6}),!1),Yt){let ge=(Vt,ne)=>{let[Ot,xe]=nn(Vt.r+1.1,Vt.d);return Re(Ot,xe,ne)};p(R([[ge(S,S.h1),ge(z,z.h0),ge(z,z.h0+1),ge(S,S.h1+1)]]),y("#3f8067",{side:Le}),!1)}}),!f&&!u&&!d)for(let[S,G]of[[v[0],-1],[v.at(-1),1]]){let[z,it]=nn(S.r,S.d),K=l?16:Math.max(24,S.h1+12);p(new ze(.28,.28,K,10),y("#ffcf33",{emissive:"#7a5600",emissiveIntensity:.5}),!0).position.copy(Re(z,it,K/2)),p(new Sn(1.4,K-9),new $e({color:"#ffcf33",transparent:!0,opacity:.45,side:Le}),!1).position.copy(Re(z-G*.9,it,K/2+4))}let A=[],M=[],P=[],C=A,W=[],V=[],H=0;function st(S,G,z=.86,it=C){for(let K=0;K<S.length-1;K++){let gt=S[K],Lt=S[K+1],St=(Ae,ce,Yt)=>Re(yn(Ae[0],Ae[2],ce),yn(Ae[1],Ae[3],ce),Yt),Zt=(Ae,ce)=>yn(Ae[4],Ae[5],ce/G);P.push([St(gt,0,gt[6]||0),St(Lt,0,Lt[6]||0),St(Lt,0,Lt[4]),St(gt,0,gt[4])]);for(let Ae=0;Ae<G;Ae++){let ce=Ae/G,Yt=(Ae+1)/G,ge=Zt(gt,Ae),Vt=Zt(Lt,Ae),ne=Zt(gt,Ae+1),Ot=Zt(Lt,Ae+1);it.push([St(gt,ce,ge),St(Lt,ce,Vt),St(Lt,Yt,Vt),St(gt,Yt,ge)],[St(gt,Yt,ge),St(Lt,Yt,Vt),St(Lt,Yt,Ot+H),St(gt,Yt,ne+H)]);let xe=St(gt,ce+.45/G,ge),Ie=St(Lt,ce+.45/G,Vt),Ue=Math.floor(xe.distanceTo(Ie)/.98);for(let Ze=0;Ze<Ue;Ze++){let rn=(Ze+.5)/Ue;r()<z&&(Ze+K*7)%21>1&&M.push(xe.clone().lerp(Ie,rn))}}for(let[Ae,ce]of[[gt,!K],[Lt,K===S.length-2]])if(ce){let Yt=Ae[4]>25?Ae[4]-3:0;P.push([St(Ae,0,Yt),St(Ae,1,Yt),St(Ae,1,Ae[5]+1.5),St(Ae,0,Ae[4]+1.5)])}let oe=Re(Lt[2],Lt[3],Lt[5]),Be=Re(gt[2],gt[3],gt[5]);gt[7]!==0&&P.push([Re(gt[2],gt[3],0),Be,oe,Re(Lt[2],Lt[3],0)])}}let X=[],tt=(S,G)=>(G||[]).some(([z,it])=>S>z&&S<it);if(v.slice(0,-1).forEach((S,G)=>{let z=v[G+1],it=t.seats[G];if(!it)return;if(tt((S.d+z.d)/2,t.berm)){let Lt=Math.max(S.h1,z.h0)-.6,St=(oe,Be,Ae)=>{let[ce,Yt]=nn(oe.r+Be,oe.d);return Re(ce,Yt,Ae)};X.push([St(S,1,Lt),St(z,1,Lt),St(z,42,Lt+13),St(S,42,Lt+13)],[St(S,42,Lt+13),St(z,42,Lt+13),St(z,70,-1),St(S,70,-1)]);let Zt=Math.round(St(S,20,0).distanceTo(St(z,20,0))*1.1);for(let oe=0;oe<Zt;oe++){let Be=r(),Ae=4+r()*34,ce=St(S,Ae,0).lerp(St(z,Ae,0),Be);ce.y=Lt-.5+Ae/42*13,M.push(ce)}return}let K=Math.max(1,Math.round((z.d-S.d)/9)),gt=[];for(let Lt=0;Lt<=K;Lt++){let St=Lt/K,[Zt,oe]=nn(S.r,S.d),[Be,Ae]=nn(z.r,z.d),ce=yn(Zt,Be,St),Yt=yn(oe,Ae,St),ge=Math.hypot(ce,Yt);gt.push([ce*(1+it[0]/ge),Yt*(1+it[0]/ge),ce*(1+it[1]/ge),Yt*(1+it[1]/ge),it[2],it[3]])}st(gt,Math.max(3,Math.round((it[1]-it[0])/3)))}),H=.65,!l){let S=!!t.boston,G=(Ot,xe)=>ft.map(Ie=>[Ie.x+Ie.nx*Ot(Ie),Ie.y+Ie.ny*Ot(Ie),Ie.x+Ie.nx*(Ot(Ie)+xe),Ie.y+Ie.ny*(Ot(Ie)+xe)]),z=ft.filter(Ot=>!Ot.corner),it=(Ot,xe,Ie)=>Re(Ot.x+Ot.nx*xe,Ot.y+Ot.ny*xe,Ie),K=(Ot,xe,Ie,Ue,Ze)=>Ot.slice(0,-1).map((rn,Ii)=>{let si=Ot[Ii+1];return[it(rn,rn.o+xe(rn),Ie),it(si,si.o+xe(si),Ie),it(si,si.o+Ue(si),Ze),it(rn,rn.o+Ue(rn),Ze)]}),gt=Ot=>36+10*Ot.u,Lt=Ot=>()=>Ot,St=(Ot,xe)=>G(Ie=>Ie.o+44*Ot,44*(xe-Ot)).map(Ie=>[...Ie,yn(2.4,23,Ot),yn(2.4,23,xe),Ot?yn(2.4,23,Ot)-.4:0]);S?(st(St(0,11/15),11,.88,W),st(St(11/15,1),4,.86,V)):st(St(0,1),15,.86),st(z.map(Ot=>{let xe=Ot.o+gt(Ot);return[Ot.x+Ot.nx*xe,Ot.y+Ot.ny*xe,Ot.x+Ot.nx*(xe+30),Ot.y+Ot.ny*(xe+30),31,48,26]}),9,.74,S?W:C);let Zt=y(S?"#1c4a36":o.roof,{side:Le,roughness:.7}),oe=Zn(1024,64,(Ot,xe,Ie)=>{Ot.fillStyle=S?"#16392b":"#1b2636",Ot.fillRect(0,0,xe,Ie);for(let Ue=0;Ue<16;Ue++){let Ze=Ot.createLinearGradient(0,0,0,Ie),rn=r()<.8;if(Ze.addColorStop(0,rn?"#e9b566":"#33475a"),Ze.addColorStop(1,rn?"#6d4a26":"#1b2836"),Ot.fillStyle=Ze,Ot.globalAlpha=.6+r()*.4,Ot.fillRect(Ue*64+4,8,56,Ie-16),rn){Ot.fillStyle="#1a1410",Ot.globalAlpha=.7;for(let Ii=0;Ii<3;Ii++)if(r()<.6){let si=Ue*64+12+r()*40;Ot.beginPath(),Ot.arc(si,34,4,0,6.2832),Ot.fill(),Ot.fillRect(si-6,38,12,22)}}}Ot.globalAlpha=1});oe.wrapS=Rn;let Be=new $e({map:oe,side:Le,roughness:.3,emissive:"#fff",emissiveMap:oe,emissiveIntensity:.45}),Ae=Ot=>gt(Ot)-.25;p(R(K(z,Ae,25.6,Ae,32.4)),Zt,!1),p(R(K(z,Ot=>gt(Ot)-.4,26.7,Ot=>gt(Ot)-.4,30),Ot=>[Ot/4,0,(Ot+1)/4,1]),Be,!1),p(R(K(ft,Lt(44.1),22,Lt(44.1),26)),Zt,!1);let ce=Ot=>gt(Ot)+9,Yt=Ot=>gt(Ot)+33;p(R(K(z,ce,62,Yt,59)),Zt,!1),p(R(K(z,ce,62,ce,64.4)),Zt,!1),p(R(K(z,ce,64.4,Yt,60.5)),Zt,!1),p(R(K(z,Ot=>gt(Ot)+30.4,47,Ot=>gt(Ot)+30.4,54)),Zt,!1);let ge=[];z.forEach((Ot,xe)=>{if(!(xe%2))for(let[Ie,Ue,Ze]of[[gt(Ot)+24,44,60.4],[40,0,27]])ge.push([it(Ot,Ot.o+Ie,(Ue+Ze)/2),.9,Ze-Ue,.9])});{let Ot=new jn(new fn(1,1,1),Zt,ge.length),xe=new We;ge.forEach(([Ie,Ue,Ze,rn],Ii)=>Ot.setMatrixAt(Ii,xe.compose(Ie,new Gn,new nt(Ue,Ze,rn)))),n.add(Ot)}let Vt=z.filter(Ot=>Ot.b>146&&Ot.b<214),ne=Ot=>gt(Ot)+13;p(R(K(Vt,ne,41.5,ne,45)),Zt,!1),p(R(K(Vt,ne,45,Ot=>ne(Ot)-1.6,54),Ot=>[Ot/8,0,(Ot+1)/8,1]),Be,!1),p(R(K(Vt,Ot=>ne(Ot)-1.7,54,Ot=>ne(Ot)-1.7,62.2)),Zt,!1);for(let Ot of[Vt[0],Vt.at(-1)])p(R([[it(Ot,Ot.o+ne(Ot),41),it(Ot,Ot.o+ne(Ot)+18,41),it(Ot,Ot.o+ne(Ot)+18,62),it(Ot,Ot.o+ne(Ot)-1.6,62)]]),Zt,!1);for(let Ot of[-1,1]){let xe=(Ot<0?v[0]:v.at(-1)).r,Ie=[.2,.27,.34,.41].map(Ue=>yt(Ot,Ue));p(R(K(Ie,Lt(-3),0,Lt(-3),3.1)),y("#0a0f14",{side:Le}),!1),p(R([...K(Ie,Lt(-3.4),3.1,Lt(2),3.9),...K(Ie,Lt(-3.4),2.5,Lt(-3.4),3.15)]),y(S?"#1f5a40":o.wall,{side:Le,roughness:.6}),!0);for(let Ue of[Ie[0],Ie[3]])p(R([[it(Ue,Ue.o-3.2,0),it(Ue,Ue.o+1,0),it(Ue,Ue.o+1,3.6),it(Ue,Ue.o-3.2,3.1)]]),Zt,!1)}}X.length&&p(R(X),y("#33601f",{side:Le,bumpMap:at,bumpScale:.6}),!1);for(let[S,G]of[[W,"#8e2430"],[V,"#23406b"]])S.length&&p(R(S),y(G,{side:Le,roughness:.8}),!0);A.length&&p(R(A),y(o.seat,{side:Le,roughness:.8}),!0),P.length&&p(R(P),y(t.boston?"#1f5a42":"#2b3a47",{side:Le}),!0);let Y=[],wt=new di(new nt(0,1,0),1e5),Mt=l?j_({S:n,V:Re,pol:nn,add:p,std:y,sheet:R,paper:Zn,rnd:r,spec:t,fence:g,people:M,blown:Y}):null,Ht={value:0},kt={value:0},te=S=>(S.onBeforeCompile=G=>{G.uniforms.hype=Ht,G.uniforms.clock=kt,G.vertexShader=`uniform float hype;uniform float clock;
`+G.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float ph=instanceMatrix[3].x*7.1+instanceMatrix[3].z*3.7;transformed.y+=max(0.,sin(clock*(8.+fract(ph)*3.)+ph))*hype*.8+sin(clock*1.3+ph)*.03;`)},S);for(let S=M.length-1;S>0;S--){let G=Math.floor(r()*(S+1));[M[S],M[G]]=[M[G],M[S]]}let lt=M.length,j=new ta([[.4,-.55],[.3,-.1],[.36,.3],[.24,.5],[0,.56]].map(S=>new me(...S)),7),U=new bn(.24,7,5),Dt=new We,Rt=new He,Bt=t.shirts||["#d8d3c7","#b03a32","#e9e9ea","#2c4668","#c89b63","#7c2a28","#4b6b4f","#1f2a3d","#9aa7b4"],_t=["#f0c8a4","#d9a37c","#a8734e","#7a4e33","#f3d2b5"],Ct=te(y("#fff")),Xt=te(y("#fff",{roughness:.7})),Jt=S=>{let G=new jn(j,Ct,S.length),z=new jn(U,Xt,S.length);return S.forEach((it,K)=>{let gt=.88+r()*.26,Lt=(l?1.5:1)*(t.grow||1),St=(l?2.5:1)*(t.grow||1),Zt=it.x+(r()-.5)*.3;Dt.makeScale(gt*Lt,gt*St,gt*Lt).setPosition(Zt,it.y+(l?1.5:.85)*gt,it.z),G.setMatrixAt(K,Dt),G.setColorAt(K,Rt.set(Bt[Math.floor(r()*Bt.length)]).multiplyScalar(.75+r()*.4)),Dt.makeScale(gt*Lt,gt*Lt,gt*Lt).setPosition(Zt,it.y+(l?3.15:1.62)*gt,it.z),z.setMatrixAt(K,Dt),z.setColorAt(K,Rt.set(_t[Math.floor(r()*5)]))}),G.receiveShadow=z.receiveShadow=!0,G.frustumCulled=z.frustumCulled=!1,n.add(G,z),{n:S.length,m:[G,z]}},D=[Jt(M.filter(S=>S.z<=60)),Jt(M.filter(S=>S.z>60))],w=Zn(128,128,(S,G)=>{let z=S.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,"rgba(255,250,230,1)"),z.addColorStop(.18,"rgba(255,244,214,.5)"),z.addColorStop(.5,"rgba(255,236,200,.12)"),z.addColorStop(1,"rgba(255,230,190,0)"),S.fillStyle=z,S.fillRect(0,0,G,G)}),J=[],It=[],Ut=y("#3b4756",{metalness:.5,roughness:.5});for(let[S,G,z]of l?t.night?ny(g):[]:[[-128,158,74],[-62,232,72],[74,246,74],[152,176,76],[-150,60,92],[150,60,92]]){if(!t.boston&&!l){let Ue=Math.atan2(S,G)/Ye;Math.abs(Ue)<45&&([S,G]=nn(g(Ue)+56,Ue))}let it=new Fn,K=l?2:6,gt=l?4:10,Lt=l?3.5:2.25,St=l?4.6:2.25,Zt=gt*Lt,oe=K*St;it.position.copy(Re(S,G,z)),it.lookAt(Re(0,70,0)),n.add(it),J.push([it,S,G]);for(let Ue=0;Ue<K;Ue++)for(let Ze=0;Ze<gt;Ze++){let rn=new On;rn.position.set((Ze-(gt-1)/2)*Lt,(Ue-(K-1)/2)*St,.75),it.add(rn),It.push(rn)}it.updateMatrixWorld(!0);let Be=[],Ae=(Ue,Ze,rn)=>it.localToWorld(new nt(Ue,Ze,rn)),ce=(Ue,Ze,rn,Ii=rn)=>{let si=Ze.clone().sub(Ue),Da=si.length(),mr=new We,po=new We().lookAt(Ue,Ze,Math.abs(si.y)>.95*Da?new nt(1,0,0):new nt(0,1,0));mr.compose(Ue.clone().add(Ze).multiplyScalar(.5),new Gn().setFromRotationMatrix(po),new nt(rn,Ii,Da)),Be.push(mr)};for(let Ue of it.children){let Ze=new We().compose(new nt(Ue.position.x,Ue.position.y,.15),new Gn,new nt(l?2.5:1.95,l?2.1:1.95,1.1));Be.push(Ze.premultiply(it.matrixWorld))}for(let Ue=0;Ue<K;Ue++){let Ze=(Ue-(K-1)/2)*St;ce(Ae(-Zt/2,Ze,-.7),Ae(Zt/2,Ze,-.7),l?.7:.4)}if(!l){for(let Ue of[-1,-.34,.34,1])ce(Ae(Ue*Zt/2,-oe/2,-.9),Ae(Ue*Zt/2,oe/2,-.9),.45);ce(Ae(-Zt/2,-oe/2-1.4,-.4),Ae(Zt/2,-oe/2-1.4,-.4),3,.35),ce(Ae(-Zt/2,-oe/2+1.4,-2),Ae(Zt/2,-oe/2+1.4,-2),.22)}let Yt=Math.hypot(S,70-G),ge=-S/Yt,Vt=(70-G)/Yt,ne=(Ue,Ze)=>Re(S-ge*2.7+Vt*Ue,G-Vt*2.7-ge*Ue,Ze),Ot=z+oe/2-1.2;if(l)ce(ne(0,-26),ne(0,Ot),1.15);else{for(let Ze of[-4.2,4.2])ce(ne(Ze,0),ne(Ze,Ot),1.15);for(let Ze=4,rn=0;Ze<z-12;Ze+=9,rn++)ce(ne(-4.2,Ze),ne(4.2,Ze),.5),ce(ne(rn%2?4.2:-4.2,Ze),ne(rn%2?-4.2:4.2,Ze+9),.45)}let xe=new jn(new fn(1,1,1),Ut,Be.length);Be.forEach((Ue,Ze)=>xe.setMatrixAt(Ze,Ue)),xe.frustumCulled=!1,n.add(xe),J.push([xe,S,G]);let Ie=new Ls(new Ms({map:w,blending:yi,depthWrite:!1,transparent:!0,opacity:.95,fog:!1}));Ie.scale.set(...t.night?[96,74,1]:[68,52,1]);{let Ue=Math.hypot(S,G-70);Ie.position.copy(Re(S-6.5*S/Ue,G-6.5*(G-70)/Ue,z))}n.add(Ie),J.push([Ie,S,G])}{let S=new jn(new is(l?.98:.86,12),new Je({color:new He(6,5.6,4.8),fog:!1}),Math.max(1,It.length));S.visible=It.length>0,S.frustumCulled=!1,It.forEach((G,z)=>S.setMatrixAt(z,G.matrixWorld)),n.add(S),J.bulbs=S}let ae=n.children.length;t.props&&$_({S:n,V:Re,pol:nn,add:p,std:y,sheet:R,paper:Zn,rnd:r,W:v,spec:t,fence:g,within:tt,bricks:F,steel:Ut,glow:w,clock:kt,mix:yn,blown:Y}),n.children.slice(ae).forEach(S=>S.traverse(G=>{if(!G.material||G===Q)return;let z=G.isInstancedMesh?(G.computeBoundingBox(),G.boundingBox):G.geometry?.boundingBox||(G.geometry?.computeBoundingBox?.(),G.geometry?.boundingBox);z&&z.max.y+G.position.y>24&&[].concat(G.material).forEach(it=>{it.clippingPlanes=[wt]})})),e.localClippingEnabled=!0;let re=n.children.length,vt=l?[]:K_({S:n,V:Re,pol:nn,add:p,std:y,paper:Zn,W:v,spec:t,fence:g,veil:wt});x.push(...n.children.slice(re)),t.day&&!l&&ey({S:n,V:Re,paper:Zn,props:n.children.slice(ae,re),sky:O,air:E,key:Q,side:B,back:dt,near:J,city:x,stars:I}),t.night&&iy({S:n,V:Re,paper:Zn,rnd:r,sky:O,air:E,key:Q,side:B,back:dt,glow:w,own:l});let Nt=document.createElement("canvas");Nt.width=768,Nt.height=c?548:320;let Qt=new Zr(Nt);Qt.colorSpace=Yn;function he(S,G){let z=Nt.getContext("2d");if(c)return bt(z);if(h||f)return Ft(z);if(l)return $(z,G);z.fillStyle="#050b18",z.fillRect(0,0,768,320),z.textAlign="center",z.fillStyle="#f5a623",z.font="400 92px 'Bebas Neue',Impact,sans-serif",z.fillText(S,384,112,700),z.fillStyle="#fff",z.font="400 170px 'Bebas Neue',Impact,sans-serif",z.fillText(G,384,280,700),z.fillStyle="rgba(0,0,0,.28)";for(let it=0;it<320;it+=4)z.fillRect(0,it,768,1.4);Qt.needsUpdate=!0}function $(S,G){S.fillStyle="#f4f5f2",S.fillRect(0,0,768,320),S.fillStyle="#1c3fa0",S.fillRect(12,84,744,224),S.textAlign="center",S.fillStyle="#1c3fa0",S.font="400 78px 'Bebas Neue',Impact,sans-serif",S.fillText(t.name||"HOME FIELD",384,70,720),S.fillStyle="#0a1330",S.fillRect(150,100,468,130),S.fillStyle="#ffb52e",S.font="400 132px 'Bebas Neue',Impact,sans-serif",S.fillText(G,384,214,440),S.fillStyle="#fff",S.font="400 38px 'Bebas Neue',Impact,sans-serif";for(let[z,it,K]of[["GUEST",82,128],["HOME",686,128],["INN",120,284],["BALL",300,284],["STRIKE",480,284],["OUT",660,284]])S.fillText(z,it,K);S.fillStyle="#0a1330",S.fillRect(48,142,68,84),S.fillRect(652,142,68,84),S.fillStyle="#ff5a3a",S.font="400 78px 'Bebas Neue',Impact,sans-serif",S.fillText("0",82,212),S.fillText("0",686,212),Qt.needsUpdate=!0}function Ft(S){let it=(gt,Lt,St,Zt)=>{S.fillStyle="#12151a",S.fillRect(gt,Lt,St,Zt)},K=(gt,Lt,St,Zt)=>{S.fillStyle="#f4f6f8",S.font=`bold ${Zt}px Arial,sans-serif`,S.fillText(gt,Lt,St)};S.fillStyle="#e9ecef",S.fillRect(0,0,768,320),S.fillStyle="#2446a4",S.fillRect(8,8,752,304),S.textAlign="center",S.textBaseline="alphabetic",K("HOME",150,66,58),K("GUEST",618,66,58),it(92,82,116,100),it(560,82,116,100),it(352,26,64,104),K("INN",384,178,46),K("BALL",150,244,40),K("STRIKE",384,244,40),K("OUT",618,244,40),it(96,260,108,32),it(346,260,76,32),it(580,260,76,32),Qt.needsUpdate=!0}function bt(S){let z=(K,gt,Lt,St)=>{S.fillStyle="#23282c",S.fillRect(K,gt,Lt,St),S.fillStyle="#1a0d10",S.fillRect(K+6,gt+6,Lt-12,St-12)},it=(K,gt,Lt,St)=>{S.fillStyle="#f3f5f6",S.font=`bold ${St}px Georgia,'Times New Roman',serif`,S.fillText(K,gt,Lt)};S.fillStyle="#f3f5f6",S.fillRect(0,0,768,548),S.fillStyle="#2c5bb0",S.fillRect(9,9,750,530),S.fillStyle="#f3f5f6",S.fillRect(9,262,750,9),S.fillRect(9,376,750,9),S.fillRect(272,270,7,108),S.fillRect(508,270,7,108),S.textAlign="center",S.textBaseline="alphabetic",it("HOME",134,62,58),it("INN",384,62,58),it("GUEST",634,62,58),z(24,74,220,168),z(328,74,112,168),z(524,74,220,168),it("BALL",141,318,46),it("STRIKE",393,318,46),it("OUT",634,318,46),z(42,326,198,44),z(326,326,134,44),z(566,326,136,44),z(26,428,66,60),it("HIT",154,476,46),it("ERROR",582,476,46),z(676,428,66,60),Qt.needsUpdate=!0}let Wt,$t=[0,1];if(c){let S=new Fn,G=(St,Zt)=>[(St+Zt)*Math.SQRT1_2,(St-Zt)*Math.SQRT1_2],[z,it]=G(128,25),K=-133*Ye,gt=Wt=new Oe(new Sn(12.4,8.85),new Je({map:Qt,fog:!1})),Lt=new Oe(new fn(12.7,9.1,.7),y("#26479a"));S.position.copy(Re(z,it,11.4)),S.rotation.y=K,gt.position.z=.4,Lt.castShadow=!0,S.add(Lt,gt);for(let St of[-3.4,3.4]){let Zt=new Oe(new fn(1.1,11.4,.8),y("#b9ab93"));Zt.position.set(St,-5.7,-.5),Zt.castShadow=!0,S.add(Zt)}n.add(S),S.updateMatrixWorld(!0)}else if(l){let S=h||f,G=new Fn,[z,it]=S?[-134.4,103.2]:[-101,73],K=S?.28:.3,gt=S?17:12;G.position.copy(Re(z,it,gt)),G.lookAt(S?Re(0,30,13):Re(8,6,9));let Lt=new Oe(new fn(52*K,22.3*K,.8),y("#83898d")),St=Wt=new Oe(new Sn(51,21.3),new Je({map:Qt,fog:!1}));St.scale.setScalar(K),St.position.z=.45,Lt.castShadow=!0,G.add(Lt,St),n.add(G),G.updateMatrixWorld(!0),(u||d)&&n.remove(G);for(let Zt of[-3.8,3.8]){let oe=new Oe(new fn(1.1,gt+1,.9),y(S?"#3b3a3c":"#6a5a48"));oe.position.set(Zt,-gt/2-(S?4:1),-.8),oe.castShadow=!0,G.add(oe)}}else{let[S,G]=nn(t.board?.[1]||262,t.board?.[0]??4),z=new Fn,it=t.board?.[2]||47;z.position.copy(Re(S,G,it)),z.lookAt(Re(0,0,32));let K=new Oe(new fn(54,24,2),y("#1a2433",{metalness:.3})),gt=Wt=new Oe(new Sn(51,21.3),new Je({map:Qt,toneMapped:!1,fog:!1}));gt.position.z=1.1,z.add(K,gt),n.add(z),z.updateMatrixWorld(!0);for(let Lt of[-18,18])p(new ze(.8,.8,it-11,8),Ut,!1).position.copy(Re(S+Lt,G+1,(it-11)/2-.5))}he("CAGE NIGHT","PLAY BALL");let se=[];function we(S){let G=JSON.stringify(S)+!!document.fonts?.check?.("20px 'Bebas Neue'");if(G!==se.key){se.forEach(z=>{n.remove(z.g),z.g.traverse(it=>{it.geometry?.dispose();for(let K of[].concat(it.material||[]))K.map?.dispose(),K.dispose()})}),se=[],se.key=G;for(let z of S){let it=z.id==="ramp",K=256,gt=Math.round(K*z.w/(it?16:z.tall)),Lt=Zn(Math.min(1024,gt),K,(ce,Yt,ge)=>{ce.fillStyle=it?"#b45309":"#1740a8",ce.fillRect(0,0,Yt,ge);let Vt=ce.createLinearGradient(0,0,0,ge);if(Vt.addColorStop(0,"rgba(255,255,255,.16)"),Vt.addColorStop(1,"rgba(0,0,0,.25)"),ce.fillStyle=Vt,ce.fillRect(0,0,Yt,ge),ce.strokeStyle="#fff",ce.lineWidth=14,ce.strokeRect(7,7,Yt-14,ge-14),it){ce.fillStyle="rgba(255,255,255,.9)";for(let Ot of[.62,.74,.86])ce.beginPath(),ce.moveTo(Yt*.3,ge*(Ot+.06)),ce.lineTo(Yt*.5,ge*(Ot-.03)),ce.lineTo(Yt*.7,ge*(Ot+.06)),ce.lineTo(Yt*.7,ge*(Ot+.02)),ce.lineTo(Yt*.5,ge*(Ot-.07)),ce.lineTo(Yt*.3,ge*(Ot+.02)),ce.fill()}let ne=Math.min(ge*(it?.5:.84),Yt*.52);ce.fillStyle="#fff",ce.font=`400 ${ne}px 'Bebas Neue',Impact,sans-serif`,ce.textAlign="center",ce.textBaseline="middle",ce.fillText(z.pts,Yt/2,ge*(it?.3:.5)+ne*.06,Yt-40)}),St=new Fn;St.position.copy(Re(z.x,z.y,0)),St.rotation.y=-z.deg*Ye;let Zt=new $e({map:Lt,roughness:.6,emissive:"#fff",emissiveMap:Lt,emissiveIntensity:.32}),oe=y("#1a2433"),Be=new Fn;St.add(Be);let Ae=(ce,Yt,ge,Vt,ne,Ot=Be)=>{let xe=new Oe(ce,Yt);return xe.position.set(ge,Vt,ne),xe.castShadow=xe.receiveShadow=!0,Ot.add(xe),xe};if(it){let ce=Math.atan2(z.tall,16),Yt=Ae(new fn(z.w,.4,16/Math.cos(ce)),[oe,oe,Zt,oe,oe,oe],0,z.tall/2,0);Yt.rotation.x=ce;let ge=new Us([new me(-8,0),new me(8,0),new me(8,z.tall)]),Vt=new Oe(new jo(ge,{depth:z.w-.4,bevelEnabled:!1}),oe);Vt.rotation.y=Math.PI/2,Vt.position.set(-z.w/2+.2,-.15,0),Vt.castShadow=!0,Be.add(Vt)}else{Be.position.y=z.up,Ae(new fn(z.w,z.tall,.5),[oe,oe,oe,oe,Zt,oe],0,z.tall/2,0);for(let ce of[-.36,.36])z.up&&Ae(new ze(.28,.28,z.up,8),Ut,ce*z.w,z.up/2,-.1,St)}n.add(St),se.push({id:z.id,g:St,tip:Be,lit:Zt,ramp:it,at:-1})}e.shadowMap.needsUpdate=!0}}let ee=null,Ge="";function Ne(S,G){let z=[S,G,!!document.fonts?.check?.("20px 'Bebas Neue'")].join();if(z===Ge||(Ge=z,ee&&(n.remove(ee),ee.traverse(Vt=>{Vt.geometry?.dispose();for(let ne of[].concat(Vt.material||[]))ne.map?.dispose(),ne.dispose()}),ee=null),e.shadowMap.needsUpdate=!0,!S))return;let it=ee=new Fn,K=4,gt=[],Lt=[],St=[],Zt=Vt=>S<g(Vt)-2,oe=(Vt,ne,Ot=0)=>Re(...nn(S+Ot,Vt),ne),Be=1.5;for(let Vt=-45;Vt<45-.01;Vt+=Be)!Zt(Vt)||!Zt(Vt+Be)||(gt.push([oe(Vt,.1),oe(Vt+Be,.1),oe(Vt+Be,K),oe(Vt,K)]),Lt.push([oe(Vt,K-.1,-.3),oe(Vt+Be,K-.1,-.3),oe(Vt+Be,K+.32,0),oe(Vt,K+.32,0)]));for(let Vt=-45;Vt<=45;Vt+=10/S/Ye)Zt(Vt)&&St.push(oe(Vt,K/2,.12));let Ae=Zn(256,128,(Vt,ne,Ot)=>{Vt.clearRect(0,0,ne,Ot),Vt.fillStyle="rgba(255,106,19,.45)",Vt.fillRect(0,0,ne,Ot),Vt.strokeStyle="rgba(255,122,40,.95)",Vt.lineWidth=5;for(let xe=0;xe<=ne;xe+=32)Vt.beginPath(),Vt.moveTo(xe,0),Vt.lineTo(xe,Ot),Vt.stroke();for(let xe=0;xe<=Ot;xe+=32)Vt.beginPath(),Vt.moveTo(0,xe),Vt.lineTo(ne,xe),Vt.stroke()});Ae.wrapS=Rn;let ce=(Vt,ne,Ot)=>{let xe=new Oe(Vt,ne);return xe.castShadow=!!Ot,it.add(xe),xe};if(!gt.length){n.add(it);return}ce(R(gt,Vt=>[Vt*.33,0,Vt*.33+.33,1]),new $e({map:Ae,transparent:!0,depthWrite:!1,side:Le,roughness:.9,emissive:"#ff6a13",emissiveIntensity:.3}),!0).renderOrder=1,ce(R(Lt),new $e({color:"#ffd21f",side:Le,roughness:.6,emissive:"#ffd21f",emissiveIntensity:.25}));let Yt=new jn(new ze(.11,.11,K+.5,6),y("#f4f4f4"),St.length),ge=new We;St.forEach((Vt,ne)=>Yt.setMatrixAt(ne,ge.makeTranslation(Vt.x,Vt.y,Vt.z))),it.add(Yt);for(let Vt of[-27,0,27])if(Zt(Vt-3)&&Zt(Vt+3)){let ne=Zn(256,96,(xe,Ie,Ue)=>{xe.fillStyle="#12306f",xe.fillRect(0,0,Ie,Ue),xe.strokeStyle="#ffd21f",xe.lineWidth=8,xe.strokeRect(4,4,Ie-8,Ue-8),xe.fillStyle="#fff",xe.font="400 88px 'Bebas Neue',Impact,sans-serif",xe.textAlign="center",xe.textBaseline="middle",xe.fillText(G,Ie/2,Ue/2+6)}),Ot=ce(new Sn(9.6,3.6),new $e({map:ne,side:Le,roughness:.7,emissive:"#fff",emissiveMap:ne,emissiveIntensity:.35}));Ot.position.copy(oe(Vt,2.1,-.35)),Ot.rotation.y=-Vt*Ye}n.add(it)}let ve=[],Fe=(S,G,z,it,K)=>{let gt=S.index?S.toNonIndexed():S;gt.translate(z,it,K),gt.deleteAttribute("uv");let Lt=new He(G),St=gt.attributes.position.count,Zt=new Float32Array(St*3);for(let oe=0;oe<St;oe++)Zt.set([Lt.r,Lt.g,Lt.b],oe*3);return gt.setAttribute("color",new wn(Zt,3)),gt},Mn=["#e2ae84","#c98f68","#8d5a3b","#f0c8a4","#d39c76","#6f452d","#f3d2b5","#a8734e","#dca986"],qn=["#5b3a22","#1c1512","#2a1a12","#c69a5b","#7a4a24","#14100d","#a5642f","#1c1512","#3b2618"],ws={},As=()=>ws.m||=new $e({vertexColors:!0,roughness:.75,emissive:"#fff",emissiveIntensity:.05}),ro=()=>ws.d||=new Je({color:"#000",transparent:!0,opacity:.35,depthWrite:!1}),q=new is(1,16).rotateX(-Math.PI/2);function Z({shirt:S,hat:G,skin:z,hair:it,long:K,glove:gt,helmet:Lt,pants:St="#dfe4ec"}){let Zt=(Ot,xe)=>Fe(new Ns(.17,1.3,3,6).rotateZ(Ot>0?.55:-.55).rotateX(-.5),xe?z:S,Ot,3.35,.3),oe=[Fe(new ze(.62,.52,1.9,10),S,0,3.35,0),Fe(new bn(.42,10,8),z,0,4.72,0),Fe(new ze(.54,.54,.16,10),G,0,2.42,0),Zt(.82),Zt(-.82),Fe(new bn(.2,7,5),z,1.2,2.72,.66)];Lt?oe.push(Fe(new bn(.52,12,8,0,7,0,1.75),G,0,4.78,0),Fe(new ze(.44,.44,.08,10),G,0,4.86,.34)):oe.push(Fe(new bn(.45,10,6,0,7,0,1.5),G,0,4.8,0),Fe(new ze(.42,.42,.07,10),G,0,4.86,.3)),it&&oe.push(Fe(new bn(.4,8,6),it,0,4.6,-.12)),K&&oe.push(Fe(new Ns(.17,.7,3,6),it,0,4.05,-.45)),gt?oe.push(Fe(new bn(.42,8,6),"#7a4a24",-1.15,2.75,.7)):oe.push(Fe(new bn(.2,7,5),z,-1.2,2.72,.66));let Be=Yc([Fe(new Ns(.24,1.6,3,7),St,0,-1.05,0),Fe(new Ns(.2,.5,3,6),G,0,-1.6,.02),Fe(new fn(.4,.26,.8),"#14181f",0,-2.2,.14)]),Ae=Yc(oe),ce=new Fn,Yt=new Fn,ge=new Oe(Ae,As()),Vt=[-.3,.3].map(Ot=>{let xe=new Oe(Be,As());return xe.position.set(Ot,2.35,0),xe}),ne=new Oe(q,ro());return ne.position.y=.1,ne.scale.setScalar(1.1),Yt.add(ge,...Vt),ce.add(Yt,ne),n.add(ce),{g:ce,up:Yt,l:Vt,own:[Ae,Be]}}let ct=S=>{n.remove(S.g),S.own.forEach(G=>G.dispose())},ht=1.45*(t.grow||1);function rt(S,G){let z=S.map(gt=>[gt.tall,gt.look].join()).join("/")+G;if(ve.key===z&&ve.length===S.length){ve.forEach((gt,Lt)=>{gt.home=S[Lt]});return}ve.forEach(ct),ve=[],ve.key=z;let[it,K]=G||["#e9edf4","#17305e"];for(let gt of S){let Lt=gt.look>=0,St=Z({shirt:it,hat:K,skin:Lt?Mn[gt.look%9]:"#c98f68",hair:Lt?qn[gt.look%9]:null,long:Lt&&[3,6,8].includes(gt.look),glove:!0,pants:G?"#eceff4":"#dfe4ec"}),Zt=ht*(gt.tall||58)/58,oe=gt.wide||1;St.g.scale.set(Zt*oe,Zt,Zt*oe),gt.name==="the catcher"&&St.g.scale.set(1.2*oe,.8*Zt/ht,1.2*oe),St.home=gt,ve.push(St)}}let Gt=(S,G,z,it,K,gt,Lt,St)=>{S.g.position.copy(Re(G,z,0));let Zt=Math.atan2(Math.sin(K-S.g.rotation.y),Math.cos(K-S.g.rotation.y));S.g.rotation.y+=Zt*.25;let oe=Math.sin(gt*15+Lt);S.l[0].rotation.x=it?oe*.85:-.22,S.l[1].rotation.x=it?-oe*.85:.1,S.up.position.y=it?Math.abs(oe)*.16:0,S.up.rotation.x=it?St:.1};function ie(S,G){ve.forEach((z,it)=>{let K=zt?.men?.[it];K?.b&&S>K.b.t0&&(K={x0:K.x1,y0:K.y1,...K.b});let gt=K?dn((S-K.t0)/Math.max(.01,K.t1-K.t0),0,1):0,Lt=K?yn(K.x0,K.x1,gt):z.home.x,St=K?yn(K.y0,K.y1,gt):z.home.y,Zt=!!K&&gt>0&&gt<1&&Math.hypot(K.x1-K.x0,K.y1-K.y0)>2,oe=Kt.visible?Kt.position:null;Gt(z,Lt,St,Zt,Zt?Math.atan2(K.x1-K.x0,-(K.y1-K.y0)):oe?Math.atan2(oe.x-Lt,oe.z+St):Math.atan2(-Lt,St),G,it,.2)})}let At=[];function Se(S,G=pn){S.forEach((z,it)=>{let K=z.kit.join();if(At[it]?.kit!==K){At[it]&&ct(At[it]);let gt=Z({shirt:z.kit[0],hat:z.kit[1],skin:"#d39c76",helmet:!0,pants:"#f4f6fa"});gt.kit=K,gt.g.scale.setScalar(ht),gt.g.position.copy(Re(z.x,z.y)),gt.g.rotation.y=Math.atan2(z.dx||0,-(z.dy||1)),At[it]=gt}At[it].g.visible=!0,Gt(At[it],z.x,z.y,z.go,z.go?Math.atan2(z.dx,-z.dy):Math.atan2(-z.x,z.y),G,it*2,.28)});for(let z=S.length;z<At.length;z++)At[z]&&(At[z].g.visible=!1)}let Kt=new Oe(new bn(1,20,14),new $e({color:"#fff",emissive:"#fff",emissiveIntensity:.45,fog:!1})),jt=new Ls(new Ms({map:w,blending:yi,depthWrite:!1,transparent:!0,opacity:.55,fog:!1})),_e=new Oe(new is(1,20).rotateX(-Math.PI/2),new Je({color:"#000",transparent:!0,opacity:.4,depthWrite:!1})),pe=new Oe(new ea(1.6,2.2,36).rotateX(-Math.PI/2),new Je({color:"#fff",transparent:!0,opacity:.9,depthWrite:!1,side:Le}));n.add(Kt,jt,_e,pe),Kt.visible=jt.visible=_e.visible=pe.visible=!1;let ue=!1,zt=null,be=[],de=null,T=null,ut=null,et=!1,pt=!1,Et=0,le=0,Me=3200,fe=new Float32Array(Me*3),ye=new Float32Array(Me*3),Pe=new Float32Array(Me*3),ke=new Float32Array(Me).fill(-9),tn=new hn;tn.setAttribute("position",new wn(fe,3)),tn.setAttribute("color",new wn(ye,3));let Ce=new ns(tn,new Bi({size:9.5,map:w,vertexColors:!0,transparent:!0,blending:yi,depthWrite:!1,toneMapped:!1,fog:!1}));Ce.frustumCulled=!1,Ce.visible=!1,n.add(Ce);let Qe=0,En=0,pn=0,_n=0;function Xn(S){let z=Math.atan2(en.x,-en.z)/Ye,[it,K]=nn(250+Math.random()*40,z+(Math.random()-.5)*30),gt=62+Math.random()*44,Lt=Rt.setHSL([.1,.6,0,.13,.45,.85][Math.floor(Math.random()*6)],1,.6),St=Re(it,K,gt);for(let Zt=0;Zt<190;Zt++){let oe=_n++%Me,Be=Math.random()*6.283,Ae=Math.random()*2-1,ce=(26+(Zt%3===0?9:0))*(.8+Math.random()*.3),Yt=Math.sqrt(1-Ae*Ae);fe.set([St.x,St.y,St.z],oe*3),Pe.set([Math.cos(Be)*Yt*ce,Ae*ce,Math.sin(Be)*Yt*ce],oe*3),ye.set([Lt.r*1.5+.08,Lt.g*1.5+.08,Lt.b*1.5+.08],oe*3),ke[oe]=S}}let De=90,Bn=new Float32Array(De*3).fill(-999),an=new Float32Array(De*3),Xi=new Float32Array(De*3),Un=new hn;Un.setAttribute("position",new wn(Bn,3)),Un.setAttribute("color",new wn(Xi,3));let vi=new ns(Un,new Bi({size:3.4,vertexColors:!0,fog:!1}));vi.frustumCulled=!1,vi.visible=!1,n.add(vi);let hi=!1;function us(S){hi=vi.visible=!0;for(let G=0;G<De;G++){Bn.set([S.x+(Math.random()-.5)*16,S.y+(Math.random()-.5)*14,S.z+(Math.random()-.5)*16],G*3),an.set([(Math.random()-.5)*26,Math.random()*16-3,(Math.random()-.5)*26],G*3);let z=Rt.set(["#6f8f45","#4d6e33","#8fa85a","#7a5a38"][G%4]);Xi.set([z.r,z.g,z.b],G*3)}Un.attributes.color.needsUpdate=!0}let ln=Re(0,-62,31),In=Re(0,105,15),cn=ln.clone(),en=In.clone(),vn=new nt,kn=new nt,qi=0,Es=0,Ou=0,oo=40,ao=1,lo=null,$c=0,Ra=1,fs=0,Zs=0,Bu=new nt;function zu(S){let G=1-Math.exp(-S*2.6);ao+=((Yi&&!je?Kc():zt&&co?et?1.04:je?1.2:1.24:!zt&&l&&!et?ve.length?1.2:1.3:!zt&&ve.length&&!et?1.16:1)-ao)*G,lo+=($c-lo)*G,s.fov=Math.min(104,oo*ao),s.setViewOffset(qi,Es,0,lo*Es,qi,Es),s.updateProjectionMatrix(),Ce.material.size=3.9/Math.tan(s.fov*Ye/2)}let co=!1,je=null,dr=420,Js=new Float32Array(dr*3).fill(-999),Ca=new Float32Array(dr*3),ho=new Float32Array(dr*3),Ia=new Float32Array(dr).fill(-9),uo=new hn;uo.setAttribute("position",new wn(Js,3)),uo.setAttribute("color",new wn(ho,3));let ds=new ns(uo,new Bi({size:4,map:w,vertexColors:!0,transparent:!0,blending:yi,depthWrite:!1,toneMapped:!1,fog:!1}));ds.frustumCulled=!1,ds.renderOrder=9,ds.visible=!1,n.add(ds);let Tp=0,Pa=0;function wp(S,G,z,it){if(G<1&&G*zt.pts.length<(zt.at||1e9)){Pa+=it*230;let K=new nt;for(;Pa>=1;){Pa--;let gt=Tp++%dr,Lt=Math.min(G,Math.random()*(gt%2?.7:.14)/zt.secs),St=.8+Lt*6;de.getPoint(Math.max(0,G-Lt),K),!(mn.low&&!mn.back&&!je&&K.distanceTo(cn)<26)&&(Js.set([K.x+(Math.random()-.5)*St,K.y+(Math.random()-.5)*St,K.z+(Math.random()-.5)*St],gt*3),Ca.set([(Math.random()-.5)*5,4+Math.random()*9,(Math.random()-.5)*5],gt*3),ho.set([1,.42+Math.random()*.3,.06],gt*3),Ia[gt]=z)}}for(let K=0;K<dr;K++){let gt=z-Ia[K],Lt=K*3;if(gt>.85||gt<-.05){Js[Lt+1]=-999;continue}Js[Lt]+=Ca[Lt]*it,Js[Lt+1]+=Ca[Lt+1]*it,Js[Lt+2]+=Ca[Lt+2]*it,ho[Lt]*=Math.exp(-it*2.2),ho[Lt+1]*=Math.exp(-it*4.6),ho[Lt+2]*=Math.exp(-it*7)}ds.material.size=dn(S.distanceTo(s.position)*.055,3.5,14),uo.attributes.position.needsUpdate=uo.attributes.color.needsUpdate=!0}let ku=[[.24,1,"#ffb020"],[.72,.3,"#ff7a1a"]],Gu=[[.3,1,"#ffc22e"],[.7,.8,"#ff2a08",1],[1.5,.32,"#ff2200",1]];function Vu(S){be.forEach(G=>{n.remove(G),G.geometry.dispose()}),be=[];for(let[G,z,it,K]of zt.hot?[...Gu,...zt.at?ku:[]]:ku){let gt=G*S,Lt=new Oe(new ir(T,160,gt,7),new Je({color:it,transparent:z<1,opacity:z,depthWrite:z===1,blending:z<1&&!K?yi:bs,toneMapped:!1,fog:!1}));K?Lt.renderOrder=G>1?6:7:zt.hot&&(Lt.renderOrder=8),Lt.geometry.setDrawRange(0,0),Lt.userData.after=zt.hot&&!Gu.some(St=>St[2]===it),G>1&&(Lt.userData.wide=z),be.push(Lt),n.add(Lt)}}let Hu=4.4,Ap=2.6,Wu=S=>!!S&&S.call==="over"&&S.pts.length>20,Xu=Math.max(0,...t.seats.map(S=>S?(S[3]-29.6)*1.9:0));function Ep(){let S=zt.pts.filter((ce,Yt)=>Yt%8===0||Yt===zt.pts.length-1).map(ce=>Re(...ce)),G=S.at(-1),z=G.x<=0?1:-1,[it,K]=nn((z<0?v[0]:v.at(-1)).r,45*z),gt=Re(it,K),Lt=Re(G.x/2,-G.z/2),St=gt.clone().sub(Lt).setY(0).normalize().multiplyScalar(.45).addScaledVector(gt.clone().normalize(),.55).normalize(),Zt=new nt,oe=oo*(et?1.04:1.2)*Ye/2,Be=Math.atan(Math.tan(oe)*qi/Es),Ae=null;for(let ce=26;ce<=170;ce+=8){Zt.copy(gt).addScaledVector(St,ce),Zt.y=33+ce*.235+Xu;let Yt=[...S,...et?[]:[Re(0,-40)]].map(rn=>Math.atan2((rn.x-Zt.x)*St.z-(rn.z-Zt.z)*St.x,-(rn.x-Zt.x)*St.x-(rn.z-Zt.z)*St.z)),ge=S.map(rn=>Math.atan2(rn.y-Zt.y,Math.hypot(rn.x-Zt.x,rn.z-Zt.z))),Vt=Math.min(...Yt),ne=Math.max(...Yt),Ot=Math.min(...ge),xe=Math.max(...ge),Ie=(Vt+ne)/2,Ue=(Ot+xe)/2,Ze=new nt(-St.x*Math.cos(Ie)+St.z*Math.sin(Ie),0,-St.z*Math.cos(Ie)-St.x*Math.sin(Ie));if(Ae={E:Zt.clone(),A:Zt.clone().addScaledVector(Ze,150).setY(Zt.y+Math.tan(Ue)*150),mid:Lt},(ne-Vt)/2<Be*.88&&(xe-Ot)/2<oe*.74)break}return Ae}let Yi=null,La=null,qu=!1;function Yu(S){if(S!==qu){if(qu=S,!La){La=[];let G=new mi;for(let z of n.children)z.isLight||z.isSprite||z.isPoints||z===Kt||z===jt||z===_e||z===pe||(G.setFromObject(z),!G.isEmpty()&&G.min.z>2.5&&G.max.y>.8&&G.min.z<140&&La.push(z))}for(let G of La)S?(G.userData.was=G.visible,G.visible=!1):G.visible=G.userData.was}}let Kc=()=>et?.74:1.7,Zu=(S,G)=>Math.atan2(S,G)/Ye;function Rp(){let S=zt.pts.length,G=zt.cut<1/0?S-1:zt.hit??S-1,z=zt.pts.filter((ce,Yt)=>Yt%8===0||Yt===G||Yt===S-1).map(ce=>Re(...ce)),[it,K]=zt.pts[G],gt=dn(Zu(it,K),-60,60),Lt=gt===0?-14:-Math.sign(gt)*16,St=(gt*.62+Lt)*Ye,Zt=[...z,Re(0,-1.5,0),Re(...nn(46,gt*.5),0)],oe=oo*Kc()*Ye/2,Be=Math.atan(Math.tan(oe)*qi/Es),Ae=null;for(let ce=17;ce<=260;ce+=3+ce*.03){let Yt=9+Math.min(ce,100)*.5,ge=Re(-Math.sin(St)*ce,-Math.cos(St)*ce,Yt),Vt=Zt.map(Jn=>Jn.clone().sub(ge)),ne=0,Ot=0,xe,Ie=!1,Ue=Zu(Vt.reduce((Jn,Pi)=>Jn+Pi.x/Pi.length(),0),-Vt.reduce((Jn,Pi)=>Jn+Pi.z/Pi.length(),0))*Ye,Ze=Jn=>{let Pi=Math.atan2(Jn.x,-Jn.z)-Ue;return Math.atan2(Math.sin(Pi),Math.cos(Pi))},rn=Vt.map(Ze),Ii=Vt.map(Jn=>Math.atan2(Jn.y,Math.hypot(Jn.x,Jn.z)));ne=Ue+(Math.min(...rn)+Math.max(...rn))/2,Ot=(Math.min(...Ii)+Math.max(...Ii))/2,xe=new nt(Math.sin(ne)*Math.cos(Ot),Math.sin(Ot),-Math.cos(ne)*Math.cos(Ot));let si=new nt(Math.cos(ne),0,Math.sin(ne)),Da=si.clone().cross(xe),mr=0,po=0;for(let Jn of Vt){let Pi=Math.max(1,Jn.dot(xe));mr=Math.max(mr,Math.abs(Jn.dot(si))/Pi),po=Math.max(po,Math.abs(Jn.dot(Da))/Pi)}if(Ie=mr<Math.tan(Be)*.8&&po<Math.tan(oe)*Ra*.8,Ae={E:ge,A:ge.clone().addScaledVector(xe,100),k:ce},Ie)break}return Ae}let fo=l?0:null;function Cp(){if(fo===je)return;if(fo==="all")for(let z of Ju.splice(0))z.visible=!0;fo=je,Mt&&Mt(je);for(let z of vt)z.visible=!(je&&je.E.x<0);if(je){let z=je.A.clone().sub(je.E).setY(0).normalize();wt.setFromNormalAndCoplanarPoint(z,je.E.clone().addScaledVector(z,125))}else wt.set(new nt(0,1,0),1e5);let S=J.map(([z,it,K])=>{let gt=!!je&&Math.hypot(it-je.E.x,-K-je.E.z)<(l?175:105);return z.visible=!gt,gt}),G=new We().makeScale(0,0,0);It.forEach((z,it)=>J.bulbs.setMatrixAt(it,S[J.findIndex(K=>K[0]===z.parent)]?G:z.matrixWorld)),J.bulbs.instanceMatrix.needsUpdate=!0}let pr={from:-19,to:-66,r:232,h:l?74:66},Ju=[],$u=S=>{let G=(pr.from+(pr.to-pr.from)*S)*Ye;return{E:Re(Math.cos(G)*pr.r,80-Math.sin(G)*pr.r,pr.h+Xu*.7+S*6),A:Re(0,88-S*14,10)}};function Ip(){if(fo==="all")return;fo="all";let S=[0,.2,.4,.6,.8,1].map($u);Mt?.all(S);for(let it of vt)it.visible=!1;if(!l){let it=new mi,K=new nt,gt=new nt;for(let Lt of n.children){if(!Lt.visible||Lt.isInstancedMesh||Lt.isLight||Lt.isSprite||(it.setFromObject(Lt),it.isEmpty()))continue;it.getCenter(K),it.getSize(gt);let St=Math.atan2(K.x,-K.z)/Ye;Math.max(gt.x,gt.z)<80&&it.max.y>24&&Math.hypot(K.x,K.z)>165&&Math.hypot(K.x,K.z)<330&&St>-32&&St<75&&(Lt.visible=!1,Ju.push(Lt))}}let G=J.map(([it,K,gt])=>{let Lt=S.some(St=>Math.hypot(K-St.E.x,-gt-St.E.z)<125);return it.visible=!Lt,Lt}),z=new We().makeScale(0,0,0);It.forEach((it,K)=>J.bulbs.setMatrixAt(K,G[J.findIndex(gt=>gt[0]===it.parent)]?z:it.matrixWorld)),J.bulbs.instanceMatrix.needsUpdate=!0}let mn={bags(S){[nn(S,45),[0,S*1.414],nn(S,-45)].forEach(([G,z],it)=>a[it]?.position.copy(Re(G,z,.12)))},targets:we,fence:Ne,men:rt,runners:Se,crowd(S){for(let G of D)for(let z of G.m)z.count=Math.round(G.n*S);Mt?.thin?.(S)},renderer:e,scene:n,camera:s,count:()=>({people:lt,tris:e.info.render.triangles,calls:e.info.render.calls}),ballAt(){let S=Kt.position.clone().project(s);return[(S.x+1)/2,(1-S.y)/2]},size(S,G,z=1,it){(S!==qi||G!==Es||z!==Ou)&&(e.setPixelRatio(z),e.setSize(S,G,!1),e.shadowMap.needsUpdate=!0),qi=S,Es=G,Ou=z,s.aspect=S/G;let K=it||{y:0,h:G};$t=[K.left??0,K.right??1],s.fov=oo=dn(2*Math.atan(Math.tan(23.5*Ye)*(G/S)*(S/G<1?1.35:1.16))/Ye,24,100),et=S/G<1,Ra=K.h/G,$c=(G/2-(K.y+K.h/2))*.92/G,lo===null&&(lo=$c),zu(0)},play(S,G){if(zt=S,be.forEach(St=>{n.remove(St),St.geometry.dispose()}),be=[],Ht.value=0,Qe=0,En=0,fs=Zs=0,je=null,Yu(!1),Yi=null,b.value=1,pe.visible=!1,Ce.visible=ds.visible=!1,Ia.fill(-9),Js.fill(-999),Pa=0,ke.fill(-9),fe.fill(-999),cn.copy(ln),en.copy(In),Kt.visible=jt.visible=_e.visible=!!S,ue=!1,hi=vi.visible=!1,se.forEach(St=>{St.at=-1,St.tip.rotation.x=0,St.lit.emissiveIntensity=.32,St.lit.emissive.set("#fff")}),he("CAGE NIGHT",G||"PLAY BALL"),!S||S.pts.length<3){zt=null;return}let z=Math.max(1,Math.floor(S.pts.length/220)),it=S.pts.filter((St,Zt)=>Zt%z===0||Zt===S.pts.length-1).map(St=>Re(St[0],St[1],Math.max(.35,St[2]))),K=St=>{let Zt=new Ss(St);return Zt.getPointAt=(oe,Be)=>Zt.getPoint(oe,Be),Zt.getTangentAt=(oe,Be)=>Zt.getTangent(oe,Be),Zt};de=K(it);let gt=[it[0]];ut=[0];for(let St=1;St<it.length;St++)it[St].distanceTo(gt.at(-1))>.02&&gt.push(it[St]),ut.push(gt.length-1);pt=!0;{let St=Math.min(8,it.length-1),Zt=it[St],oe=Math.hypot(Zt.x-it[0].x,Zt.z-it[0].z)||.01;le=dn((Math.atan2(Zt.y-it[0].y,oe)/Ye-34)/16,0,1)}T=gt.length===it.length||gt.length<4?de:K(gt),T===de&&(ut=null);let Lt=it.findIndex(St=>Math.hypot(St.x,St.z)>28);Lt<0&&(Lt=it.length-1),Et=ut?ut[Lt]/ut.at(-1):Lt/it.length,Vu(1)},again:S=>Wu(S)&&!mn.calm?S.secs+Hu:1/0,length:S=>S.secs+(Wu(S)&&!mn.calm?Hu+S.secs+Ap:0),frame(S,G,z=G){let it=dn(z-pn,0,.1);pn=z,kt.value=z%1e3;for(let K of Y)K(it);if(zt&&G>=mn.again(zt)&&(G-=mn.again(zt),S=Math.min(1,G/zt.secs),je||(je=Ep(),hi=vi.visible=!1,Vu(2.6),Ia.fill(-9),Ce.visible=!1,ke.fill(-9),Qe=99,b.value=.8,fs=Zs=0,et||(ao=1.2))),zt){let K=dn(S,.004,1),gt=de.getPoint(K),Lt=gt.distanceTo(s.position),St=!mn.low||mn.back||je||mn.calm?0:42*Math.round(160*Et*(1-Ci(dn((G-.55)/.8,0,1)))),Zt=ne=>Math.ceil((ut?ut[Math.round(ne*(ut.length-1))]/ut.at(-1):ne)*160)*42,oe=Zt(K),Be=zt.hot&&zt.at?Math.min(oe,Zt(Math.min(1,zt.at/zt.pts.length))):oe;be.forEach(ne=>{ne.userData.wide&&(ne.material.opacity=ne.userData.wide*(mn.low&&!mn.back&&!je&&!mn.calm?Ci(dn((G-1.1)/1.2,0,1)):1));let Ot=Math.max(St,ne.userData.after?Be:0);ne.geometry.setDrawRange(Ot,Math.max(0,(ne.userData.after?oe:Be)-Ot))}),Kt.position.copy(gt),Kt.scale.setScalar(dn(Lt*(mn.back&&!je?.0088:mn.low&&!je?.0085:.0062),mn.low&&!mn.back&&!je?.3:.5,je?2.3:1.6)),jt.position.copy(gt),jt.scale.setScalar(mn.low&&!mn.back&&!je&&Lt<66?Math.max(.6,Lt*.06):dn(Lt*.06,4,15));let Ae=zt.cut<1/0&&K*zt.pts.length>zt.cut;_e.visible=!Ae&&gt.y>.5,_e.position.set(gt.x,.12,gt.z),_e.scale.setScalar(1+gt.y*.012),zt.hot&&(ds.visible=G<zt.secs+1.2,ds.visible&&wp(gt,S,G,it));for(let ne of je?[]:zt.marks||[])if(K*zt.pts.length>ne.i){let Ot=se.find(Ie=>Ie.id===ne.id);if(!Ot)continue;Ot.at<0&&(Ot.at=G,Ht.value=Math.max(Ht.value,.7));let xe=G-Ot.at;Ot.lit.emissive.set("#ffc24a"),Ot.lit.emissiveIntensity=1.2+.8*Math.max(0,Math.sin(xe*14))*Math.exp(-xe*1.2),Ot.ramp||(Ot.tip.rotation.x=-.85*(1-Math.exp(-xe*5)*Math.cos(xe*9)))}let ce=Ci(Math.min(1,K*1.25)),Yt=zt.call==="over"?1:.8;if(vn.copy(ln).lerp(Re(gt.x*.3,-gt.z*.24-40,20+gt.y*.07),ce*Yt),kn.copy(In).lerp(gt,(et?.3:.42)*ce),kn.x=gt.x*(et?.28:.72)*ce,zt.call==="over"&&S>=1){let ne=Ci(dn((G-zt.secs)/1.6,0,1));vn.lerp(Re(gt.x*.16,-57,24),ne),kn.lerp(Re(gt.x*(et?.55:.62),130,et?24:36),ne)}if(S>=1){let ne=zt.call==="over"?0:Ci(dn((G-zt.secs)/3,0,1));vn.lerp(Re(gt.x*.12,-52,26),ne*.7),kn.lerp(In,ne*.55),pe.visible=zt.call!=="over"||gt.y<1,pe.position.set(gt.x,Math.max(.2,gt.y-.3),gt.z),pe.scale.setScalar(1+.25*Math.sin(G*5))}if(zt.ump&&!je){let ne=Ci(dn((G-zt.ump.at+1.5)/1.1,0,1))*(1-Ci(dn((G-zt.ump.at-1.9)/1.2,0,1))),[Ot,xe]=nn(xt,45);vn.lerp(l?Re(Ot*.2,xe*.2-15,14):Re(Ot*(et?.7:.52),xe*.2-26,15),ne),kn.lerp(Re(Ot,xe,4),ne)}if(mn.back&&!je)Yi||=Rp(),pt&&(pt=!1,cn.copy(Yi.E),en.copy(Yi.A),ao=Kc()),vn.copy(Yi.E),kn.copy(Yi.A),fs=Zs=0;else if(mn.low&&!mn.back&&!je&&!mn.calm){let ne=Ci(dn((G-.35+.15*le)/(1.5-.7*le),0,1)),Ot=Re(-.6+gt.x*.1*ne,2.6-(18+5*le)*ne,5.1+(15+15*le)*ne),xe=Re(gt.x*(.5+.1*ne),70+30*ne,6+Math.min(14,gt.y*.35)),Ie=zt.ump?1-Ci(dn((G-zt.ump.at+1.5)/1.1,0,1)):zt.call==="over"?1-Ci(dn((G-zt.secs+.8)/1.4,0,1)):1;pt&&(pt=!1,cn.copy(Ot),en.copy(xe),fs=Zs=0),vn.lerp(Ot,Ie),kn.lerp(xe,Ie)}if(je?(cn.copy(je.E).lerp(je.mid,.05*Ci(dn(G/(zt.secs+2),0,1))),cn.y=je.E.y,en.copy(je.A)):(cn.lerp(vn,1-Math.exp(-it*3.2)),en.lerp(kn,1-Math.exp(-it*4))),mn.low&&!mn.back&&!je&&!mn.calm)for(let ne of At)ne&&Math.hypot(ne.g.position.x-cn.x,ne.g.position.z-cn.z)<11&&cn.y<13&&(ne.g.visible=!1);let ge=zt.call==="over",Vt=S>=1;if(co=!!je||!Vt&&!mn.calm&&G>0,ge&&Vt&&!mn.calm&&!je&&(b.value=Math.max(.28,b.value-it*.9)),Ht.value=ge&&Ae&&!mn.calm?Math.min(1,Ht.value+it*1.6):Math.max(0,Ht.value-it*.2),zt.leaf>=0&&!hi&&K*zt.pts.length>zt.leaf&&us(gt),vi.visible){for(let ne=0;ne<De;ne++){for(let Ot of[0,2])an[ne*3+Ot]*=Math.exp(-it*1.8),Bn[ne*3+Ot]+=(an[ne*3+Ot]+Math.sin(z*5+ne)*3)*it;an[ne*3+1]=Math.max(-13,an[ne*3+1]-30*it),Bn[ne*3+1]=Math.max(.2,Bn[ne*3+1]+an[ne*3+1]*it)}Un.attributes.position.needsUpdate=!0}ge&&Ae&&!ue&&(ue=!0,he("WAY BACK","GONE!")),ge&&Vt&&!mn.calm&&!je&&(Ce.visible=!0,(G>En||!Qe)&&(Qe<18&&Xn(G),Qe++,En=G+(Qe<5?.1:.22)+Math.random()*.18))}else ve.length?(co=!1,cn.set(Math.sin(z*.12)*7,(c||h||f||u||d?47:l?54:37)+Math.sin(z*.09)*2,c||h||f||u||d?106:l?124:76),en.copy(Re(0,l?66:70,5))):(co=!1,cn.set(Math.sin(z*.12)*16,31+Math.sin(z*.09)*3,62),en.copy(In));if(Ce.visible){for(let K=0;K<Me;K++){let gt=G-ke[K];if(gt>2.2||gt<-.05){fe[K*3+1]=-999;continue}let Lt=Math.exp(-it*1.5);for(let Zt=0;Zt<3;Zt++)Pe[K*3+Zt]*=Lt,fe[K*3+Zt]+=Pe[K*3+Zt]*it;Pe[K*3+1]-=9*it;let St=Math.exp(-it*(gt>1.2?2.6:.35));ye[K*3]*=St,ye[K*3+1]*=St,ye[K*3+2]*=St}tn.attributes.position.needsUpdate=tn.attributes.color.needsUpdate=!0}ve.length&&ie(zt?Math.min(G,zt.secs):0,z),zu(it),Yu(!!Yi&&!je);for(let K of D[1].m)K.visible=!!je;Cp();{let K=Vt=>Math.hypot(Vt.x-cn.x,Vt.z-cn.z),gt=Vt=>Math.atan2(Vt.y-cn.y,K(Vt)),Lt=Vt=>Math.atan2(Vt.x-cn.x,cn.z-Vt.z),St=s.fov*Ye/2,Zt=Math.atan(Math.tan(St)*qi/Es),oe=0,Be=0,Ae=mn.low&&!mn.back&&!je&&zt&&Kt.position.distanceTo(cn)<34;if(zt&&!Ae&&!(Yi&&!je)){let Vt=Kt.position,ne=gt(Vt)-gt(en),Ot=Lt(Vt)-Lt(en),xe=St*Ra*(je?.86:.7),Ie=Zt*(je?.9:et?.6:.72);oe=dn(0,ne-xe,ne+xe),Be=Ot>Ie?Ot-Ie:Ot<-Ie?Ot+Ie:0}let ce=(Vt,ne)=>Vt+(ne-Vt)*(1-Math.exp(-it*(Math.abs(ne)>Math.abs(Vt)?14:co?.5:2)));if(fs=ce(fs,oe),zt&&!Ae&&!(Yi&&!je)){let Vt=gt(Kt.position)-gt(en),ne=St*Ra*.74;fs=dn(fs,Vt-ne,Vt+ne)}Zs=ce(Zs,Be);let Yt=gt(en)+fs,ge=Lt(en)+Zs;Bu.set(cn.x+Math.sin(ge)*Math.cos(Yt)*100,cn.y+Math.sin(Yt)*100,cn.z-Math.cos(ge)*Math.cos(Yt)*100)}s.position.copy(cn),s.lookAt(Bu),s.updateMatrixWorld();{let K=St=>(vn.set(St,0,0).applyMatrix4(Wt.matrixWorld).project(s).x+1)/2,gt=K(-26)>$t[0]&&K(26)<$t[1]||l,Lt=Wt.material.color;Lt.setScalar(dn(Lt.r+(gt?1:-1)*Math.max(it,.016)*5,0,1))}e.render(n,s)},tour(S,G=0){let z=dn(G-pn,0,.1);pn=G,kt.value=G%1e3;for(let Lt of Y)Lt(z);Kt.visible=jt.visible=_e.visible=pe.visible=Ce.visible=ds.visible=!1,b.value=1,Ip();for(let Lt of D[1].m)Lt.visible=!0;let it=dn(S,0,1),K=$u(it*it*(3-2*it)*.5+it*.5);et&&K.E.sub(K.A).multiplyScalar(1.08).add(K.A);let gt=K.A.clone().sub(K.E).setY(0).normalize();cn.copy(K.E),en.copy(K.A),wt.setFromNormalAndCoplanarPoint(gt,cn.clone().addScaledVector(gt,l?60:110)),s.fov=Math.min(84,oo*(et?1.05:1.12)),s.clearViewOffset(),s.updateProjectionMatrix(),s.position.copy(cn),s.lookAt(en),s.updateMatrixWorld(),Wt.material.color.setScalar(1),e.render(n,s)},stop(){be.forEach(S=>S.geometry.dispose()),n.traverse(S=>{S.geometry?.dispose();for(let G of[].concat(S.material||[])){for(let z in G)G[z]?.isTexture&&G[z].dispose();G.dispose()}}),e.dispose()}};return mn}return Fp(ry);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
