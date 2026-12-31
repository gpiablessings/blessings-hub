var BS3=(()=>{var To=Object.defineProperty;var Tu=Object.getOwnPropertyDescriptor;var Au=Object.getOwnPropertyNames;var Eu=Object.prototype.hasOwnProperty;var wu=(i,t)=>{for(var e in t)To(i,e,{get:t[e],enumerable:!0})},Ru=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Au(t))!Eu.call(i,s)&&s!==e&&To(i,s,{get:()=>t[s],enumerable:!(n=Tu(t,s))||n.enumerable});return i};var Cu=i=>Ru(To({},"__esModule",{value:!0}),i);var Hf={};wu(Hf,{Panggung:()=>ur,diam:()=>Vf,jalan:()=>zf,jenis:()=>Bf,renderer:()=>tc,tempo:()=>kf,tulis:()=>Gf});var Zc=0,fl=1,Jc=2;var mi=1,$c=2,Yi=3,$n=0,Ee=1,Sn=2,gi=0,Zi=1,Ji=2,pl=3,ml=4,Kc=5;var Qi=100,jc=101,th=102,eh=103,nh=104,ih=200,sh=201,rh=202,ah=203,gl=204,Ql=205,oh=206,lh=207,ch=208,hh=209,uh=210,dh=211,fh=212,ph=213,mh=214,Xr=0,qr=1,Yr=2,Oi=3,Zr=4,Jr=5,$r=6,Kr=7,Ea=0,gh=1,Qh=2,Ln=0,_l=1,xl=2,Ml=3,vl=4,yl=5,Sl=6,Js=7;var Ll=300,On=301,Kn=302,$s=303,Ks=304,jr=1e3,mn=1001,ta=1002,Qe=1003,wa=1004;var bl=1005;var Fe=1006,_h=1007;var _i=1008;var ze=1009,Tl=1010,Al=1011,$i=1012,Ra=1013,cn=1014,qe=1015,hn=1016,Ca=1017,Ia=1018,xi=1020,El=35902,wl=35899,Rl=1021,Cl=1022,un=1023,gn=1026,bn=1027,Pa=1028,Da=1029,jn=1030,Na=1031;var Ua=1033,js=33776,tr=33777,er=33778,nr=33779,Fa=35840,Oa=35841,Ba=35842,za=35843,ka=36196,Ga=37492,Va=37496,Ha=37488,Wa=37489,ir=37490,Xa=37491,qa=37808,Ya=37809,Za=37810,Ja=37811,$a=37812,Ka=37813,ja=37814,to=37815,eo=37816,no=37817,io=37818,so=37819,ro=37820,ao=37821,oo=36492,lo=36494,co=36495,ho=36283,uo=36284,sr=36285,fo=36286;var ms=2300,ea=2301,Hr=2302,tl=2303,el=2400,nl=2401,il=2402;var xh=3200;var rr=0,Mh=1,Bn="",Ue="srgb",gs="srgb-linear",Qs="linear",ae="srgb";var Wr=7680;var vh=519,yh=512,Sh=513,Lh=514,Il=515,bh=516,Th=517,Pl=518,Dl=519,Ah=35044;var Nl="300 es",Ze=2e3,Bi=2001;function Iu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Pu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Pu.Float16Array=Float16Array);function Du(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eh(){let i=_s("canvas");return i.style.display="block",i}var dc={},zi=null;function Ul(...i){let t="THREE."+i.shift();zi?zi("log",t,...i):console.log(t,...i)}function wh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=wh(i);let t="THREE."+i.shift();if(zi)zi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=wh(i);let t="THREE."+i.shift();if(zi)zi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Je(...i){let t=i.join(" ");t in dc||(dc[t]=!0,Ot(...i))}function Rh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ch={[Xr]:Xr,[Yr]:$r,[Zr]:Zr,[Oi]:Jr,[qr]:qr,[$r]:Yr,[Kr]:Kr,[Jr]:Oi},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ao=Math.PI/180,na=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Nu(i,t){return(i%t+t)%t}function Eo(i,t,e){return(1-e)*i+e*t}function po(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],M=r[a+3];if(d!==M||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*M;p<0&&(u=-u,f=-f,g=-g,M=-M,p=-p);let Q=1-o;if(p<.9995){let b=Math.acos(p),T=Math.sin(b);Q=Math.sin(Q*b)/T,o=Math.sin(o*b)/T,l=l*Q+u*o,c=c*Q+f*o,h=h*Q+g*o,d=d*Q+M*o}else{l=l*Q+u*o,c=c*Q+f*o,h=h*Q+g*o,d=d*Q+M*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wo.copy(this).projectOnVector(t),this.sub(wo)}reflect(t){return this.sub(wo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wo=new N,fc=new _n,Gt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],M=s[0],p=s[3],Q=s[6],b=s[1],T=s[4],S=s[7],E=s[2],L=s[5],m=s[8];return r[0]=a*M+o*b+l*E,r[3]=a*p+o*T+l*L,r[6]=a*Q+o*S+l*m,r[1]=c*M+h*b+d*E,r[4]=c*p+h*T+d*L,r[7]=c*Q+h*S+d*m,r[2]=u*M+f*b+g*E,r[5]=u*p+f*T+g*L,r[8]=u*Q+f*S+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Je("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ro.makeScale(t,e)),this}rotate(t){return Je("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ro.makeRotation(-t)),this}translate(t,e){return Je("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ro=new Gt,pc=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ou(){let i={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?Qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gs]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var ee=Ou();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Si,ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Si===void 0&&(Si=_s("canvas")),Si.width=t.width,Si.height=t.height;let s=Si.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Si}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Dn(e[n]/255)*255):e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bu=0,ki=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var zu=0,Io=new N,Oe=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mn,s=mn,r=Fe,a=_i,o=un,l=ze,c=i.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Ki(),this.name="",this.source=new ki(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Io).x}get height(){return this.source.getSize(Io).y}get depth(){return this.source.getSize(Io).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jr:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jr:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Ll;Oe.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],M=l[2],p=l[6],Q=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+Q-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(f+1)/2,E=(Q+1)/2,L=(h+u)/4,m=(d+M)/4,v=(g+p)/4;return T>S&&T>E?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=L/n,r=m/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=L/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=m/r,s=v/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(d-M)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+Q-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ki(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xs=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ra=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,M,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,M,p){let Q=this.elements;return Q[0]=t,Q[4]=e,Q[8]=n,Q[12]=s,Q[1]=r,Q[5]=a,Q[9]=o,Q[13]=l,Q[2]=c,Q[6]=h,Q[10]=d,Q[14]=u,Q[3]=f,Q[7]=g,Q[11]=M,Q[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Li.setFromMatrixColumn(t,0).length(),r=1/Li.setFromMatrixColumn(t,1).length(),a=1/Li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,M=c*d;e[0]=u+M*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,M=c*d;e[0]=u-M*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,M=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ku,t,Gu)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Gn.crossVectors(n,ke),Gn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Gn.crossVectors(n,ke)),Gn.normalize(),pr.crossVectors(ke,Gn),s[0]=Gn.x,s[4]=pr.x,s[8]=ke.x,s[1]=Gn.y,s[5]=pr.y,s[9]=ke.y,s[2]=Gn.z,s[6]=pr.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],M=n[6],p=n[10],Q=n[14],b=n[3],T=n[7],S=n[11],E=n[15],L=s[0],m=s[4],v=s[8],I=s[12],w=s[1],D=s[5],V=s[9],P=s[13],z=s[2],k=s[6],Z=s[10],B=s[14],K=s[3],H=s[7],j=s[11],ht=s[15];return r[0]=a*L+o*w+l*z+c*K,r[4]=a*m+o*D+l*k+c*H,r[8]=a*v+o*V+l*Z+c*j,r[12]=a*I+o*P+l*B+c*ht,r[1]=h*L+d*w+u*z+f*K,r[5]=h*m+d*D+u*k+f*H,r[9]=h*v+d*V+u*Z+f*j,r[13]=h*I+d*P+u*B+f*ht,r[2]=g*L+M*w+p*z+Q*K,r[6]=g*m+M*D+p*k+Q*H,r[10]=g*v+M*V+p*Z+Q*j,r[14]=g*I+M*P+p*B+Q*ht,r[3]=b*L+T*w+S*z+E*K,r[7]=b*m+T*D+S*k+E*H,r[11]=b*v+T*V+S*Z+E*j,r[15]=b*I+T*P+S*B+E*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],M=t[7],p=t[11],Q=t[15],b=l*f-c*u,T=o*f-c*d,S=o*u-l*d,E=a*f-c*h,L=a*u-l*h,m=a*d-o*h;return e*(M*b-p*T+Q*S)-n*(g*b-p*E+Q*L)+s*(g*T-M*E+Q*m)-r*(g*S-M*L+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],M=t[13],p=t[14],Q=t[15],b=e*o-n*a,T=e*l-s*a,S=e*c-r*a,E=n*l-s*o,L=n*c-r*o,m=s*c-r*l,v=h*M-d*g,I=h*p-u*g,w=h*Q-f*g,D=d*p-u*M,V=d*Q-f*M,P=u*Q-f*p,z=b*P-T*V+S*D+E*w-L*I+m*v;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return t[0]=(o*P-l*V+c*D)*k,t[1]=(s*V-n*P-r*D)*k,t[2]=(M*m-p*L+Q*E)*k,t[3]=(u*L-d*m-f*E)*k,t[4]=(l*w-a*P-c*I)*k,t[5]=(e*P-s*w+r*I)*k,t[6]=(p*S-g*m-Q*T)*k,t[7]=(h*m-u*S+f*T)*k,t[8]=(a*V-o*w+c*v)*k,t[9]=(n*w-e*V-r*v)*k,t[10]=(g*L-M*S+Q*b)*k,t[11]=(d*S-h*L-f*b)*k,t[12]=(o*I-a*D-l*v)*k,t[13]=(e*D-n*I+s*v)*k,t[14]=(M*T-g*E-p*b)*k,t[15]=(h*E-d*T+u*b)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,M=a*h,p=a*d,Q=o*d,b=l*c,T=l*h,S=l*d,E=n.x,L=n.y,m=n.z;return s[0]=(1-(M+Q))*E,s[1]=(f+S)*E,s[2]=(g-T)*E,s[3]=0,s[4]=(f-S)*L,s[5]=(1-(u+Q))*L,s[6]=(p+b)*L,s[7]=0,s[8]=(g+T)*m,s[9]=(p-b)*m,s[10]=(1-(u+M))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Li.set(s[0],s[1],s[2]).length(),o=Li.set(s[4],s[5],s[6]).length(),l=Li.set(s[8],s[9],s[10]).length();r<0&&(a=-a),en.copy(this);let c=1/a,h=1/o,d=1/l;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,e.setFromRotationMatrix(en),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ze,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,M;if(l)g=r/(a-r),M=a*r/(a-r);else if(o===Ze)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Bi)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ze,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,M;if(l)g=1/(a-r),M=a/(a-r);else if(o===Ze)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Bi)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Li=new N,en=new oe,ku=new N(0,0,0),Gu=new N(1,1,1),Gn=new N,pr=new N,ke=new N,gc=new oe,Qc=new _n,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vu=0,_c=new N,bi=new _n,En=new oe,mr=new N,as=new N,Hu=new N,Wu=new _n,xc=new N(1,0,0),Mc=new N(0,1,0),vc=new N(0,0,1),yc={type:"added"},Xu={type:"removed"},Ti={type:"childadded",child:null},Po={type:"childremoved",child:null},Do=!0,No=!0,Le=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new xn,n=new _n,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Gt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Do,this.matrixWorldAutoUpdate=No,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(Mc,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(Mc,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mr.copy(t):mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(as,mr,this.up):En.lookAt(mr,as,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(En),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xu),Po.child=t,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,Wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Je('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Do}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Je('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Do=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Je('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),No}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Je('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),No=t}};Le.DEFAULT_UP=new N(0,1,0);var Pn=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},qu={type:"move"},Gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,n),Q=this._getHandJoint(c,M);p!==null&&(Q.matrix.fromArray(p.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldNeedsUpdate=!0,Q.jointRadius=p.radius),Q.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},ii={h:0,s:0,l:0};function Uo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Dt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Nu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Uo(a,r,t+1/3),this.g=Uo(a,r,t),this.b=Uo(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=Ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ee.workingToColorSpace(Ie.copy(this),t),Math.round(Zt(Ie.r*255,0,255))*65536+Math.round(Zt(Ie.g*255,0,255))*256+Math.round(Zt(Ie.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ie.copy(this),e);let n=Ie.r,s=Ie.g,r=Ie.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=Ue){ee.workingToColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,s=Ie.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(nn),this.setHSL(nn.h+t,nn.s+e,nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(nn),t.getHSL(ii),nn.s===0&&(nn.h=ii.h),ii.s===0&&(ii.h=nn.h);let n=Eo(nn.h,ii.h,e),s=Eo(nn.s,ii.s,e),r=Eo(nn.l,ii.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new Dt;Dt.NAMES=Ih;var li=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},sn=new N,wn=new N,Fo=new N,Rn=new N,Ai=new N,Ei=new N,Sc=new N,Oo=new N,Bo=new N,zo=new N,ko=new ue,Go=new ue,Vo=new ue,vs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){sn.subVectors(s,e),wn.subVectors(n,e),Fo.subVectors(t,e);let a=sn.dot(sn),o=sn.dot(wn),l=sn.dot(Fo),c=wn.dot(wn),h=wn.dot(Fo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(a,Rn.y),l.addScaledVector(o,Rn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ko.setScalar(0),Go.setScalar(0),Vo.setScalar(0),ko.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(Vo,r.z),a}static isFrontFacing(t,e,n,s){return sn.subVectors(n,e),wn.subVectors(t,e),sn.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),sn.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ai.subVectors(s,n),Ei.subVectors(r,n),Oo.subVectors(t,n);let l=Ai.dot(Oo),c=Ei.dot(Oo);if(l<=0&&c<=0)return e.copy(n);Bo.subVectors(t,s);let h=Ai.dot(Bo),d=Ei.dot(Bo);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ai,a);zo.subVectors(t,r);let f=Ai.dot(zo),g=Ei.dot(zo);if(g>=0&&f<=g)return e.copy(r);let M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ei,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Sc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Sc,o);let Q=1/(p+M+u);return a=M*Q,o=u*Q,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ei,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(os),Qr.subVectors(this.max,os),wi.subVectors(t.a,os),Ri.subVectors(t.b,os),Ci.subVectors(t.c,os),!Ho(Yu,wi,Ri,Ci,Qr)))return!1;Vn.subVectors(Ri,wi),Hn.subVectors(Ci,Ri),si.subVectors(wi,Ci);let e=[0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,0,-si.z,si.y,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,si.z,0,-si.x,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0,-si.y,si.x,0];return Ho(e,wi,Ri,Ci,Qr)?(_r.crossVectors(Vn,Hn),e=[_r.x,_r.y,_r.z],Ho(e,wi,Ri,Ci,Qr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cn=[new N,new N,new N,new N,new N,new N,new N,new N],rn=new N,gr=new Mn,wi=new N,Ri=new N,Ci=new N,Vn=new N,Hn=new N,si=new N,os=new N,Qr=new N,_r=new N,ri=new N,Yu=[1,0,0,0,1,0,0,0,1];function Ho(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ri.fromArray(i,r);let o=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=t.dot(ri),c=e.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ye=new N,xr=new rt,Zu=0,Ve=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=qe,this.version=0,this._normalizationScale=t!==void 0?Fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}};var ys=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ss=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Be=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ju=new Mn,ls=new N,Wo=new N,Nn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ju.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);let e=ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(Wo)),this.expandByPoint(ls.copy(t.center).sub(Wo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$u=0,Ye=new oe,Xo=new Le,Ii=new N,Ge=new Mn,cs=new Mn,fn=new N,Mr=new N,vr=new N,$e=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Iu(t)?Ss:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(Mr.addVectors(this.boundingBox.min,Ge.min),vr.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(Mr),this.boundingBox.expandByPoint(vr)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Mr.addVectors(Ge.min,cs.min),vr.addVectors(Ge.max,cs.max),Ge.expandByPoint(Mr),Ge.expandByPoint(vr)):(Ge.expandByPoint(cs.min),Ge.expandByPoint(cs.max))}Ge.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(t,c),fn.add(Ii)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new N,l[I]=new N;let h=new N,d=new N,u=new N,f=new rt,g=new rt,M=new rt,p=new N,Q=new N;function b(I,w,D){c[I]=c[w]=c[D]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,w),M.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),M.sub(f);let V=1/(g.x*M.y-M.x*g.y);isFinite(V)&&(p.copy(d).multiplyScalar(M.y).addScaledVector(u,-g.y).multiplyScalar(V),Q.copy(u).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(V),o[I].add(p),o[w].add(p),o[D].add(p),l[I].add(Q),l[w].add(Q),l[D].add(Q))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,w=T.length;I<w;++I){let D=T[I],V=D.start,P=D.count;for(let z=V,k=Math.min(t.count,V+P);z<k;z+=3)b(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let S=new N,E=new N,L=new N,m=new N;function v(I){L.fromBufferAttribute(s,I),m.copy(L);let w=o[I];S.copy(w),S.sub(L.multiplyScalar(L.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),E.crossVectors(m,w);let V=E.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,V)}for(let I=0,w=n.count;I<w;++I)c[I]&&v(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),M=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let Q=0;Q<h;Q++)u[g++]=c[f++]}return new Ve(u,h,d)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qo=new N,Ku=new N,ju=new Gt,an=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qo.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(qo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ju.getNormalMatrix(t),s=this.coplanarPoint(qo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},t2=0,on=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Zi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=Ql,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new an().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var In=new N,Yo=new N,yr=new N,Sr=new N,Ls=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yo.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),Sr.copy(this.origin).sub(Yo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yr),o=Sr.dot(this.direction),l=-Sr.dot(yr),c=Sr.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yo).addScaledVector(yr,u),f}intersectSphere(t,e){if(t.radius<0)return null;In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,M=e.y-a.y,p=e.z-a.z,Q=n.x-a.x,b=n.y-a.y,T=n.z-a.z,S=Math.abs(l),E=Math.abs(c),L=Math.abs(h),m,v,I,w,D,V,P,z,k,Z,B,K;if(S>=E&&S>=L?(I=l,V=d,k=g,K=Q,l>=0?(m=c,v=h,w=u,D=f,P=M,z=p,Z=b,B=T):(m=h,v=c,w=f,D=u,P=p,z=M,Z=T,B=b)):E>=L?(I=c,V=u,k=M,K=b,c>=0?(m=h,v=l,w=f,D=d,P=p,z=g,Z=T,B=Q):(m=l,v=h,w=d,D=f,P=g,z=p,Z=Q,B=T)):(I=h,V=f,k=p,K=T,h>=0?(m=l,v=c,w=d,D=u,P=g,z=M,Z=Q,B=b):(m=c,v=l,w=u,D=d,P=M,z=g,Z=b,B=Q)),I===0)return null;let H=m/I,j=v/I,ht=1/I,yt=w-H*V,Vt=D-j*V,X=P-H*k,gt=z-j*k,Lt=Z-H*K,It=B-j*K,Qt=Lt*gt-It*X,Pt=yt*It-Vt*Lt,de=X*Vt-gt*yt;if(s){if(Qt<0||Pt<0||de<0)return null}else if((Qt<0||Pt<0||de<0)&&(Qt>0||Pt>0||de>0))return null;let Nt=Qt+Pt+de;if(Nt===0)return null;let Yt=ht*(Qt*V+Pt*k+de*K);return(Nt>0?Yt<0:Yt>0)?null:this.at(Yt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lc=new oe,ai=new Ls,Lr=new Nn,bc=new N,br=new N,Tr=new N,Ar=new N,Tc=new N,Ac=new N,Ec=new N,Er=new rt,wr=new rt,Rr=new rt,Zo=new ue,Cr=new ue,wc=new N,Ir=new N,me=class extends Le{constructor(t=new $e,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Cr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Zo.fromBufferAttribute(a[c],e),o?Cr.addScaledVector(Zo,d):Cr.addScaledVector(Zo.sub(n),d))}n.add(Cr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(r),ai.copy(t.ray).recast(t.near),!(Lr.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Lr,bc)===null||ai.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),ai.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let p=u[g],Q=a[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,E=T;S<E;S+=3){let L=o.getX(S),m=o.getX(S+1),v=o.getX(S+2);s=Pr(this,Q,t,n,c,h,d,L,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let p=g,Q=M;p<Q;p+=3){let b=o.getX(p),T=o.getX(p+1),S=o.getX(p+2);s=Pr(this,a,t,n,c,h,d,b,T,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=u.length;g<M;g++){let p=u[g],Q=a[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,E=T;S<E;S+=3){let L=S,m=S+1,v=S+2;s=Pr(this,Q,t,n,c,h,d,L,m,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=g,Q=M;p<Q;p+=3){let b=p,T=p+1,S=p+2;s=Pr(this,a,t,n,c,h,d,b,T,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function e2(i,t,e,n,s,r,a,o){let l;if(t.side===Ee?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===$n,o),l===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ir);return c<e.near||c>e.far?null:{distance:c,point:Ir.clone(),object:i}}function Pr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,br),i.getVertexAttribute("position",l,Tr),i.getVertexAttribute("position",c,Ar);let h=e2(i,t,e,n,br,Tr,Ar,wc);if(h){let d=new N;vs.getBarycoord(wc,br,Tr,Ar,d),s&&(i.getVertexAttribute("uv",o,Er),i.getVertexAttribute("uv",l,wr),i.getVertexAttribute("uv",c,Rr),h.uv=new rt().addScaledVector(Er,d.x).addScaledVector(wr,d.y).addScaledVector(Rr,d.z)),r&&(i.getVertexAttribute("uv1",o,Er),i.getVertexAttribute("uv1",l,wr),i.getVertexAttribute("uv1",c,Rr),h.uv1=new rt().addScaledVector(Er,d.x).addScaledVector(wr,d.y).addScaledVector(Rr,d.z)),a&&(i.getVertexAttribute("normal",o,Tc),i.getVertexAttribute("normal",l,Ac),i.getVertexAttribute("normal",c,Ec),h.normal=new N().addScaledVector(Tc,d.x).addScaledVector(Ac,d.y).addScaledVector(Ec,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};vs.getNormal(br,Tr,Ar,u.normal),h.face=u,h.barycoord=d}return h}var bs=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Qe,h=Qe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pi=new oe,Rc=new oe,Dr=[],Cc=new Mn,n2=new oe,hs=new me,us=new Nn,hi=class extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,n2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),Cc.copy(t.boundingBox).applyMatrix4(Pi),this.boundingBox.union(Cc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pi),us.copy(t.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(n),t.ray.intersectsSphere(us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pi),Rc.multiplyMatrices(n,Pi),hs.matrixWorld=Rc,hs.raycast(t,Dr);for(let a=0,o=Dr.length;a<o;a++){let l=Dr[a];l.instanceId=r,l.object=this,e.push(l)}Dr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bs(new Float32Array(s*this.count),s,this.count,Pa,qe));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},oi=new Nn,i2=new rt(.5,.5),Nr=new N,qn=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ze,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],M=r[9],p=r[10],Q=r[11],b=r[12],T=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,Q-g,E-b).normalize(),s[1].setComponents(c+a,f+h,Q+g,E+b).normalize(),s[2].setComponents(c+o,f+d,Q+M,E+T).normalize(),s[3].setComponents(c-o,f-d,Q-M,E-T).normalize(),n)s[4].setComponents(l,u,p,S).normalize(),s[5].setComponents(c-l,f-u,Q-p,E-S).normalize();else if(s[4].setComponents(c-l,f-u,Q-p,E-S).normalize(),e===Ze)s[5].setComponents(c+l,f+u,Q+p,E+S).normalize();else if(e===Bi)s[5].setComponents(l,u,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);let e=i2.distanceTo(t.center);return oi.radius=.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ic=new oe,aa=class i{constructor(){this.coordinateSystem=Ze,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qn),n[s].setFromProjectionMatrix(Ic,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vi=class extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pc=new oe,sl=new Ls,Ur=new Nn,Fr=new N,As=class extends Le{constructor(t=new $e,e=new Vi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,t.ray.intersectsSphere(Ur)===!1)return;Pc.copy(s).invert(),sl.copy(t.ray).applyMatrix4(Pc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,M=f;g<M;g++){let p=c.getX(g);Fr.fromBufferAttribute(d,p),Dc(Fr,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,M=f;g<M;g++)Fr.fromBufferAttribute(d,g),Dc(Fr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dc(i,t,e,n,s,r,a){let o=sl.distanceSqToPoint(i);if(o<e){let l=new N;sl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Es=class extends Oe{constructor(t=[],e=On,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ui=class extends Oe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends Oe{constructor(t,e,n=cn,s,r,a,o=Qe,l=Qe,c,h=gn,d=1){if(h!==gn&&h!==bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ki(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ws=class extends Un{constructor(t,e=cn,n=On,s,r,a=Qe,o=Qe,l,c=gn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Rs=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(d,2));function g(M,p,Q,b,T,S,E,L,m,v,I){let w=S/m,D=E/v,V=S/2,P=E/2,z=L/2,k=m+1,Z=v+1,B=0,K=0,H=new N;for(let j=0;j<Z;j++){let ht=j*D-P;for(let yt=0;yt<k;yt++){let Vt=yt*w-V;H[M]=Vt*b,H[p]=ht*T,H[Q]=z,c.push(H.x,H.y,H.z),H[M]=0,H[p]=0,H[Q]=L>0?1:-1,h.push(H.x,H.y,H.z),d.push(yt/m),d.push(1-j/v),B+=1}}for(let j=0;j<v;j++)for(let ht=0;ht<m;ht++){let yt=u+ht+k*j,Vt=u+ht+k*(j+1),X=u+(ht+1)+k*(j+1),gt=u+(ht+1)+k*j;l.push(yt,Vt,gt),l.push(Vt,X,gt),K+=6}o.addGroup(f,K,I),f+=K,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var We=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ot("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new oe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Zt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hi=class extends We{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oa=class extends Hi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ol(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Nc=new N,Uc=new N,Jo=new Ol,$o=new Ol,Ko=new Ol,la=class extends We{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Uc.subVectors(s[0],s[1]).add(s[0]),c=Uc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),g<1e-4&&(g=M),p<1e-4&&(p=M),Jo.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,M,p),$o.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,M,p),Ko.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,M,p)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),$o.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ko.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Jo.calc(l),$o.calc(l),Ko.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function s2(i,t){let e=1-i;return e*e*t}function r2(i,t){return 2*(1-i)*i*t}function a2(i,t){return i*i*t}function fs(i,t,e,n){return s2(i,t)+r2(i,e)+a2(i,n)}function o2(i,t){let e=1-i;return e*e*e*t}function l2(i,t){let e=1-i;return 3*e*e*i*t}function c2(i,t){return 3*(1-i)*i*i*t}function h2(i,t){return i*i*i*t}function ps(i,t,e,n,s){return o2(i,t)+l2(i,e)+c2(i,n)+h2(i,s)}var Cs=class extends We{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ps(t,s.x,r.x,a.x,o.x),ps(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends We{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ps(t,s.x,r.x,a.x,o.x),ps(t,s.y,r.y,a.y,o.y),ps(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Is=class extends We{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends We{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ps=class extends We{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fs(t,s.x,r.x,a.x),fs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends We{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fs(t,s.x,r.x,a.x),fs(t,s.y,r.y,a.y),fs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ds=class extends We{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Fc(o,l.x,c.x,h.x,d.x),Fc(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:oa,CatmullRomCurve3:la,CubicBezierCurve:Cs,CubicBezierCurve3:ca,EllipseCurve:Hi,LineCurve:Is,LineCurve3:ha,QuadraticBezierCurve:Ps,QuadraticBezierCurve3:ua,SplineCurve:Ds}),da=class extends We{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},di=class extends da{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Is(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ps(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Cs(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ds(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Hi(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ns=class extends di{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new di().fromJSON(s))}return this}};function u2(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ph(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=g2(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Us(r,a,e,o,l,c,0),a}function Ph(i,t,e,n,s){let r;if(s===A2(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Oc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Oc(a/n|0,i[a],i[a+1],r);return r&&Wi(r,r.next)&&(Os(r),r=r.next),r}function fi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Wi(e,e.next)||ge(e.prev,e,e.next)===0)){if(Os(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Us(i,t,e,n,s,r,a){if(!i)return;!a&&r&&v2(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?f2(i,n,s,r):d2(i)){t.push(l.i,i.i,c.i),Os(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=p2(fi(i),t),Us(i,t,e,n,s,r,2)):a===2&&m2(i,t,e,n,s,r):Us(fi(i),t,e,n,s,r,1);break}}}function d2(i){let t=i.prev,e=i,n=i.next;if(ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&ds(s,o,r,l,a,c,g.x,g.y)&&ge(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function f2(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ge(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),M=Math.max(o,l,c),p=Math.max(h,d,u),Q=al(f,g,t,e,n),b=al(M,p,t,e,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=Q&&S&&S.z<=b;){if(T.x>=f&&T.x<=M&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&ds(o,h,l,d,c,u,T.x,T.y)&&ge(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=f&&S.x<=M&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&ds(o,h,l,d,c,u,S.x,S.y)&&ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=Q;){if(T.x>=f&&T.x<=M&&T.y>=g&&T.y<=p&&T!==s&&T!==a&&ds(o,h,l,d,c,u,T.x,T.y)&&ge(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=b;){if(S.x>=f&&S.x<=M&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&ds(o,h,l,d,c,u,S.x,S.y)&&ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function p2(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Wi(n,s)&&Nh(n,e,e.next,s)&&Fs(n,s)&&Fs(s,n)&&(t.push(n.i,e.i,s.i),Os(e),Os(e.next),e=i=s),e=e.next}while(e!==i);return fi(e)}function m2(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&L2(a,o)){let l=Uh(a,o);a=fi(a,a.next),l=fi(l,l.next),Us(a,t,e,n,s,r,0),Us(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function g2(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ph(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(S2(c))}s.sort(Q2);for(let r=0;r<s.length;r++)e=_2(s[r],e);return e}function Q2(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function _2(i,t){let e=x2(i,t);if(!e)return t;let n=Uh(e,i);return fi(n,n.next),fi(e,e.next)}function x2(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Wi(i,e))return e;do{if(Wi(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Dh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Fs(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&M2(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function M2(i,t){return ge(i.prev,i,t.prev)<0&&ge(t.next,i,i.next)<0}function v2(i,t,e,n){let s=i;do s.z===0&&(s.z=al(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y2(s)}function y2(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function al(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function S2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ds(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Dh(i,t,e,n,s,r,a,o)}function L2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!b2(i,t)&&(Fs(i,t)&&Fs(t,i)&&T2(i,t)&&(ge(i.prev,i,t.prev)||ge(i,t.prev,t))||Wi(i,t)&&ge(i.prev,i,i.next)>0&&ge(t.prev,t,t.next)>0)}function ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Wi(i,t){return i.x===t.x&&i.y===t.y}function Nh(i,t,e,n){let s=Br(ge(i,t,e)),r=Br(ge(i,t,n)),a=Br(ge(e,n,i)),o=Br(ge(e,n,t));return!!(s!==r&&a!==o||s===0&&Or(i,e,t)||r===0&&Or(i,n,t)||a===0&&Or(e,i,n)||o===0&&Or(e,t,n))}function Or(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Br(i){return i>0?1:i<0?-1:0}function b2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fs(i,t){return ge(i.prev,i,i.next)<0?ge(i,t,i.next)>=0&&ge(i,i.prev,t)>=0:ge(i,t,i.prev)<0||ge(i,i.next,t)<0}function T2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uh(i,t){let e=ol(i.i,i.x,i.y),n=ol(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Oc(i,t,e,n){let s=ol(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Os(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ol(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A2(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ll=class{static triangulate(t,e,n=2){return u2(t,e,n)}},Xn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bc(t),zc(n,t);let a=t.length;e.forEach(Bc);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,zc(n,e[l]);let o=ll.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Bc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Bs=class i extends $e{constructor(t=new Ns([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,Q=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:E2,T,S=!1,E,L,m,v;if(Q){T=Q.getSpacedPoints(h),S=!0,u=!1;let $=Q.isCatmullRomCurve3?Q.closed:!1;E=Q.computeFrenetFrames(h,$),L=new N,m=new N,v=new N}u||(p=0,f=0,g=0,M=0);let I=o.extractPoints(c),w=I.shape,D=I.holes;!Xn.isClockWise(w)&&(w=w.reverse());for(let $=0,lt=D.length;$<lt;$++){let st=D[$];Xn.isClockWise(st)&&(D[$]=st.reverse())}function P($){let st=10000000000000001e-36,St=$[0];for(let pt=1;pt<=$.length;pt++){let Ht=pt%$.length,Rt=$[Ht],Jt=Rt.x-St.x,jt=Rt.y-St.y,se=Jt*Jt+jt*jt,C=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(St.x),Math.abs(St.y)),Me=st*C*C;if(se<=Me){$.splice(Ht,1),pt--;continue}St=Rt}}P(w),D.forEach(P);let z=D.length,k=w;for(let $=0;$<z;$++){let lt=D[$];w=w.concat(lt)}function Z($,lt,st){return lt||Ft("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(lt,st)}let B=w.length;function K($,lt,st){let St,pt,Ht,Rt=$.x-lt.x,Jt=$.y-lt.y,jt=st.x-$.x,se=st.y-$.y,C=Rt*Rt+Jt*Jt,Me=Rt*se-Jt*jt;if(Math.abs(Me)>Number.EPSILON){let $t=Math.sqrt(C),le=Math.sqrt(jt*jt+se*se),at=lt.x-Jt/$t,_e=lt.y+Rt/$t,Ut=st.x-se/le,kt=st.y+jt/le,y=((Ut-at)*se-(kt-_e)*jt)/(Rt*se-Jt*jt);St=at+Rt*y-$.x,pt=_e+Jt*y-$.y;let _=St*St+pt*pt;if(_<=2)return new rt(St,pt);Ht=Math.sqrt(_/2)}else{let $t=!1;Rt>Number.EPSILON?jt>Number.EPSILON&&($t=!0):Rt<-Number.EPSILON?jt<-Number.EPSILON&&($t=!0):Math.sign(Jt)===Math.sign(se)&&($t=!0),$t?(St=-Jt,pt=Rt,Ht=Math.sqrt(C)):(St=Rt,pt=Jt,Ht=Math.sqrt(C/2))}return new rt(St/Ht,pt/Ht)}let H=[];for(let $=0,lt=k.length,st=lt-1,St=$+1;$<lt;$++,st++,St++)st===lt&&(st=0),St===lt&&(St=0),H[$]=K(k[$],k[st],k[St]);let j=[],ht,yt=H.concat();for(let $=0,lt=z;$<lt;$++){let st=D[$];ht=[];for(let St=0,pt=st.length,Ht=pt-1,Rt=St+1;St<pt;St++,Ht++,Rt++)Ht===pt&&(Ht=0),Rt===pt&&(Rt=0),ht[St]=K(st[St],st[Ht],st[Rt]);j.push(ht),yt=yt.concat(ht)}let Vt;if(p===0)Vt=Xn.triangulateShape(k,D);else{let $=[],lt=[];for(let st=0;st<p;st++){let St=st/p,pt=f*Math.cos(St*Math.PI/2),Ht=g*Math.sin(St*Math.PI/2)+M;for(let Rt=0,Jt=k.length;Rt<Jt;Rt++){let jt=Z(k[Rt],H[Rt],Ht);Pt(jt.x,jt.y,-pt),St===0&&$.push(jt)}for(let Rt=0,Jt=z;Rt<Jt;Rt++){let jt=D[Rt];ht=j[Rt];let se=[];for(let C=0,Me=jt.length;C<Me;C++){let $t=Z(jt[C],ht[C],Ht);Pt($t.x,$t.y,-pt),St===0&&se.push($t)}St===0&&lt.push(se)}}Vt=Xn.triangulateShape($,lt)}let X=Vt.length,gt=g+M;for(let $=0;$<B;$++){let lt=u?Z(w[$],yt[$],gt):w[$];S?(m.copy(E.normals[0]).multiplyScalar(lt.x),L.copy(E.binormals[0]).multiplyScalar(lt.y),v.copy(T[0]).add(m).add(L),Pt(v.x,v.y,v.z)):Pt(lt.x,lt.y,0)}for(let $=1;$<=h;$++)for(let lt=0;lt<B;lt++){let st=u?Z(w[lt],yt[lt],gt):w[lt];S?(m.copy(E.normals[$]).multiplyScalar(st.x),L.copy(E.binormals[$]).multiplyScalar(st.y),v.copy(T[$]).add(m).add(L),Pt(v.x,v.y,v.z)):Pt(st.x,st.y,d/h*$)}for(let $=p-1;$>=0;$--){let lt=$/p,st=f*Math.cos(lt*Math.PI/2),St=g*Math.sin(lt*Math.PI/2)+M;for(let pt=0,Ht=k.length;pt<Ht;pt++){let Rt=Z(k[pt],H[pt],St);Pt(Rt.x,Rt.y,d+st)}for(let pt=0,Ht=D.length;pt<Ht;pt++){let Rt=D[pt];ht=j[pt];for(let Jt=0,jt=Rt.length;Jt<jt;Jt++){let se=Z(Rt[Jt],ht[Jt],St);S?Pt(se.x,se.y+T[h-1].y,T[h-1].x+st):Pt(se.x,se.y,d+st)}}}Lt(),It();function Lt(){let $=s.length/3;if(u){let lt=0,st=B*lt;for(let St=0;St<X;St++){let pt=Vt[St];de(pt[2]+st,pt[1]+st,pt[0]+st)}lt=h+p*2,st=B*lt;for(let St=0;St<X;St++){let pt=Vt[St];de(pt[0]+st,pt[1]+st,pt[2]+st)}}else{for(let lt=0;lt<X;lt++){let st=Vt[lt];de(st[2],st[1],st[0])}for(let lt=0;lt<X;lt++){let st=Vt[lt];de(st[0]+B*h,st[1]+B*h,st[2]+B*h)}}n.addGroup($,s.length/3-$,0)}function It(){let $=s.length/3,lt=0;Qt(k,lt),lt+=k.length;for(let st=0,St=D.length;st<St;st++){let pt=D[st];Qt(pt,lt),lt+=pt.length}n.addGroup($,s.length/3-$,1)}function Qt($,lt){let st=$.length;for(;--st>=0;){let St=st,pt=st-1;pt<0&&(pt=$.length-1);for(let Ht=0,Rt=h+p*2;Ht<Rt;Ht++){let Jt=B*Ht,jt=B*(Ht+1),se=lt+St+Jt,C=lt+pt+Jt,Me=lt+pt+jt,$t=lt+St+jt;Nt(se,C,Me,$t)}}}function Pt($,lt,st){l.push($),l.push(lt),l.push(st)}function de($,lt,st){Yt($),Yt(lt),Yt(st);let St=s.length/3,pt=b.generateTopUV(n,s,St-3,St-2,St-1);ne(pt[0]),ne(pt[1]),ne(pt[2])}function Nt($,lt,st,St){Yt($),Yt(lt),Yt(St),Yt(lt),Yt(st),Yt(St);let pt=s.length/3,Ht=b.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);ne(Ht[0]),ne(Ht[1]),ne(Ht[3]),ne(Ht[1]),ne(Ht[2]),ne(Ht[3])}function Yt($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function ne($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return w2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rl[s.type]().fromJSON(s)),new i(n,t.options)}},E2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],M=t[r*3],p=t[r*3+1],Q=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-g),new rt(M,1-Q)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-g),new rt(p,1-Q)]}};function w2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fn=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],M=[],p=[];for(let Q=0;Q<h;Q++){let b=Q*u-a;for(let T=0;T<c;T++){let S=T*d-r;g.push(S,-b,0),M.push(0,0,1),p.push(T/o),p.push(1-Q/l)}}for(let Q=0;Q<l;Q++)for(let b=0;b<o;b++){let T=b+c*Q,S=b+c*(Q+1),E=b+1+c*(Q+1),L=b+1+c*Q;f.push(T,S,L),f.push(S,E,L)}this.setIndex(f),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(M,3)),this.setAttribute("uv",new Be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var zs=class extends on{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Dt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Mi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kc(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function De(i){let t={};for(let e=0;e<i.length;e++){let n=Mi(i[e]);for(let s in n)t[s]=n[s]}return t}function kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function R2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Fh={clone:Mi,merge:De},C2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C2,this.fragmentShader=I2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mi(t.uniforms),this.uniformsGroups=R2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends on{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pi=class extends ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Je('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Je('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ks=class extends on{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rr,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ea,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},pa=class extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Di(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Yn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nl:r=t,o=2*e-n;break;case il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nl:a=t,l=2*n-e;break;case il:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),M=g*g,p=M*g,Q=-u*p+2*u*M-u*g,b=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*g+1,T=(-1-f)*p+(1.5+f)*M+.5*g,S=f*p-f*M;for(let E=0;E!==o;++E)r[E]=Q*a[h+E]+b*a[c+E]+T*a[l+E]+S*a[d+E];return r}},Qa=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},_a=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xa=class extends Yn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),M=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let M=a[c+g],p=a[l+g],Q=f*u+g*2,b=d[Q],T=d[Q+1],S=t*u+g*2,E=h[S],L=h[S+1],m=D2(n,e,b,E,s);r[g]=Oh(m,M,T,L,p)}return r}};function Oh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function P2(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function D2(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Oh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=P2(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Di(e,this.TimeBufferType),this.values=Di(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Di(t.times,Array),values:Di(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zr(t.settings)&&(n.settings={inTangents:Di(t.settings.inTangents,Array),outTangents:Di(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ms:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case Hr:e=this.InterpolantFactoryMethodSmooth;break;case tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Hr;case this.InterpolantFactoryMethodBezier:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zr(this.settings)&&(Gc(this.settings.inTangents,t),Gc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zr(this.settings)&&(Vc(this.settings.inTangents,t),Vc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Du(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let M=e[d+g];if(M!==e[u+g]||M!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=ea;var Zn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=ms;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="color";var va=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};va.prototype.ValueTypeName="number";var ya=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gs=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}};Gs.prototype.ValueTypeName="quaternion";Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Jn.prototype.ValueTypeName="string";Jn.prototype.ValueBufferType=Array;Jn.prototype.DefaultInterpolation=ms;Jn.prototype.InterpolantFactoryMethodLinear=void 0;Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Sa.prototype.ValueTypeName="vector";var La=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bh=new La,ba=class{constructor(t){this.manager=t!==void 0?t:Bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vs=class extends Xi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jo=new oe,Hc=new N,Wc=new N,Hs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=ze,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qn,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Bi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kr=new N,Gr=new _n,pn=new N,Ws=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kr,Gr,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Gr,pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(kr,Gr,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kr,Gr,pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wn=new N,Xc=new rt,qc=new rt,Pe=class extends Ws{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-t/Wn.z)}getViewSize(t,e){return this.getViewBounds(t,Xc,qc),e.subVectors(qc,Xc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cl=class extends Hs{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0}},Xs=class extends Xi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qs=class extends Ws{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hl=class extends Hs{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Xi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new hl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ni=-90,Ui=1,qi=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pe(Ni,Ui,t,e);s.layers=this.layers,this.add(s);let r=new Pe(Ni,Ui,t,e);r.layers=this.layers,this.add(r);let a=new Pe(Ni,Ui,t,e);a.layers=this.layers,this.add(a);let o=new Pe(Ni,Ui,t,e);o.layers=this.layers,this.add(o);let l=new Pe(Ni,Ui,t,e);l.layers=this.layers,this.add(l);let c=new Pe(Ni,Ui,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ze)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ta=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zl="\\[\\]\\.:\\/",N2=new RegExp("["+zl+"]","g"),kl="[^"+zl+"]",U2="[^"+zl.replace("\\.","")+"]",F2=/((?:WC+[\/:])*)/.source.replace("WC",kl),O2=/(WCOD+)?/.source.replace("WCOD",U2),B2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),z2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),k2=new RegExp("^"+F2+O2+B2+z2+"$"),G2=["material","materials","bones","map"],Vr=["__proto__","constructor","prototype"],ul=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N2,"")}static parseTrackName(t){let e=k2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);G2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vr.includes(n)||Vr.includes(e.objectIndex)||Vr.includes(s)||Vr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=ul;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xf=new Float32Array(1);var dl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Yc=new rt,Aa=class{constructor(t=new rt(1/0,1/0),e=new rt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Zs=class{constructor(){this.type="ShapePath",this.color=new Dt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new di,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,d=c.length;for(let u=0,f=d-1;u<d;f=u++){let g=c[u],M=c[f];g.y>l.y!=M.y>l.y&&l.x<(M.x-g.x)*(l.y-g.y)/(M.y-g.y)+g.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new rt);if(t(h,l))return h;let d=h.y,u=[],f=l.length;for(let g=0;g<f;g++){let M=l[g],p=l[(g+1)%f];if(M.y>d!=p.y>d){let Q=M.x+(d-M.y)*(p.x-M.x)/(p.y-M.y);u.push(Q)}}return u.length>1&&(u.sort((g,M)=>g-M),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Ot('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Xn.area(c);if(h===0)continue;let d=new Aa;for(let u=0;u<c.length;u++)d.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:d,interiorPoint:e(c,d),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let d=l-1;d>=0;d--){let u=r[d];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ns;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new di;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function Gl(i,t,e,n){let s=V2(n);switch(e){case Rl:return i*t;case Pa:return i*t/s.components*s.byteLength;case Da:return i*t/s.components*s.byteLength;case jn:return i*t*2/s.components*s.byteLength;case Na:return i*t*2/s.components*s.byteLength;case Cl:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Ua:return i*t*4/s.components*s.byteLength;case js:case tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case er:case nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:case za:return Math.max(i,16)*Math.max(t,8)/4;case Fa:case Ba:return Math.max(i,8)*Math.max(t,8)/2;case ka:case Ga:case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:case ir:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oo:case lo:case co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case sr:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V2(i){switch(i){case ze:case Tl:return{byteLength:1,components:1};case $i:case Al:case hn:return{byteLength:2,components:1};case Ca:case Ia:return{byteLength:2,components:4};case cn:case Ra:case qe:return{byteLength:4,components:1};case El:case wl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ou(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function W2(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let M=u[f],p=u[g];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,M=u.length;g<M;g++){let p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var X2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q2=`#ifdef USE_ALPHAHASH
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
#endif`,Y2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K2=`#ifdef USE_AOMAP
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
#endif`,j2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,e0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m0=`#define PI 3.141592653589793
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
} // validated`,g0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,F0=`#ifdef USE_ANISOTROPY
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,V0=`uniform sampler2D dfgLUT;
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
}`,H0=`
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
#endif`,W0=`#if defined( RE_IndirectDiffuse )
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
#endif`,X0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ed=`#if defined( USE_POINTS_UV )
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
#endif`,nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,id=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rd=`#if defined( USE_MORPHCOLORS )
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
#endif`,ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`#ifdef USE_MORPHTARGETS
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
#endif`,ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pd=`#ifdef USE_NORMALMAP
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
#endif`,md=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Md=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ld=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Td=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ed=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rd=`float getShadowMask() {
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
}`,Cd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Id=`#ifdef USE_SKINNING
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
#endif`,Pd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dd=`#ifdef USE_SKINNING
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
#endif`,Nd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ud=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Od=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bd=`#ifdef USE_TRANSMISSION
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
#endif`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xd=`uniform sampler2D t2D;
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
}`,qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yd=`uniform float backgroundBlurriness;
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`#include <common>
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
}`,Kd=`#if DEPTH_PACKING == 3200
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
}`,jd=`#define DISTANCE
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
}`,t1=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`uniform float scale;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define MATCAP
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
}`,h1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,d1=`#define NORMAL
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
}`,f1=`#define PHONG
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
}`,p1=`#define PHONG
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
}`,m1=`#define STANDARD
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
}`,g1=`#define STANDARD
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
}`,Q1=`#define TOON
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
}`,_1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,M1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,S1=`uniform float rotation;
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
}`,qt={alphahash_fragment:X2,alphahash_pars_fragment:q2,alphamap_fragment:Y2,alphamap_pars_fragment:Z2,alphatest_fragment:J2,alphatest_pars_fragment:$2,aomap_fragment:K2,aomap_pars_fragment:j2,batching_pars_vertex:t0,batching_vertex:e0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:s0,iridescence_fragment:r0,bumpmap_pars_fragment:a0,clipping_planes_fragment:o0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:d0,color_pars_vertex:f0,color_vertex:p0,common:m0,defaultnormal_vertex:g0,displacementmap_pars_vertex:Q0,displacementmap_vertex:_0,emissivemap_fragment:x0,emissivemap_pars_fragment:M0,colorspace_fragment:v0,colorspace_pars_fragment:y0,envmap_fragment:S0,envmap_common_pars_fragment:L0,envmap_pars_fragment:b0,envmap_pars_vertex:T0,envmap_physical_pars_fragment:F0,envmap_vertex:A0,fog_vertex:E0,fog_pars_vertex:w0,fog_fragment:R0,fog_pars_fragment:C0,gradientmap_pars_fragment:I0,lightmap_pars_fragment:P0,lights_lambert_fragment:D0,lights_lambert_pars_fragment:N0,lights_pars_begin:U0,lights_toon_fragment:O0,lights_toon_pars_fragment:B0,lights_phong_fragment:z0,lights_phong_pars_fragment:k0,lights_physical_fragment:G0,lights_physical_pars_fragment:V0,lights_fragment_begin:H0,lights_fragment_maps:W0,lights_fragment_end:X0,lightprobes_pars_fragment:q0,logdepthbuf_fragment:Y0,logdepthbuf_pars_fragment:Z0,logdepthbuf_pars_vertex:J0,logdepthbuf_vertex:$0,map_fragment:K0,map_pars_fragment:j0,map_particle_fragment:td,map_particle_pars_fragment:ed,metalnessmap_fragment:nd,metalnessmap_pars_fragment:id,morphinstance_vertex:sd,morphcolor_vertex:rd,morphnormal_vertex:ad,morphtarget_pars_vertex:od,morphtarget_vertex:ld,normal_fragment_begin:cd,normal_fragment_maps:hd,normal_pars_fragment:ud,normal_pars_vertex:dd,normal_vertex:fd,normalmap_pars_fragment:pd,clearcoat_normal_fragment_begin:md,clearcoat_normal_fragment_maps:gd,clearcoat_pars_fragment:Qd,iridescence_pars_fragment:_d,opaque_fragment:xd,packing:Md,premultiplied_alpha_fragment:vd,project_vertex:yd,dithering_fragment:Sd,dithering_pars_fragment:Ld,roughnessmap_fragment:bd,roughnessmap_pars_fragment:Td,shadowmap_pars_fragment:Ad,shadowmap_pars_vertex:Ed,shadowmap_vertex:wd,shadowmask_pars_fragment:Rd,skinbase_vertex:Cd,skinning_pars_vertex:Id,skinning_vertex:Pd,skinnormal_vertex:Dd,specularmap_fragment:Nd,specularmap_pars_fragment:Ud,tonemapping_fragment:Fd,tonemapping_pars_fragment:Od,transmission_fragment:Bd,transmission_pars_fragment:zd,uv_pars_fragment:kd,uv_pars_vertex:Gd,uv_vertex:Vd,worldpos_vertex:Hd,background_vert:Wd,background_frag:Xd,backgroundCube_vert:qd,backgroundCube_frag:Yd,cube_vert:Zd,cube_frag:Jd,depth_vert:$d,depth_frag:Kd,distance_vert:jd,distance_frag:t1,equirect_vert:e1,equirect_frag:n1,linedashed_vert:i1,linedashed_frag:s1,meshbasic_vert:r1,meshbasic_frag:a1,meshlambert_vert:o1,meshlambert_frag:l1,meshmatcap_vert:c1,meshmatcap_frag:h1,meshnormal_vert:u1,meshnormal_frag:d1,meshphong_vert:f1,meshphong_frag:p1,meshphysical_vert:m1,meshphysical_frag:g1,meshtoon_vert:Q1,meshtoon_frag:_1,points_vert:x1,points_frag:M1,shadow_vert:v1,shadow_frag:y1,sprite_vert:S1,sprite_frag:L1},lr=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Es(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ee,blending:gi});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===_i&&(e.minFilter=Fe),new qi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qi(1,10,null),this._boxMesh=new me(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===On||t.mapping===Kn?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _o(i,t,e){return new lr(i,{minFilter:_i,generateMipmaps:t,type:hn,colorSpace:gs,depthBuffer:e})}function es(i,t,e){return new yn({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ee,blending:gi,depthTest:!1,depthWrite:!1})}function zh(i){return es(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kh(i){return es(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var b1=256,Gh=256,T1=512,Wl=class{constructor(t){this._cubeMapGenerator=new Qo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(po(6/r),16),b1),o=Math.min(2*a,Gh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_o(a,!1,!1),n.texture.minFilter=Fe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===On||t.mapping===Kn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(po(s),Gh),T1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_o(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A1(){return es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},An={basic:{uniforms:De([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:De([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:De([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:De([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:De([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:De([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:De([Mt.points,Mt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:De([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:De([Mt.common,Mt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:De([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:De([Mt.sprite,Mt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:De([Mt.common,Mt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:De([Mt.lights,Mt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};An.physical={uniforms:De([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var mo={r:0,b:0,g:0},E1=new oe,lu=new Gt;lu.set(-1,0,0,0,1,0,0,0,1);function w1(i,t,e,n,s,r){let a=new Dt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function M(E){let L=E.isScene===!0?E.background:null;if(L&&L.isTexture){let m=L.mapping;(m===On||m===Kn||m===$s||m===Ks)&&E.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=p(E):L=t.get(L)}return L}function p(E){let L=E.background,m=f.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(E,m));let v=E.backgroundBlurriness;if(m.texture!==L||m.version!==L.pmremVersion||m.blurriness!==v){let I=L.image;if(!(I&&(L.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Wl(i)),m.renderTarget=g.fromTexture(L,v,m.renderTarget),m.texture!==L&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),L.addEventListener("dispose",m.onTextureDispose),m.texture=L),m.version=L.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function Q(E){let L=!1,m=M(E);m===null?T(a,o):m&&m.isColor&&(T(m,1),L=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,L){let m=M(L);m&&m.isCubeTexture?(c===void 0&&(c=new me(new vn(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Mi(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Ee,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(L.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lu),c.material.toneMapped=ee.getTransfer(m.colorSpace)!==ae,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new me(new Fn(2,2),new yn({name:"BackgroundMaterial",uniforms:Mi(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=ee.getTransfer(m.colorSpace)!==ae,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,L){E.getRGB(mo,Bl(i)),e.buffers.color.setClear(mo.r,mo.g,mo.b,L,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,L=1){a.set(E),o=L,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:Q,addToRenderList:b,dispose:S}}function R1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,V,P,z,k){let Z=!1,B=d(D,z,P,V);r!==B&&(r=B,c(r.object)),Z=f(D,z,P,k),Z&&g(D,z,P,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,S(D,V,P,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,V,P,z){let k=z.wireframe===!0,Z=n[V.id];Z===void 0&&(Z={},n[V.id]=Z);let B=D.isInstancedMesh===!0?D.id:0,K=Z[B];K===void 0&&(K={},Z[B]=K);let H=K[P.id];H===void 0&&(H={},K[P.id]=H);let j=H[k];return j===void 0&&(j=u(l()),H[k]=j),j}function u(D){let V=[],P=[],z=[];for(let k=0;k<e;k++)V[k]=0,P[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:P,attributeDivisors:z,object:D,attributes:{},index:null}}function f(D,V,P,z){let k=r.attributes,Z=V.attributes,B=0,K=P.getAttributes();for(let H in K)if(K[H].location>=0){let ht=k[H],yt=Z[H];if(yt===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),ht===void 0||ht.attribute!==yt||yt&&ht.data!==yt.data)return!0;B++}return r.attributesNum!==B||r.index!==z}function g(D,V,P,z){let k={},Z=V.attributes,B=0,K=P.getAttributes();for(let H in K)if(K[H].location>=0){let ht=Z[H];ht===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor));let yt={};yt.attribute=ht,ht&&ht.data&&(yt.data=ht.data),k[H]=yt,B++}r.attributes=k,r.attributesNum=B,r.index=z}function M(){let D=r.newAttributes;for(let V=0,P=D.length;V<P;V++)D[V]=0}function p(D){Q(D,0)}function Q(D,V){let P=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;P[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),k[D]!==V&&(i.vertexAttribDivisor(D,V),k[D]=V)}function b(){let D=r.newAttributes,V=r.enabledAttributes;for(let P=0,z=V.length;P<z;P++)V[P]!==D[P]&&(i.disableVertexAttribArray(P),V[P]=0)}function T(D,V,P,z,k,Z,B){B===!0?i.vertexAttribIPointer(D,V,P,k,Z):i.vertexAttribPointer(D,V,P,z,k,Z)}function S(D,V,P,z){M();let k=z.attributes,Z=P.getAttributes(),B=V.defaultAttributeValues;for(let K in Z){let H=Z[K];if(H.location>=0){let j=k[K];if(j===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){let ht=j.normalized,yt=j.itemSize,Vt=t.get(j);if(Vt===void 0)continue;let X=Vt.buffer,gt=Vt.type,Lt=Vt.bytesPerElement,It=gt===i.INT||gt===i.UNSIGNED_INT||j.gpuType===Ra;if(j.isInterleavedBufferAttribute){let Qt=j.data,Pt=Qt.isInterleavedBuffer===!0?Qt.stride:Qt.itemSize,de=j.offset;if(Qt.isInstancedInterleavedBuffer||Qt.isInstancedBufferAttribute){for(let Nt=0;Nt<H.locationSize;Nt++)Q(H.location+Nt,Qt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Qt.meshPerAttribute*Qt.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)p(H.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Nt=0;Nt<H.locationSize;Nt++)T(H.location+Nt,yt/H.locationSize,gt,ht,Pt*Lt,(de+yt/H.locationSize*Nt)*Lt,It)}else{if(j.isInstancedBufferAttribute){for(let Qt=0;Qt<H.locationSize;Qt++)Q(H.location+Qt,j.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Qt=0;Qt<H.locationSize;Qt++)p(H.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Qt=0;Qt<H.locationSize;Qt++)T(H.location+Qt,yt/H.locationSize,gt,ht,yt*Lt,yt/H.locationSize*Qt*Lt,It)}}else if(B!==void 0){let ht=B[K];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(H.location,ht);break;case 3:i.vertexAttrib3fv(H.location,ht);break;case 4:i.vertexAttrib4fv(H.location,ht);break;default:i.vertexAttrib1fv(H.location,ht)}}}}b()}function E(){I();for(let D in n){let V=n[D];for(let P in V){let z=V[P];for(let k in z){let Z=z[k];for(let B in Z)h(Z[B].object),delete Z[B];delete z[k]}}delete n[D]}}function L(D){if(n[D.id]===void 0)return;let V=n[D.id];for(let P in V){let z=V[P];for(let k in z){let Z=z[k];for(let B in Z)h(Z[B].object),delete Z[B];delete z[k]}}delete n[D.id]}function m(D){for(let V in n){let P=n[V];for(let z in P){let k=P[z];if(k[D.id]===void 0)continue;let Z=k[D.id];for(let B in Z)h(Z[B].object),delete Z[B];delete k[D.id]}}}function v(D){for(let V in n){let P=n[V],z=D.isInstancedMesh===!0?D.id:0,k=P[z];if(k!==void 0){for(let Z in k){let B=k[Z];for(let K in B)h(B[K].object),delete B[K];delete k[Z]}delete P[z],Object.keys(P).length===0&&delete n[V]}}}function I(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:L,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:p,disableUnusedAttributes:b}}function C1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==un&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let v=m===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==ze&&m!==qe&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),Q=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:Q,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:S,maxSamples:E,samples:L}}function P1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new an,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,M=d.clipIntersection,p=d.clipShadows,Q=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,T=b*4,S=Q.clippingState||null;l.value=S,S=h(g,u,T,f);for(let E=0;E!==T;++E)S[E]=e[E];Q.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let M=d!==null?d.length:0,p=null;if(M!==0){if(p=l.value,g!==!0||p===null){let Q=f+M*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<Q)&&(p=new Float32Array(Q));for(let T=0,S=f;T!==M;++T,S+=4)a.copy(d[T]).applyMatrix4(b,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Vh=256,D1=3,N1=20,cu=256,hu=16,U1=3,F1=new N,O1=new Dt,ts=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=F1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(O1));let p=new qi(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vh,po(t))}_fromTexture(t,e){t.mapping===On||t.mapping===Kn?this._setSize(t.image.length===0?Vh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_o(t,!1,!1),n=Math.log2(t)-D1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_o(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B1(),this._integrationMaterial=z1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-U1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(cu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=k1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function B1(){return es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cu}u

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
	`)}function z1(){return es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hu}},`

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
	`)}function k1(){return es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N1}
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
	`)}function G1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===$s||f===Ks)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let M=new lr(g.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===$s||f===Ks,M=f===On||f===Kn;if(g||M){let p=e.get(u),Q=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==Q)return n===null&&(n=new ts(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let b=u.image;return g&&b&&b.height>0||M&&b&&l(b)?(n===null&&(n=new ts(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===$s?u.mapping=On:f===Ks&&(u.mapping=Kn),u}function l(u){let f=0,g=6;for(let M=0;M<g;M++)u[M]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function V1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Je("WebGLRenderer: "+n+" extension not supported."),s}}}function H1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let M=r.get(g);M&&(t.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(g){let M=g.attributes;for(let p in M)t.update(M[p],i.ARRAY_BUFFER)}function d(g){let M=g.index,p=g.attributes.position,Q=0;if(p===void 0)return;let b=M!==null?M.count:p.count-1,T=p.count>=65535?Ss:ys,S=new T(Math.ceil(b/3)*6,1),E=S.array;if(M!==null){let m=M.array;Q=M.version;for(let v=0,I=0;v<b;v+=3){let w=m[v+0],D=m[v+1],V=m[v+2];E[I++]=w,E[I++]=D,E[I++]=D,E[I++]=V,E[I++]=V,E[I++]=w}}else{Q=p.version;for(let m=0,v=0;m<b;m+=3){let I=m+0,w=m+1,D=m+2;E[v++]=I,E[v++]=w,E[v++]=w,E[v++]=D,E[v++]=D,E[v++]=I}}S.version=Q;let L=r.get(g);L&&t.remove(L),r.set(g,S)}function u(g){let M=r.get(g);if(M){let p=g.index;p!==null&&M.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function W1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let p=0;p<f;p++)M+=u[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function q1(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],Q=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let S=o.attributes.position.count*T,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let L=new Float32Array(S*E*4*d),m=new xs(L,S,E,d);m.type=qe,m.needsUpdate=!0;let v=T*4;for(let w=0;w<d;w++){let D=p[w],V=Q[w],P=b[w],z=S*E*4*w;for(let k=0;k<D.count;k++){let Z=k*v;f===!0&&(s.fromBufferAttribute(D,k),L[z+Z+0]=s.x,L[z+Z+1]=s.y,L[z+Z+2]=s.z,L[z+Z+3]=0),g===!0&&(s.fromBufferAttribute(V,k),L[z+Z+4]=s.x,L[z+Z+5]=s.y,L[z+Z+6]=s.z,L[z+Z+7]=0),M===!0&&(s.fromBufferAttribute(P,k),L[z+Z+8]=s.x,L[z+Z+9]=s.y,L[z+Z+10]=s.z,L[z+Z+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new rt(S,E)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Y1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Z1={[_l]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[Ml]:"CINEON_TONE_MAPPING",[vl]:"ACES_FILMIC_TONE_MAPPING",[Sl]:"AGX_TONE_MAPPING",[Js]:"NEUTRAL_TONE_MAPPING",[yl]:"CUSTOM_TONE_MAPPING"};function J1(i,t,e,n,s,r){let a=new He(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new $e;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let d=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new me(h,d),f=new qs(-1,1,1,-1,0,1),g=null,M=null,p=!1,Q,b=null,T=[],S=!1,E=performance.now();this.setSize=function(L,m){a.setSize(L,m),o!==null&&o.setSize(L,m),l!==null&&l.setSize(L,m);for(let v=0;v<T.length;v++){let I=T[v];I.setSize&&I.setSize(L,m)}},this.setEffects=function(L){T=L,S=T.length>0&&T[0].isRenderPass===!0;let m=a.width,v=a.height;T.length>0&&o===null&&(o=new He(m,v,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new He(m,v,{type:hn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(w=>w.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Un(m,v),r===!0&&(c.format=bn,c.type=xi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let w=0;w<T.length;w++){let D=T[w];D.setSize&&D.setSize(m,v),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(L,m){if(p||L.toneMapping===Ln&&T.length===0)return!1;if(b=m,m!==null){let v=m.width,I=m.height;(a.width!==v||a.height!==I)&&this.setSize(v,I)}return S===!1&&L.setRenderTarget(a),Q=L.toneMapping,L.toneMapping=Ln,!0},this.hasRenderPass=function(){return S},this.end=function(L){L.toneMapping=Q,p=!0;let m=performance.now(),v=(m-E)/1e3;E=m;let I=a,w=o;for(let D=0;D<T.length;D++){let V=T[D];V.enabled!==!1&&(V.render(L,w,I,v),V.needsSwap!==!1&&(I=w,w=w===o?l:o))}if(g!==L.outputColorSpace||M!==L.toneMapping){g=L.outputColorSpace,M=L.toneMapping,d.defines={},ee.getTransfer(g)===ae&&(d.defines.SRGB_TRANSFER="");let D=Z1[M];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,L.setRenderTarget(b),L.render(u,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var uu=new Oe,du=new Un(1,1),fu=new ws(1),pu=new xs,mu=new ra,gu=new Es,Hh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hh[s];if(r===void 0&&(r=new Float32Array(s),Hh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mo(i,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function t3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function e3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;Yh.set(n),i.uniformMatrix2fv(this.addr,!1,Yh),Te(e,n)}}function n3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),Te(e,n)}}function i3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;Xh.set(n),i.uniformMatrix4fv(this.addr,!1,Xh),Te(e,n)}}function s3(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function a3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function o3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function l3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function h3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function u3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function vo(i){return i.version===0&&(i.compareFunction=Dl,i.needsUpdate=!0),i}function d3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vo(du):r=uu,e.setTexture2D(t||r,s)}function f3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mu,s)}function p3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vo(fu):r=gu,e.setTextureCube(t||r,s)}function m3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pu,s)}function g3(i){switch(i){case 5126:return $1;case 35664:return K1;case 35665:return j1;case 35666:return t3;case 35674:return e3;case 35675:return n3;case 35676:return i3;case 5124:case 35670:return s3;case 35667:case 35671:return r3;case 35668:case 35672:return a3;case 35669:case 35673:return o3;case 5125:return l3;case 36294:return c3;case 36295:return h3;case 36296:return u3;case 35678:case 36198:case 36298:case 36306:case 35682:return d3;case 35679:case 36299:case 36307:return f3;case 35680:case 36300:case 36308:case 36293:return p3;case 36289:case 36303:case 36311:case 36292:return m3}}function Q3(i,t){i.uniform1fv(this.addr,t)}function _3(i,t){let e=ns(t,this.size,2);i.uniform2fv(this.addr,e)}function x3(i,t){let e=ns(t,this.size,3);i.uniform3fv(this.addr,e)}function M3(i,t){let e=ns(t,this.size,4);i.uniform4fv(this.addr,e)}function v3(i,t){let e=ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y3(i,t){let e=ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function S3(i,t){let e=ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L3(i,t){i.uniform1iv(this.addr,t)}function b3(i,t){i.uniform2iv(this.addr,t)}function T3(i,t){i.uniform3iv(this.addr,t)}function A3(i,t){i.uniform4iv(this.addr,t)}function E3(i,t){i.uniform1uiv(this.addr,t)}function w3(i,t){i.uniform2uiv(this.addr,t)}function R3(i,t){i.uniform3uiv(this.addr,t)}function C3(i,t){i.uniform4uiv(this.addr,t)}function I3(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vo(du):a=uu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function P3(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mu,r[a])}function D3(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vo(fu):a=gu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function N3(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pu,r[a])}function U3(i){switch(i){case 5126:return Q3;case 35664:return _3;case 35665:return x3;case 35666:return M3;case 35674:return v3;case 35675:return y3;case 35676:return S3;case 5124:case 35670:return L3;case 35667:case 35671:return b3;case 35668:case 35672:return T3;case 35669:case 35673:return A3;case 5125:return E3;case 36294:return w3;case 36295:return R3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return I3;case 35679:case 36299:case 36307:return P3;case 35680:case 36300:case 36308:case 36293:return D3;case 36289:case 36303:case 36311:case 36292:return N3}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=g3(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U3(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vl=/(\w+)(\])?(\[|\.)?/g;function Zh(i,t){i.seq.push(t),i.map[t.id]=t}function F3(i,t,e){let n=i.name,s=n.length;for(Vl.lastIndex=0;;){let r=Vl.exec(n),a=Vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zh(e,c===void 0?new Xl(o,i,t):new ql(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Yl(o),Zh(e,d)),e=d}}}var ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);F3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Jh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O3=37297,B3=0;function z3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var $h=new Gt;function k3(i){ee._getMatrix($h,ee.workingColorSpace,i);let t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Qs:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+z3(i.getShaderSource(t),o)}else return r}function G3(i,t){let e=k3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V3={[_l]:"Linear",[xl]:"Reinhard",[Ml]:"Cineon",[vl]:"ACESFilmic",[Sl]:"AgX",[Js]:"Neutral",[yl]:"Custom"};function H3(i,t){let e=V3[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var go=new N;function W3(){ee.getLuminanceCoefficients(go);let i=go.x.toFixed(4),t=go.y.toFixed(4),e=go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function q3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function or(i){return i!==""}function jh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(Z3,J3)}function J3(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zl(e)}var $3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace($3,K3)}function K3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var j3={[mi]:"SHADOWMAP_TYPE_PCF",[Yi]:"SHADOWMAP_TYPE_VSM"};function tf(i){return j3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ef={[Kn]:"ENVMAP_MODE_REFRACTION"};function nf(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ef[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sf={[Ea]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function rf(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sf[i.combine]||"ENVMAP_BLENDING_NONE"}function af(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tf(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nf(e),d=rf(e),u=X3(e),f=q3(r),g=s.createProgram(),M,p,Q=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(or).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(or).join(`
`),p.length>0&&(p+=`
`)):(M=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?qt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?H3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,G3("linearToOutputTexel",e.outputColorSpace),W3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),a=Zl(a),a=jh(a,e),a=tu(a,e),o=Zl(o),o=jh(o,e),o=tu(o,e),a=eu(a),o=eu(o),e.isRawShaderMaterial!==!0&&(Q=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=Q+M+a,T=Q+p+o,S=Jh(s,s.VERTEX_SHADER,b),E=Jh(s,s.FRAGMENT_SHADER,T);s.attachShader(g,S),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(E)||"",z=D.trim(),k=V.trim(),Z=P.trim(),B=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,E);else{let H=Kh(s,S,"vertex"),j=Kh(s,E,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+H+`
`+j)}else z!==""?Ot("WebGLProgram: Program Info Log:",z):(k===""||Z==="")&&(K=!1);K&&(w.diagnostics={runnable:B,programLog:z,vertexShader:{log:k,prefix:M},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(S),s.deleteShader(E),m=new ji(s,g),v=Y3(s,g)}let m;this.getUniforms=function(){return m===void 0&&L(this),m};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,O3)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var of=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $l(t),e.set(t,n)),n}},$l=class{constructor(t){this.id=of++,this.code=t,this.usedTimes=0}};function lf(i){return i===jn||i===ir||i===sr}function cf(i,t,e,n,s,r){let a=new Ms,o=new Jl,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,v,I,w,D,V){let P=w.fog,z=D.geometry,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=t.get(m.envMap||k,Z),K=u[m.type],H=n.precision;m.precision!==null&&(H=n.getMaxPrecision(m.precision),H!==m.precision&&Ot("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ht=j!==void 0?j.length:0,yt=0;z.morphAttributes.position!==void 0&&(yt=1),z.morphAttributes.normal!==void 0&&(yt=2),z.morphAttributes.color!==void 0&&(yt=3);let Vt,X,gt,Lt;if(K){let xt=An[K];Vt=xt.vertexShader,X=xt.fragmentShader}else{Vt=m.vertexShader,X=m.fragmentShader;let xt=o.getVertexShaderStage(m),Xt=o.getFragmentShaderStage(m);o.update(m,xt,Xt),gt=xt.id,Lt=Xt.id}let It=i.getRenderTarget(),Qt=i.state.buffers.depth.getReversed(),Pt=D.isInstancedMesh===!0,de=D.isBatchedMesh===!0,Nt=!!m.map,Yt=!!m.matcap,ne=!!B,$=ne&&B.isPMREMTexture===!0,lt=!!m.aoMap,st=!!m.lightMap,St=!!m.bumpMap&&m.wireframe===!1,pt=!!m.normalMap,Ht=!!m.displacementMap,Rt=!!m.emissiveMap,Jt=!!m.metalnessMap,jt=!!m.roughnessMap,se=m.anisotropy>0,C=m.clearcoat>0,Me=m.diffuseRoughness>0,$t=m.dispersion>0,le=m.retroreflectivity>0,at=m.iridescence>0,_e=m.sheen>0,Ut=m.transmission>0,kt=se&&!!m.anisotropyMap,y=C&&!!m.clearcoatMap,_=C&&!!m.clearcoatNormalMap,U=C&&!!m.clearcoatRoughnessMap,tt=Me&&!!m.diffuseRoughnessMap,J=at&&!!m.iridescenceMap,ot=at&&!!m.iridescenceThicknessMap,ut=_e&&!!m.sheenColorMap,q=_e&&!!m.sheenRoughnessMap,Y=!!m.specularMap,ct=!!m.specularColorMap,bt=!!m.specularIntensityMap,A=Ut&&!!m.transmissionMap,W=Ut&&!!m.thicknessMap,et=!!m.gradientMap,it=!!m.alphaMap,mt=m.alphaTest>0,_t=!!m.alphaHash,Bt=!!m.extensions,nt=Ln;m.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Wt=$?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,wt={shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:Vt,fragmentShader:X,defines:m.defines,customVertexShaderID:gt,customFragmentShaderID:Lt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:de,batchingColor:de&&D._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&D.instanceColor!==null,instancingMorph:Pt&&D.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Nt,matcap:Yt,envMap:ne,envMapMode:ne&&B.mapping,envMapPMREM:$,envMapMaxLod:$?Wt.length-1:null,envMapSize:$?Wt[0].width:null,aoMap:lt,lightMap:st,bumpMap:St,normalMap:pt,displacementMap:Ht,emissiveMap:Rt,normalMapObjectSpace:pt&&m.normalMapType===Mh,normalMapTangentSpace:pt&&m.normalMapType===rr,packedNormalMap:pt&&m.normalMapType===rr&&lf(m.normalMap.format),metalnessMap:Jt,roughnessMap:jt,anisotropy:se,anisotropyMap:kt,clearcoat:C,clearcoatMap:y,clearcoatNormalMap:_,clearcoatRoughnessMap:U,diffuseRoughness:Me,diffuseRoughnessMap:tt,dispersion:$t,retroreflection:le,iridescence:at,iridescenceMap:J,iridescenceThicknessMap:ot,sheen:_e,sheenColorMap:ut,sheenRoughnessMap:q,specularMap:Y,specularColorMap:ct,specularIntensityMap:bt,transmission:Ut,transmissionMap:A,thicknessMap:W,gradientMap:et,opaque:m.transparent===!1&&m.blending===Zi&&m.alphaToCoverage===!1,alphaMap:it,alphaTest:mt,alphaHash:_t,combine:m.combine,mapUv:Nt&&f(m.map.channel),aoMapUv:lt&&f(m.aoMap.channel),lightMapUv:st&&f(m.lightMap.channel),bumpMapUv:St&&f(m.bumpMap.channel),normalMapUv:pt&&f(m.normalMap.channel),displacementMapUv:Ht&&f(m.displacementMap.channel),emissiveMapUv:Rt&&f(m.emissiveMap.channel),metalnessMapUv:Jt&&f(m.metalnessMap.channel),roughnessMapUv:jt&&f(m.roughnessMap.channel),anisotropyMapUv:kt&&f(m.anisotropyMap.channel),clearcoatMapUv:y&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(m.sheenRoughnessMap.channel),specularMapUv:Y&&f(m.specularMap.channel),specularColorMapUv:ct&&f(m.specularColorMap.channel),specularIntensityMapUv:bt&&f(m.specularIntensityMap.channel),transmissionMapUv:A&&f(m.transmissionMap.channel),thicknessMapUv:W&&f(m.thicknessMap.channel),alphaMapUv:it&&f(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pt||se),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Nt||it),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&pt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Qt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:yt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Nt&&m.map.isVideoTexture===!0&&ee.getTransfer(m.map.colorSpace)===ae,decodeVideoTextureEmissive:Rt&&m.emissiveMap.isVideoTexture===!0&&ee.getTransfer(m.emissiveMap.colorSpace)===ae,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Sn,flipSided:m.side===Ee,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Bt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&m.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function M(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)v.push(I),v.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(p(v,m),Q(v,m)),v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function Q(m,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function b(m){let v=u[m.type],I;if(v){let w=An[v];I=Fh.clone(w.uniforms)}else I=m.uniforms;return I}function T(m,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new af(i,v,m,s),c.push(I),h.set(v,I)),I}function S(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function L(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:b,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:L}}function hf(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,M,p,Q){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:Q},i[t]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=g,b.materialVariant=a(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=p,b.group=Q),t++,b}function l(u,f,g,M,p,Q,b){b.reversedDepth===!0&&(p=-p);let T=o(u,f,g,M,p,Q);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(u,f,g,M,p,Q){let b=o(u,f,g,M,p,Q);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function h(u,f){e.length>1&&e.sort(u||uf),n.length>1&&n.sort(f||iu),s.length>1&&s.sort(f||iu)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function df(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new su,i.set(n,[a])):s>=r.length?(a=new su,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ff(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Dt};break;case"SpotLight":e={position:new N,direction:new N,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function pf(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var mf=0;function gf(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qf(i){let t=new ff,e=pf(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new oe,a=new oe;function o(c){let h=0,d=0,u=0,f=0,g=0,M=0,p=0,Q=0,b=0,T=0,S=0,E=0,L=0,m=0,v=0,I=0;c.sort(gf);for(let D=0,V=c.length;D<V;D++){let P=c[D],z=P.color,k=P.intensity,Z=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===jn?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*k,d+=z.g*k,u+=z.b*k;else if(P.isSunLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=j,n.sunShadowMap[g]=B;let ht=H.getViewportCount();for(let yt=0;yt<ht;yt++)n.sunShadowMatrix[M+yt]=H.getMatrix(yt),n.sunShadowCascade[M+yt]=H._cascadeData[yt];M+=ht,g++}n.sun[f]=K,f++}else if(P.isDirectionalLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=P.shadow.matrix,E++}n.directional[p]=K,p++}else if(P.isSpotLight){let K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(z).multiplyScalar(k),K.distance=Z,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[b]=K;let H=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,H.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[b]=H.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,n.spotShadow[b]=j,n.spotShadowMap[b]=B,m++}b++}else if(P.isRectAreaLight){let K=t.get(P);K.color.copy(z).multiplyScalar(k),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=K,T++}else if(P.isPointLight){let K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,n.pointShadow[Q]=j,n.pointShadowMap[Q]=B,n.pointShadowMatrix[Q]=P.shadow.matrix,L++}n.point[Q]=K,Q++}else if(P.isHemisphereLight){let K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(k),K.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[S]=K,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let w=n.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==Q||w.spotLength!==b||w.rectAreaLength!==T||w.hemiLength!==S||w.numSunShadows!==g||w.numDirectionalShadows!==E||w.numPointShadows!==L||w.numSpotShadows!==m||w.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=T,n.point.length=Q,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,w.sunLength=f,w.directionalLength=p,w.pointLength=Q,w.spotLength=b,w.rectAreaLength=T,w.hemiLength=S,w.numSunShadows=g,w.numDirectionalShadows=E,w.numPointShadows=L,w.numSpotShadows=m,w.numSpotMaps=v,n.version=mf++)}function l(c,h){let d=0,u=0,f=0,g=0,M=0,p=0,Q=h.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let S=c[b];if(S.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(Q),d++}else if(S.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(Q),u++}else if(S.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(Q),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(Q),g++}else if(S.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(Q),a.identity(),r.copy(S.matrixWorld),r.premultiply(Q),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(Q),f++}else if(S.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(Q),p++}}}return{setup:o,setupView:l,state:n}}function ru(i){let t=new Qf(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _f(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ru(i),t.set(s,[o])):r>=a.length?(o=new ru(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var xf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mf=`uniform sampler2D shadow_pass;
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
}`,vf=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],yf=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],au=new oe,ar=new N,Hl=new N;function Sf(i,t,e){let n=new qn,s=new rt,r=new rt,a=new ue,o=new pa,l=new ma,c={},h=e.maxTextureSize,d={[$n]:Ee,[Ee]:$n,[Sn]:Sn},u=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:xf,fragmentShader:Mf}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new me(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mi;let Q=this.type;this.render=function(L,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;this.type===$c&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mi);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),V=i.state;V.setBlending(gi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let P=Q!==this.type;P&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=L.length;z<k;z++){let Z=L[z],B=Z.shadow;if(B===void 0){Ot("WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Yi){if(Z.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new He(s.x,s.y,{format:jn,type:hn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),B.map.texture.name=Z.name+".shadowMap",B.map.depthTexture=new Un(s.x,s.y,qe),B.map.depthTexture.name=Z.name+".shadowMapDepth",B.map.depthTexture.format=gn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qe,B.map.depthTexture.magFilter=Qe}else Z.isPointLight?(B.map=new lr(s.x),B.map.depthTexture=new ws(s.x,cn)):(B.map=new He(s.x,s.y),B.map.depthTexture=new Un(s.x,s.y,cn)),B.map.depthTexture.name=Z.name+".shadowMap",B.map.depthTexture.format=gn,this.type===mi?(B.map.depthTexture.compareFunction=H?Pl:Il,B.map.depthTexture.minFilter=Fe,B.map.depthTexture.magFilter=Fe):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qe,B.map.depthTexture.magFilter=Qe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Z.isPointLight!==!0&&B.updateMatrices(Z,v);let ht=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let yt=0;yt<j;yt++){let Vt=B.getCamera(yt);if(Z.isPointLight){let X=B.camera,gt=B.matrix,Lt=Z.distance||X.far;Lt!==X.far&&(X.far=Lt,X.updateProjectionMatrix()),ar.setFromMatrixPosition(Z.matrixWorld),X.position.copy(ar),Hl.copy(X.position),Hl.add(vf[yt]),X.up.copy(yf[yt]),X.lookAt(Hl),X.updateMatrixWorld(),gt.makeTranslation(-ar.x,-ar.y,-ar.z),au.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),B._frustum.setFromProjectionMatrix(au,X.coordinateSystem,X.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(B.map),i.clear());let X=B.getViewport(yt);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),V.viewport(a)}n=B.getFrustum(yt),S(m,v,Vt,Z,ht,this.type)}B.isPointLightShadow!==!0&&this.type===Yi&&b(B,v),B.needsUpdate=!1}Q=this.type,p.needsUpdate=!1,i.setRenderTarget(I,w,D)};function b(L,m){let v=t.update(M);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null?L.mapPass=new He(s.x,s.y,{format:jn,type:hn}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),u.uniforms.shadow_pass.value=L.map.depthTexture,u.uniforms.resolution.value.set(L.map.width,L.map.height),u.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(m,null,v,u,M,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(m,null,v,f,M,null)}function T(L,m,v,I){let w=null,D=v.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(D!==void 0)w=D;else if(w=v.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let V=w.uuid,P=m.uuid,z=c[V];z===void 0&&(z={},c[V]=z);let k=z[P];k===void 0&&(k=w.clone(),z[P]=k,m.addEventListener("dispose",E)),w=k}if(w.visible=m.visible,w.wireframe=m.wireframe,I===Yi?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:d[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let V=i.properties.get(w);V.light=v}return w}function S(L,m,v,I,w,D){if(L.visible===!1)return;if(L.layers.test(w)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&D===Yi)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,L.matrixWorld);let z=t.update(L),k=L.material;if(Array.isArray(k)){let Z=z.groups;for(let B=0,K=Z.length;B<K;B++){let H=Z[B],j=k[H.materialIndex];if(j&&j.visible){let ht=T(L,j,I,D);L.onBeforeShadow(i,L,m,v,z,ht,H),i.renderBufferDirect(v,null,z,ht,L,H),L.onAfterShadow(i,L,m,v,z,ht,H)}}}else if(k.visible){let Z=T(L,k,I,D);L.onBeforeShadow(i,L,m,v,z,Z,null),i.renderBufferDirect(v,null,z,Z,L,null),L.onAfterShadow(i,L,m,v,z,Z,null)}}let P=L.children;for(let z=0,k=P.length;z<k;z++)S(P[z],m,v,I,w,D)}function E(L){L.target.removeEventListener("dispose",E);for(let v in c){let I=c[v],w=L.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function Lf(i,t){function e(){let A=!1,W=new ue,et=null,it=new ue(0,0,0,0);return{setMask:function(mt){et!==mt&&!A&&(i.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){A=mt},setClear:function(mt,_t,Bt,nt,Wt){Wt===!0&&(mt*=nt,_t*=nt,Bt*=nt),W.set(mt,_t,Bt,nt),it.equals(W)===!1&&(i.clearColor(mt,_t,Bt,nt),it.copy(W))},reset:function(){A=!1,et=null,it.set(-1,0,0,0)}}}function n(){let A=!1,W=!1,et=null,it=null,mt=null;return{setReversed:function(_t){if(W!==_t){let Bt=t.get("EXT_clip_control");_t?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),W=_t;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return W},setTest:function(_t){_t?Qt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(_t){et!==_t&&!A&&(i.depthMask(_t),et=_t)},setFunc:function(_t){if(W&&(_t=Ch[_t]),it!==_t){switch(_t){case Xr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case Jr:i.depthFunc(i.GEQUAL);break;case $r:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=_t}},setLocked:function(_t){A=_t},setClear:function(_t){mt!==_t&&(mt=_t,W&&(_t=1-_t),i.clearDepth(_t))},reset:function(){A=!1,et=null,it=null,mt=null,W=!1}}}function s(){let A=!1,W=null,et=null,it=null,mt=null,_t=null,Bt=null,nt=null,Wt=null;return{setTest:function(wt){A||(wt?Qt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(wt){W!==wt&&!A&&(i.stencilMask(wt),W=wt)},setFunc:function(wt,xt,Xt){(et!==wt||it!==xt||mt!==Xt)&&(i.stencilFunc(wt,xt,Xt),et=wt,it=xt,mt=Xt)},setOp:function(wt,xt,Xt){(_t!==wt||Bt!==xt||nt!==Xt)&&(i.stencilOp(wt,xt,Xt),_t=wt,Bt=xt,nt=Xt)},setLocked:function(wt){A=wt},setClear:function(wt){Wt!==wt&&(i.clearStencil(wt),Wt=wt)},reset:function(){A=!1,W=null,et=null,it=null,mt=null,_t=null,Bt=null,nt=null,Wt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],M=null,p=!1,Q=null,b=null,T=null,S=null,E=null,L=null,m=null,v=new Dt(0,0,0),I=0,w=!1,D=null,V=null,P=null,z=null,k=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=K>=2);let j=null,ht={},yt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),X=new ue().fromArray(yt),gt=new ue().fromArray(Vt);function Lt(A,W,et,it){let mt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(A,_t),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<et;Bt++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(W+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return _t}let It={};It[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Qt(i.DEPTH_TEST),a.setFunc(Oi),pt(!1),Ht(fl),Qt(i.CULL_FACE),st(gi);function Qt(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function Pt(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function de(A,W){return A===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===W&&u[i.READ_FRAMEBUFFER]===W?!1:(i.bindFramebuffer(i.FRAMEBUFFER,W),u[i.DRAW_FRAMEBUFFER]=W,u[i.READ_FRAMEBUFFER]=W,!0):u[A]===W?!1:(i.bindFramebuffer(A,W),u[A]=W,!0)}function Nt(A){return A===i.FRAMEBUFFER&&(A=i.DRAW_FRAMEBUFFER),u[A]||null}function Yt(A,W){let et=g,it=!1;if(A){et=f.get(W),et===void 0&&(et=[],f.set(W,et));let mt=A.textures;if(et.length!==mt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Bt=mt.length;_t<Bt;_t++)et[_t]=i.COLOR_ATTACHMENT0+_t;et.length=mt.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function ne(A){return M!==A?(i.useProgram(A),M=A,!0):!1}let $={[Qi]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[th]:i.FUNC_REVERSE_SUBTRACT};$[eh]=i.MIN,$[nh]=i.MAX;let lt={[ih]:i.ZERO,[sh]:i.ONE,[rh]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[uh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[oh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[Ql]:i.ONE_MINUS_SRC_ALPHA,[hh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[fh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function st(A,W,et,it,mt,_t,Bt,nt,Wt,wt){if(A===gi){p===!0&&(Pt(i.BLEND),p=!1);return}if(p===!1&&(Qt(i.BLEND),p=!0),A!==Kc){if(A!==Q||wt!==w){if((b!==Qi||E!==Qi)&&(i.blendEquation(i.FUNC_ADD),b=Qi,E=Qi),wt)switch(A){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",A);break}else switch(A){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",A);break}T=null,S=null,L=null,m=null,v.set(0,0,0),I=0,Q=A,w=wt}return}mt=mt||W,_t=_t||et,Bt=Bt||it,(W!==b||mt!==E)&&(i.blendEquationSeparate($[W],$[mt]),b=W,E=mt),(et!==T||it!==S||_t!==L||Bt!==m)&&(i.blendFuncSeparate(lt[et],lt[it],lt[_t],lt[Bt]),T=et,S=it,L=_t,m=Bt),(nt.equals(v)===!1||Wt!==I)&&(i.blendColor(nt.r,nt.g,nt.b,Wt),v.copy(nt),I=Wt),Q=A,w=!1}function St(A,W){A.side===Sn?Pt(i.CULL_FACE):Qt(i.CULL_FACE);let et=A.side===Ee;W&&(et=!et),pt(et),A.blending===Zi&&A.transparent===!1?st(gi):st(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let it=A.stencilWrite;o.setTest(it),it&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Jt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Qt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(A){D!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),D=A)}function Ht(A){A!==Zc?(Qt(i.CULL_FACE),A!==V&&(A===fl?i.cullFace(i.BACK):A===Jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),V=A}function Rt(A){A!==P&&(B&&i.lineWidth(A),P=A)}function Jt(A,W,et){A?(Qt(i.POLYGON_OFFSET_FILL),(z!==W||k!==et)&&(z=W,k=et,a.getReversed()&&(W=-W,et=-et),i.polygonOffset(W,et))):Pt(i.POLYGON_OFFSET_FILL)}function jt(A){A?Qt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function se(A){A===void 0&&(A=i.TEXTURE0+Z-1),j!==A&&(i.activeTexture(A),j=A)}function C(A,W,et){et===void 0&&(j===null?et=i.TEXTURE0+Z-1:et=j);let it=ht[et];it===void 0&&(it={type:void 0,texture:void 0},ht[et]=it),(it.type!==A||it.texture!==W)&&(j!==et&&(i.activeTexture(et),j=et),i.bindTexture(A,W||It[A]),it.type=A,it.texture=W)}function Me(){let A=ht[j];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function $t(){try{i.compressedTexImage2D(...arguments)}catch(A){Ft("WebGLState:",A)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(A){Ft("WebGLState:",A)}}function at(){try{i.texSubImage2D(...arguments)}catch(A){Ft("WebGLState:",A)}}function _e(){try{i.texSubImage3D(...arguments)}catch(A){Ft("WebGLState:",A)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(A){Ft("WebGLState:",A)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(A){Ft("WebGLState:",A)}}function y(){try{i.texStorage2D(...arguments)}catch(A){Ft("WebGLState:",A)}}function _(){try{i.texStorage3D(...arguments)}catch(A){Ft("WebGLState:",A)}}function U(){try{i.texImage2D(...arguments)}catch(A){Ft("WebGLState:",A)}}function tt(){try{i.texImage3D(...arguments)}catch(A){Ft("WebGLState:",A)}}function J(A){return d[A]!==void 0?d[A]:i.getParameter(A)}function ot(A,W){d[A]!==W&&(i.pixelStorei(A,W),d[A]=W)}function ut(A){X.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),X.copy(A))}function q(A){gt.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),gt.copy(A))}function Y(A,W){let et=c.get(W);et===void 0&&(et=new WeakMap,c.set(W,et));let it=et.get(A);it===void 0&&(it=i.getUniformBlockIndex(W,A.name),i.uniformBlockBinding(W,it,it),et.set(A,it))}function ct(A,W,et){let mt=c.get(W).get(A);l[mt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,et),l[mt]=et)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,ht={},u={},l={},f=new WeakMap,g=[],M=null,p=!1,Q=null,b=null,T=null,S=null,E=null,L=null,m=null,v=new Dt(0,0,0),I=0,w=!1,D=null,V=null,P=null,z=null,k=null,X.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Qt,disable:Pt,bindFramebuffer:de,getBoundFramebuffer:Nt,drawBuffers:Yt,useProgram:ne,setBlending:st,setMaterial:St,setFlipSided:pt,setCullFace:Ht,setLineWidth:Rt,setPolygonOffset:Jt,setScissorTest:jt,activeTexture:se,bindTexture:C,unbindTexture:Me,compressedTexImage2D:$t,compressedTexImage3D:le,texImage2D:U,texImage3D:tt,pixelStorei:ot,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:ct,texStorage2D:y,texStorage3D:_,texSubImage2D:at,texSubImage3D:_e,compressedTexSubImage2D:Ut,compressedTexSubImage3D:kt,scissor:ut,viewport:q,reset:bt}}function bf(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,M=new FinalizationRegistry(y=>g.delete(y)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function Q(y,_){return p?new OffscreenCanvas(y,_):_s("canvas")}function b(y,_,U){let tt=1,J=kt(y);if((J.width>U||J.height>U)&&(tt=U/Math.max(J.width,J.height)),tt<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ot=Math.floor(tt*J.width),ut=Math.floor(tt*J.height);u===void 0&&(u=Q(ot,ut));let q=_?Q(ot,ut):u;return q.width=ot,q.height=ut,q.getContext("2d").drawImage(y,0,0,ot,ut),Ot("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ot+"x"+ut+")."),q}else return"data"in y&&Ot("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),y;return y}function T(y){return y.type===qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function S(y){i.generateMipmap(y)}function E(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(y,_,U,tt,J,ot=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ut;tt&&(ut=t.get("EXT_texture_norm16"),ut||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=_;if(_===i.RED&&(U===i.FLOAT&&(q=i.R32F),U===i.HALF_FLOAT&&(q=i.R16F),U===i.UNSIGNED_BYTE&&(q=i.R8),U===i.UNSIGNED_SHORT&&ut&&(q=ut.R16_EXT),U===i.SHORT&&ut&&(q=ut.R16_SNORM_EXT)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.R8UI),U===i.UNSIGNED_SHORT&&(q=i.R16UI),U===i.UNSIGNED_INT&&(q=i.R32UI),U===i.BYTE&&(q=i.R8I),U===i.SHORT&&(q=i.R16I),U===i.INT&&(q=i.R32I)),_===i.RG&&(U===i.FLOAT&&(q=i.RG32F),U===i.HALF_FLOAT&&(q=i.RG16F),U===i.UNSIGNED_BYTE&&(q=i.RG8),U===i.UNSIGNED_SHORT&&ut&&(q=ut.RG16_EXT),U===i.SHORT&&ut&&(q=ut.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RG8UI),U===i.UNSIGNED_SHORT&&(q=i.RG16UI),U===i.UNSIGNED_INT&&(q=i.RG32UI),U===i.BYTE&&(q=i.RG8I),U===i.SHORT&&(q=i.RG16I),U===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(q=i.RGB16UI),U===i.UNSIGNED_INT&&(q=i.RGB32UI),U===i.BYTE&&(q=i.RGB8I),U===i.SHORT&&(q=i.RGB16I),U===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),U===i.UNSIGNED_INT&&(q=i.RGBA32UI),U===i.BYTE&&(q=i.RGBA8I),U===i.SHORT&&(q=i.RGBA16I),U===i.INT&&(q=i.RGBA32I)),_===i.RGB&&(U===i.UNSIGNED_SHORT&&ut&&(q=ut.RGB16_EXT),U===i.SHORT&&ut&&(q=ut.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),_===i.RGBA){let Y=ot?Qs:ee.getTransfer(J);U===i.FLOAT&&(q=i.RGBA32F),U===i.HALF_FLOAT&&(q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(q=Y===ae?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ut&&(q=ut.RGBA16_EXT),U===i.SHORT&&ut&&(q=ut.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function m(y,_){let U;return y?_===null||_===cn||_===xi?U=i.DEPTH24_STENCIL8:_===qe?U=i.DEPTH32F_STENCIL8:_===$i&&(U=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===cn||_===xi?U=i.DEPTH_COMPONENT24:_===qe?U=i.DEPTH_COMPONENT32F:_===$i&&(U=i.DEPTH_COMPONENT16),U}function v(y,_){return T(y)===!0||y.isFramebufferTexture&&y.minFilter!==Qe&&y.minFilter!==Fe?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function I(y){let _=new WeakRef(y);n.get(y).__ref=_,g.add(_),M.register(y,_,_)}function w(y){let _=n.get(y).__ref;_!==void 0&&(g.delete(_),M.unregister(_))}function D(y){P(y.target)}function V(y){z(y.target)}function P(y){y.removeEventListener("dispose",D),w(y),Z(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&d.delete(y)}function z(y){y.removeEventListener("dispose",V),w(y),K(y)}function k(){for(let y of g){let _=y.deref();_!==void 0&&(_.isRenderTarget===!0?z(_):P(_))}g.clear(),d.clear()}function Z(y){let _=n.get(y);if(_.__webglInit===void 0)return;let U=y.source,tt=f.get(U);if(tt){let J=tt[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&B(y),Object.keys(tt).length===0&&f.delete(U)}n.remove(y)}function B(y){let _=n.get(y);i.deleteTexture(_.__webglTexture);let U=y.source,tt=f.get(U);delete tt[_.__cacheKey],a.memory.textures--}function K(y){let _=n.get(y);_.__depthDisposeCallback&&_.__depthDisposeCallback();let U=y.depthTexture;if(U&&U.renderTarget===y&&P(U),y.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ot=0;ot<_.__webglFramebuffer[J].length;ot++)i.deleteFramebuffer(_.__webglFramebuffer[J][ot]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let tt=y.textures;for(let J=0,ot=tt.length;J<ot;J++){let ut=n.get(tt[J]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(tt[J])}n.remove(y)}let H=0;function j(){H=0}function ht(){return H}function yt(y){H=y}function Vt(){let y=H;return y>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,y}function X(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.mipmapsAutoUpdate),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function gt(y,_){let U=n.get(y);if(y.isVideoTexture&&_e(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&U.__version!==y.version){let tt=y.image;if(tt===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{st(U,y,_);return}}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function Lt(y,_){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){st(U,y,_);return}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function It(y,_){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){st(U,y,_);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function Qt(y,_){let U=n.get(y);if(y.version>0&&U.__version!==y.version){St(U,y,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}let Pt={[jr]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},de={[Qe]:i.NEAREST,[wa]:i.NEAREST_MIPMAP_NEAREST,[bl]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[_h]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},Nt={[yh]:i.NEVER,[Dl]:i.ALWAYS,[Sh]:i.LESS,[Il]:i.LEQUAL,[Lh]:i.EQUAL,[Pl]:i.GEQUAL,[bh]:i.GREATER,[Th]:i.NOTEQUAL};function Yt(y,_){let U=_.magFilter,tt=_.minFilter;if(_.type===qe&&_.format!==gn&&_.format!==bn&&t.has("OES_texture_float_linear")===!1&&((U!==Qe||tt!==Qe&&tt!==wa)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Qe,tt=tt!==Qe&&tt!==Fe&&_.mipmaps.length>0?wa:Qe),i.texParameteri(y,i.TEXTURE_WRAP_S,Pt[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Pt[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Pt[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,de[U]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,de[tt]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Nt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Qe||_.minFilter!==bl&&_.minFilter!==_i||_.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ne(y,_){let U=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",D),I(_));let tt=_.source,J=f.get(tt);J===void 0&&(J={},f.set(tt,J));let ot=X(_);if(ot!==y.__cacheKey){J[ot]===void 0&&(J[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),J[ot].usedTimes++;let ut=J[y.__cacheKey];ut!==void 0&&(J[y.__cacheKey].usedTimes--,ut.usedTimes===0&&B(_)),y.__cacheKey=ot,y.__webglTexture=J[ot].texture}return U}function $(y,_,U){return Math.floor(Math.floor(y/U)/_)}function lt(y,_,U,tt){let ot=y.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,U,tt,_.data);else{ot.sort((bt,A)=>bt.start-A.start);let ut=0;for(let bt=1;bt<ot.length;bt++){let A=ot[ut],W=ot[bt],et=A.start+A.count,it=$(W.start,_.width,4),mt=$(A.start,_.width,4);W.start<=et+1&&it===mt&&$(W.start+W.count-1,_.width,4)===it?A.count=Math.max(A.count,W.start+W.count-A.start):(++ut,ot[ut]=W)}ot.length=ut+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let bt=0,A=ot.length;bt<A;bt++){let W=ot[bt],et=Math.floor(W.start/4),it=Math.ceil(W.count/4),mt=et%_.width,_t=Math.floor(et/_.width),Bt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,mt,_t,Bt,nt,U,tt,_.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct)}}function st(y,_,U){let tt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(tt=i.TEXTURE_3D);let J=ne(y,_),ot=_.source;e.bindTexture(tt,y.__webglTexture,i.TEXTURE0+U);let ut=n.get(ot);if(ot.version!==ut.__version||J===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let nt=ee.getPrimaries(ee.workingColorSpace),Wt=_.colorSpace===Bn?null:ee.getPrimaries(_.colorSpace),wt=_.colorSpace===Bn||nt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Y=b(_.image,!1,s.maxTextureSize);Y=Ut(_,Y);let ct=r.convert(_.format,_.colorSpace),bt=r.convert(_.type),A=L(_.internalFormat,ct,bt,_.normalized,_.colorSpace,_.isVideoTexture);Yt(tt,_);let W,et=_.mipmaps,it=_.isVideoTexture!==!0,mt=ut.__version===void 0||J===!0,_t=ot.dataReady,Bt=v(_,Y);if(_.isDepthTexture)A=m(_.format===bn,_.type),mt&&(it?e.texStorage2D(i.TEXTURE_2D,1,A,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,A,Y.width,Y.height,0,ct,bt,null));else if(_.isDataTexture)if(et.length>0){it&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,A,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)W=et[nt],it?_t&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,ct,bt,W.data):e.texImage2D(i.TEXTURE_2D,nt,A,W.width,W.height,0,ct,bt,W.data);_.generateMipmaps=!1}else it?(mt&&e.texStorage2D(i.TEXTURE_2D,Bt,A,Y.width,Y.height),_t&&lt(_,Y,ct,bt)):e.texImage2D(i.TEXTURE_2D,0,A,Y.width,Y.height,0,ct,bt,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){it&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,A,et[0].width,et[0].height,Y.depth);for(let nt=0,Wt=et.length;nt<Wt;nt++)if(W=et[nt],_.format!==un)if(ct!==null)if(it){if(_t)if(_.layerUpdates.size>0){let wt=Gl(W.width,W.height,_.format,_.type);for(let xt of _.layerUpdates){let Xt=W.data.subarray(xt*wt/W.data.BYTES_PER_ELEMENT,(xt+1)*wt/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,xt,W.width,W.height,1,ct,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Y.depth,ct,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,A,W.width,W.height,Y.depth,0,W.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Y.depth,ct,bt,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,A,W.width,W.height,Y.depth,0,ct,bt,W.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{it&&mt&&e.texStorage2D(i.TEXTURE_2D,Bt,A,et[0].width,et[0].height);for(let nt=0,Wt=et.length;nt<Wt;nt++)W=et[nt],_.format!==un?ct!==null?it?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,ct,W.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,A,W.width,W.height,0,W.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?_t&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,ct,bt,W.data):e.texImage2D(i.TEXTURE_2D,nt,A,W.width,W.height,0,ct,bt,W.data)}else if(_.isDataArrayTexture)if(it){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,A,Y.width,Y.height,Y.depth),_t)if(_.layerUpdates.size>0){let nt=Gl(Y.width,Y.height,_.format,_.type);for(let Wt of _.layerUpdates){let wt=Y.data.subarray(Wt*nt/Y.data.BYTES_PER_ELEMENT,(Wt+1)*nt/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,Y.width,Y.height,1,ct,bt,wt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ct,bt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,A,Y.width,Y.height,Y.depth,0,ct,bt,Y.data);else if(_.isData3DTexture)it?(mt&&e.texStorage3D(i.TEXTURE_3D,Bt,A,Y.width,Y.height,Y.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ct,bt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,A,Y.width,Y.height,Y.depth,0,ct,bt,Y.data);else if(_.isFramebufferTexture){if(mt)if(it)e.texStorage2D(i.TEXTURE_2D,Bt,A,Y.width,Y.height);else{let nt=Y.width,Wt=Y.height;for(let wt=0;wt<Bt;wt++)e.texImage2D(i.TEXTURE_2D,wt,A,nt,Wt,0,ct,bt,null),nt>>=1,Wt>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==nt){nt.appendChild(Y),d.add(_),nt.onpaint=Xt=>{let ve=Xt.changedElements;for(let je of d)ve.includes(je.image)&&(je.needsUpdate=!0)},nt.requestPaint();return}let Wt;try{Wt=nt.getElementImageDefaultSize(Y)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;nt.requestPaint();return}let wt=Math.ceil(Wt.width),xt=Math.ceil(Wt.height);if(wt===0||xt===0)return;(mt||y.__width!==wt||y.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,wt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=wt,y.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:wt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&mt){let nt=kt(et[0]);e.texStorage2D(i.TEXTURE_2D,Bt,A,nt.width,nt.height)}for(let nt=0,Wt=et.length;nt<Wt;nt++)W=et[nt],it?_t&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ct,bt,W):e.texImage2D(i.TEXTURE_2D,nt,A,ct,bt,W);_.generateMipmaps=!1}else if(it){if(mt){let nt=kt(Y);e.texStorage2D(i.TEXTURE_2D,Bt,A,nt.width,nt.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct,bt,Y)}else e.texImage2D(i.TEXTURE_2D,0,A,ct,bt,Y);T(_)&&_.mipmapsAutoUpdate===!0&&S(tt),ut.__version=ot.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function St(y,_,U){if(_.image.length!==6)return;let tt=ne(y,_),J=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+U);let ot=n.get(J);if(J.version!==ot.__version||tt===!0){e.activeTexture(i.TEXTURE0+U);let ut=ee.getPrimaries(ee.workingColorSpace),q=_.colorSpace===Bn?null:ee.getPrimaries(_.colorSpace),Y=_.colorSpace===Bn||ut===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ct=_.isCompressedTexture||_.image[0].isCompressedTexture,bt=_.image[0]&&_.image[0].isDataTexture,A=[];for(let xt=0;xt<6;xt++)!ct&&!bt?A[xt]=b(_.image[xt],!0,s.maxCubemapSize):A[xt]=bt?_.image[xt].image:_.image[xt],A[xt]=Ut(_,A[xt]);let W=A[0],et=r.convert(_.format,_.colorSpace),it=r.convert(_.type),mt=L(_.internalFormat,et,it,_.normalized,_.colorSpace),_t=_.isVideoTexture!==!0,Bt=ot.__version===void 0||tt===!0,nt=J.dataReady,Wt=v(_,W);Yt(i.TEXTURE_CUBE_MAP,_);let wt;if(_.isDepthTexture){if(mt=m(_.format===bn,_.type),Bt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,W.width,W.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,W.width,W.height,0,et,it,null)}else if(ct){_t&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,W.width,W.height);for(let xt=0;xt<6;xt++){wt=A[xt].mipmaps;for(let Xt=0;Xt<wt.length;Xt++){let ve=wt[Xt];_.format!==un?et!==null?_t?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,ve.width,ve.height,et,ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,mt,ve.width,ve.height,0,ve.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,0,0,ve.width,ve.height,et,it,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt,mt,ve.width,ve.height,0,et,it,ve.data)}}}else{if(wt=_.mipmaps,_t&&Bt){wt.length>0&&Wt++;let xt=kt(A[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,A[xt].width,A[xt].height,et,it,A[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,A[xt].width,A[xt].height,0,et,it,A[xt].data);for(let Xt=0;Xt<wt.length;Xt++){let je=wt[Xt].image[xt].image;_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,je.width,je.height,et,it,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,mt,je.width,je.height,0,et,it,je.data)}}else{_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,et,it,A[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,et,it,A[xt]);for(let Xt=0;Xt<wt.length;Xt++){let ve=wt[Xt];_t?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,0,0,et,it,ve.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Xt+1,mt,et,it,ve.image[xt])}}}T(_)&&_.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ot.__version=J.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function pt(y,_,U,tt,J,ot){let ut=r.convert(U.format,U.colorSpace),q=r.convert(U.type),Y=L(U.internalFormat,ut,q,U.normalized,U.colorSpace),ct=n.get(_),bt=n.get(U);if(bt.__renderTarget=_,!ct.__hasExternalTextures){let A=Math.max(1,_.width>>ot),W=Math.max(1,_.height>>ot);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,ot,Y,A,W,_.depth,0,ut,q,null):e.texImage2D(J,ot,Y,A,W,0,ut,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),at(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,J,bt.__webglTexture,0,le(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,J,bt.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(y,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){let tt=_.depthTexture,J=tt&&tt.isDepthTexture?tt.type:null,ot=m(_.stencilBuffer,J),ut=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(_),ot,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(_),ot,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ot,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,y)}else{let tt=_.textures;for(let J=0;J<tt.length;J++){let ot=tt[J],ut=r.convert(ot.format,ot.colorSpace),q=r.convert(ot.type),Y=L(ot.internalFormat,ut,q,ot.normalized,ot.colorSpace);at(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(_),Y,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(_),Y,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Y,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(y,_,U){let tt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(_.depthTexture);J.__renderTarget=_;let ot=tt?_.depthTexture.image[0]:_.depthTexture.image;(!J.__webglTexture||ot.width!==_.width||ot.height!==_.height)&&(ot.width=_.width,ot.height=_.height,_.depthTexture.needsUpdate=!0),tt?Qt(_.depthTexture,0):gt(_.depthTexture,0);let ut=J.__webglTexture,q=le(_),Y=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,ct=_.depthTexture.format===bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===gn)at(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Y,ut,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Y,ut,0);else if(_.depthTexture.format===bn)at(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,Y,ut,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ct,Y,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(y){let _=n.get(y),U=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let tt=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),tt){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,tt.removeEventListener("dispose",J)};tt.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=tt}if(y.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let tt=0;tt<6;tt++)Rt(_.__webglFramebuffer[tt],y,tt);else y.texture.mipmaps.length>0?Rt(_.__webglFramebuffer[0],y,0):Rt(_.__webglFramebuffer,y,0);else if(U){_.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[tt]),_.__webglDepthbuffer[tt]===void 0)_.__webglDepthbuffer[tt]=i.createRenderbuffer(),Ht(_.__webglDepthbuffer[tt],y,!1);else{let J=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ot)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ht(_.__webglDepthbuffer,y,!1);else{let J=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(y,_,U){let tt=n.get(y);_!==void 0&&pt(tt.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Jt(y)}function se(y){let _=y.texture,U=n.get(y),tt=n.get(_);y.addEventListener("dispose",V),I(y);let J=y.textures,ot=y.isWebGLCubeRenderTarget===!0,ut=J.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=_.version,a.memory.textures++),ot){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(_.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let Y=0;Y<_.mipmaps.length;Y++)U.__webglFramebuffer[q][Y]=i.createFramebuffer()}else U.__webglFramebuffer[q]=i.createFramebuffer()}else{if(_.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<_.mipmaps.length;q++)U.__webglFramebuffer[q]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ut)for(let q=0,Y=J.length;q<Y;q++){let ct=n.get(J[q]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&at(y)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<J.length;q++){let Y=J[q];U.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let ct=r.convert(Y.format,Y.colorSpace),bt=r.convert(Y.type),A=L(Y.internalFormat,ct,bt,Y.normalized,Y.colorSpace,y.isXRRenderTarget===!0),W=le(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,A,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,U.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(U.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,_);for(let q=0;q<6;q++)if(_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)pt(U.__webglFramebuffer[q][Y],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Y);else pt(U.__webglFramebuffer[q],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);T(_)?S(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let q=0,Y=J.length;q<Y;q++){let ct=J[q],bt=n.get(ct),A=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(A=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(A,bt.__webglTexture),Yt(A,ct),pt(U.__webglFramebuffer,y,ct,i.COLOR_ATTACHMENT0+q,A,0),T(ct)&&S(A)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(q=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,tt.__webglTexture),Yt(q,_),_.mipmaps.length>0)for(let Y=0;Y<_.mipmaps.length;Y++)pt(U.__webglFramebuffer[Y],y,_,i.COLOR_ATTACHMENT0,q,Y);else pt(U.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,q,0);T(_)?S(q):_.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&Jt(y)}function C(y){let _=y.textures;for(let U=0,tt=_.length;U<tt;U++){let J=_[U];if(T(J)&&J.mipmapsAutoUpdate===!0){let ot=E(y),ut=n.get(J).__webglTexture;e.bindTexture(ot,ut),S(ot),e.unbindTexture()}}}let Me=[];function $t(y){if(y.samples>0){if(at(y)===!1){let _=y.textures,U=y.width,tt=y.height,J=i.COLOR_BUFFER_BIT,ot=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(y),q=_.length>1;if(q)for(let ct=0;ct<_.length;ct++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<_.length;ct++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let bt=n.get(_[ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,U,tt,0,0,U,tt,J,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+ct),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&Me.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ct=0;ct<_.length;ct++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let bt=n.get(_[ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function le(y){return Math.min(s.maxSamples,y.samples)}function at(y){let _=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _e(y){let _=a.render.frame;h.get(y)!==_&&(h.set(y,_),y.update())}function Ut(y,_){let U=y.colorSpace,tt=y.format,J=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||U!==gs&&U!==Bn&&(ee.getTransfer(U)===ae?(tt!==un||J!==ze)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",U)),_}function kt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=j,this.getTextureUnits=ht,this.setTextureUnits=yt,this.setTexture2D=gt,this.setTexture2DArray=Lt,this.setTexture3D=It,this.setTextureCube=Qt,this.rebindTextures=jt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=at,this.dispose=k}function Tf(i,t){function e(n,s=Bn){let r,a=ee.getTransfer(s);if(n===ze)return i.UNSIGNED_BYTE;if(n===Ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===El)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===Al)return i.SHORT;if(n===$i)return i.UNSIGNED_SHORT;if(n===Ra)return i.INT;if(n===cn)return i.UNSIGNED_INT;if(n===qe)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Rl)return i.ALPHA;if(n===Cl)return i.RGB;if(n===un)return i.RGBA;if(n===gn)return i.DEPTH_COMPONENT;if(n===bn)return i.DEPTH_STENCIL;if(n===Pa)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===jn)return i.RG;if(n===Na)return i.RG_INTEGER;if(n===Ua)return i.RGBA_INTEGER;if(n===js||n===tr||n===er||n===nr)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===Oa||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ka||n===Ga||n===Va||n===Ha||n===Wa||n===ir||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ka||n===Ga)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Va)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ha)return r.COMPRESSED_R11_EAC;if(n===Wa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ir)return r.COMPRESSED_RG11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$a)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===no)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===io)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===so)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ro)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ao)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oo||n===lo||n===co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oo)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ho||n===uo||n===sr||n===fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Af=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ef=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Rs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:Af,fragmentShader:Ef,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,M=typeof XRWebGLBinding<"u",p=new Kl,Q={},b=e.getContextAttributes(),T=null,S=null,E=[],L=[],m=new rt,v=null,I=null,w=new Pe;w.viewport=new ue;let D=new Pe;D.viewport=new ue;let V=[w,D],P=new Ta,z=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let gt=E[X];return gt===void 0&&(gt=new Gi,E[X]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(X){let gt=E[X];return gt===void 0&&(gt=new Gi,E[X]=gt),gt.getGripSpace()},this.getHand=function(X){let gt=E[X];return gt===void 0&&(gt=new Gi,E[X]=gt),gt.getHandSpace()};function Z(X){let gt=L.indexOf(X.inputSource);if(gt===-1)return;let Lt=E[gt];Lt!==void 0&&(Lt.update(X.inputSource,X.frame,c||a),Lt.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let X=0;X<E.length;X++){let gt=L[X];gt!==null&&(L[X]=null,E[X].disconnect(gt))}z=null,k=null,p.reset();for(let X in Q)delete Q[X];if(t.setRenderTarget(T),f=null,u=null,d=null,s=null,S=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(m.width,m.height,!1),I!==null){let X=I.camera;X.fov=I.fov,X.zoom=I.zoom,X.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,It=null,Qt=null;b.depth&&(Qt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=b.stencil?bn:gn,It=b.stencil?xi:cn);let Pt={colorFormat:e.RGBA8,depthFormat:Qt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new He(u.textureWidth,u.textureHeight,{format:un,type:ze,depthTexture:new Un(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new He(f.framebufferWidth,f.framebufferHeight,{format:un,type:ze,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(X){for(let gt=0;gt<X.removed.length;gt++){let Lt=X.removed[gt],It=L.indexOf(Lt);It>=0&&(L[It]=null,E[It].disconnect(Lt))}for(let gt=0;gt<X.added.length;gt++){let Lt=X.added[gt],It=L.indexOf(Lt);if(It===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=L.length){L.push(Lt),It=Pt;break}else if(L[Pt]===null){L[Pt]=Lt,It=Pt;break}if(It===-1)break}let Qt=E[It];Qt&&Qt.connect(Lt)}}function H(X,gt){gt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(gt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let gt=X.near,Lt=X.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(Lt=p.depthFar)),P.near=D.near=w.near=gt,P.far=D.far=w.far=Lt,(z!==P.near||k!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,k=P.far),P.layers.mask=X.layers.mask|6,w.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let It=X.parent,Qt=P.cameras;H(P,It);for(let Pt=0;Pt<Qt.length;Pt++)H(Qt[Pt],It);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&X.isPerspectiveCamera&&(I={camera:X,fov:X.fov,zoom:X.zoom}),j(X,P,It)};function j(X,gt,Lt){Lt===null?X.matrix.copy(gt.matrixWorld):(X.matrix.copy(Lt.matrixWorld),X.matrix.invert(),X.matrix.multiply(gt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(gt.projectionMatrix),X.projectionMatrixInverse.copy(gt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=na*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(X){return Q[X]};let ht=null;function yt(X,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){let Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let It=!1;Lt.length!==P.cameras.length&&(P.cameras.length=0,It=!0);for(let Nt=0;Nt<Lt.length;Nt++){let Yt=Lt[Nt],ne=null;if(f!==null)ne=f.getViewport(Yt);else{let lt=d.getViewSubImage(u,Yt);ne=lt.viewport,Nt===0&&(t.setRenderTargetTextures(S,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(S))}let $=V[Nt];$===void 0&&($=new Pe,$.layers.enable(Nt),$.viewport=new ue,V[Nt]=$),$.matrix.fromArray(Yt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Yt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ne.x,ne.y,ne.width,ne.height),Nt===0&&(P.matrix.copy($.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),It===!0&&P.cameras.push($)}let Qt=s.enabledFeatures;if(Qt&&Qt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Nt=d.getDepthInformation(Lt[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,s.renderState)}if(Qt&&Qt.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Nt=0;Nt<Lt.length;Nt++){let Yt=Lt[Nt].camera;if(Yt){let ne=Q[Yt];ne||(ne=new Rs,Q[Yt]=ne);let $=d.getCameraImage(Yt);ne.sourceTexture=$}}}}for(let Lt=0;Lt<E.length;Lt++){let It=L[Lt],Qt=E[Lt];It!==null&&Qt!==void 0&&Qt.update(It,gt,c||a)}ht&&ht(X,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Vt=new ou;Vt.setAnimationLoop(yt),this.setAnimationLoop=function(X){ht=X},this.dispose=function(){}}},wf=new oe,Qu=new Gt;Qu.set(-1,0,0,0,1,0,0,0,1);function Rf(i,t){function e(p,Q){p.matrixAutoUpdate===!0&&p.updateMatrix(),Q.value.copy(p.matrix)}function n(p,Q){Q.color.getRGB(p.fogColor.value,Bl(i)),Q.isFog?(p.fogNear.value=Q.near,p.fogFar.value=Q.far):Q.isFogExp2&&(p.fogDensity.value=Q.density)}function s(p,Q,b,T,S){Q.isNodeMaterial?Q.uniformsNeedUpdate=!1:Q.isMeshBasicMaterial?r(p,Q):Q.isMeshLambertMaterial?(r(p,Q),Q.envMap&&(p.envMapIntensity.value=Q.envMapIntensity)):Q.isMeshToonMaterial?(r(p,Q),d(p,Q)):Q.isMeshPhongMaterial?(r(p,Q),h(p,Q),Q.envMap&&(p.envMapIntensity.value=Q.envMapIntensity)):Q.isMeshStandardMaterial?(r(p,Q),u(p,Q),Q.isMeshPhysicalMaterial&&f(p,Q,S)):Q.isMeshMatcapMaterial?(r(p,Q),g(p,Q)):Q.isMeshDepthMaterial?r(p,Q):Q.isMeshDistanceMaterial?(r(p,Q),M(p,Q)):Q.isMeshNormalMaterial?r(p,Q):Q.isLineBasicMaterial?(a(p,Q),Q.isLineDashedMaterial&&o(p,Q)):Q.isPointsMaterial?l(p,Q,b,T):Q.isSpriteMaterial?c(p,Q):Q.isShadowMaterial?(p.color.value.copy(Q.color),p.opacity.value=Q.opacity):Q.isShaderMaterial&&(Q.uniformsNeedUpdate=!1)}function r(p,Q){p.opacity.value=Q.opacity,Q.color&&p.diffuse.value.copy(Q.color),Q.emissive&&p.emissive.value.copy(Q.emissive).multiplyScalar(Q.emissiveIntensity),Q.map&&(p.map.value=Q.map,e(Q.map,p.mapTransform)),Q.alphaMap&&(p.alphaMap.value=Q.alphaMap,e(Q.alphaMap,p.alphaMapTransform)),Q.bumpMap&&(p.bumpMap.value=Q.bumpMap,e(Q.bumpMap,p.bumpMapTransform),p.bumpScale.value=Q.bumpScale,Q.side===Ee&&(p.bumpScale.value*=-1)),Q.normalMap&&(p.normalMap.value=Q.normalMap,e(Q.normalMap,p.normalMapTransform),p.normalScale.value.copy(Q.normalScale),Q.side===Ee&&p.normalScale.value.negate()),Q.displacementMap&&(p.displacementMap.value=Q.displacementMap,e(Q.displacementMap,p.displacementMapTransform),p.displacementScale.value=Q.displacementScale,p.displacementBias.value=Q.displacementBias),Q.emissiveMap&&(p.emissiveMap.value=Q.emissiveMap,e(Q.emissiveMap,p.emissiveMapTransform)),Q.specularMap&&(p.specularMap.value=Q.specularMap,e(Q.specularMap,p.specularMapTransform)),Q.alphaTest>0&&(p.alphaTest.value=Q.alphaTest);let b=t.get(Q),T=b.envMap,S=b.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(wf.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Qu),p.reflectivity.value=Q.reflectivity,p.ior.value=Q.ior,p.refractionRatio.value=Q.refractionRatio),Q.lightMap&&(p.lightMap.value=Q.lightMap,p.lightMapIntensity.value=Q.lightMapIntensity,e(Q.lightMap,p.lightMapTransform)),Q.aoMap&&(p.aoMap.value=Q.aoMap,p.aoMapIntensity.value=Q.aoMapIntensity,e(Q.aoMap,p.aoMapTransform))}function a(p,Q){p.diffuse.value.copy(Q.color),p.opacity.value=Q.opacity,Q.map&&(p.map.value=Q.map,e(Q.map,p.mapTransform))}function o(p,Q){p.dashSize.value=Q.dashSize,p.totalSize.value=Q.dashSize+Q.gapSize,p.scale.value=Q.scale}function l(p,Q,b,T){p.diffuse.value.copy(Q.color),p.opacity.value=Q.opacity,p.size.value=Q.size*b,p.scale.value=T*.5,Q.map&&(p.map.value=Q.map,e(Q.map,p.uvTransform)),Q.alphaMap&&(p.alphaMap.value=Q.alphaMap,e(Q.alphaMap,p.alphaMapTransform)),Q.alphaTest>0&&(p.alphaTest.value=Q.alphaTest)}function c(p,Q){p.diffuse.value.copy(Q.color),p.opacity.value=Q.opacity,p.rotation.value=Q.rotation,Q.map&&(p.map.value=Q.map,e(Q.map,p.mapTransform)),Q.alphaMap&&(p.alphaMap.value=Q.alphaMap,e(Q.alphaMap,p.alphaMapTransform)),Q.alphaTest>0&&(p.alphaTest.value=Q.alphaTest)}function h(p,Q){p.specular.value.copy(Q.specular),p.shininess.value=Math.max(Q.shininess,1e-4)}function d(p,Q){Q.gradientMap&&(p.gradientMap.value=Q.gradientMap)}function u(p,Q){p.metalness.value=Q.metalness,Q.metalnessMap&&(p.metalnessMap.value=Q.metalnessMap,e(Q.metalnessMap,p.metalnessMapTransform)),p.roughness.value=Q.roughness,Q.roughnessMap&&(p.roughnessMap.value=Q.roughnessMap,e(Q.roughnessMap,p.roughnessMapTransform)),Q.envMap&&(p.envMapIntensity.value=Q.envMapIntensity)}function f(p,Q,b){p.ior.value=Q.ior,Q.diffuseRoughness>0&&(p.diffuseRoughness.value=Q.diffuseRoughness,Q.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=Q.diffuseRoughnessMap,e(Q.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),Q.sheen>0&&(p.sheenColor.value.copy(Q.sheenColor).multiplyScalar(Q.sheen),p.sheenRoughness.value=Q.sheenRoughness,Q.sheenColorMap&&(p.sheenColorMap.value=Q.sheenColorMap,e(Q.sheenColorMap,p.sheenColorMapTransform)),Q.sheenRoughnessMap&&(p.sheenRoughnessMap.value=Q.sheenRoughnessMap,e(Q.sheenRoughnessMap,p.sheenRoughnessMapTransform))),Q.clearcoat>0&&(p.clearcoat.value=Q.clearcoat,p.clearcoatRoughness.value=Q.clearcoatRoughness,Q.clearcoatMap&&(p.clearcoatMap.value=Q.clearcoatMap,e(Q.clearcoatMap,p.clearcoatMapTransform)),Q.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=Q.clearcoatRoughnessMap,e(Q.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),Q.clearcoatNormalMap&&(p.clearcoatNormalMap.value=Q.clearcoatNormalMap,e(Q.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(Q.clearcoatNormalScale),Q.side===Ee&&p.clearcoatNormalScale.value.negate())),Q.dispersion>0&&(p.dispersion.value=Q.dispersion),Q.retroreflectivity>0&&(p.retroreflectivity.value=Q.retroreflectivity),Q.iridescence>0&&(p.iridescence.value=Q.iridescence,p.iridescenceIOR.value=Q.iridescenceIOR,p.iridescenceThicknessMinimum.value=Q.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=Q.iridescenceThicknessMaximum,Q.iridescenceMap&&(p.iridescenceMap.value=Q.iridescenceMap,e(Q.iridescenceMap,p.iridescenceMapTransform)),Q.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=Q.iridescenceThicknessMap,e(Q.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),Q.transmission>0&&(p.transmission.value=Q.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),Q.transmissionMap&&(p.transmissionMap.value=Q.transmissionMap,e(Q.transmissionMap,p.transmissionMapTransform)),p.thickness.value=Q.thickness,Q.thicknessMap&&(p.thicknessMap.value=Q.thicknessMap,e(Q.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=Q.attenuationDistance,p.attenuationColor.value.copy(Q.attenuationColor)),Q.anisotropy>0&&(p.anisotropyVector.value.set(Q.anisotropy*Math.cos(Q.anisotropyRotation),Q.anisotropy*Math.sin(Q.anisotropyRotation)),Q.anisotropyMap&&(p.anisotropyMap.value=Q.anisotropyMap,e(Q.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=Q.specularIntensity,p.specularColor.value.copy(Q.specularColor),Q.specularColorMap&&(p.specularColorMap.value=Q.specularColorMap,e(Q.specularColorMap,p.specularColorMapTransform)),Q.specularIntensityMap&&(p.specularIntensityMap.value=Q.specularIntensityMap,e(Q.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,Q){Q.matcap&&(p.matcap.value=Q.matcap)}function M(p,Q){let b=t.get(Q).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cf(i,t,e,n){let s={},r={};function a(b,T){let S=T.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,T){let S=s[b.id];S===void 0&&(g(b),S=l(b),s[b.id]=S,b.addEventListener("dispose",p));let E=T.program;n.updateUBOMapping(b,E);let L=t.render.frame;r[b.id]!==L&&(c(b),r[b.id]=L)}function l(b){let T=i.createBuffer(),S=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],S=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let L=0,m=S.length;L<m;L++){let v=S[L];if(Array.isArray(v))for(let I=0,w=v.length;I<w;I++)h(v[I],L,I,E);else h(v,L,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,T,S,E){if(u(b,T,S,E)===!0){let L=b.__offset,m=b.value;if(Array.isArray(m)){let v=0;for(let I=0;I<m.length;I++){let w=m[I],D=M(w,!0);d(w,b.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,b.__data)}}function d(b,T,S){typeof b=="number"||typeof b=="boolean"?T[S]=b:b.isMatrix3?(T[S]=b.elements[0],T[S+1]=b.elements[1],T[S+2]=b.elements[2],T[S+3]=0,T[S+4]=b.elements[3],T[S+5]=b.elements[4],T[S+6]=b.elements[5],T[S+7]=0,T[S+8]=b.elements[6],T[S+9]=b.elements[7],T[S+10]=b.elements[8],T[S+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-S),S):b.toArray(T,S)}function u(b,T,S,E){let L=b.value,m=T+"_"+S;if(Array.isArray(L)){E[m]===void 0&&(E[m]=[]);let v=E[m],I=!1;for(let w=0;w<L.length;w++)f(L[w],v,w)===!0&&(I=!0);return I}return f(L,E,m)}function f(b,T,S){if(T[S]===void 0)return typeof b=="number"||typeof b=="boolean"?T[S]=b:ArrayBuffer.isView(b)?T[S]=b.slice():T[S]=b.clone(),!0;{let E=T[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return T[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function g(b){let T=b.uniforms,S=0,E=16;for(let m=0,v=T.length;m<v;m++){let I=Array.isArray(T[m])?T[m]:[T[m]];for(let w=0,D=I.length;w<D;w++){let V=I[w],P=Array.isArray(V.value)?V.value:[V.value],z=Array.isArray(T[m])||Array.isArray(V.value),k=S;for(let B=0,K=P.length;B<K;B++){let H=P[B],j=M(H,z),ht=S%E,yt=ht%j.boundary,Vt=ht+yt;S+=yt,Vt!==0&&E-Vt<j.storage&&(S+=E-Vt),B===0&&(k=S),S+=j.storage}let Z=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Z((S-k)/Float32Array.BYTES_PER_ELEMENT),V.__offset=k}}let L=S%E;return L>0&&(S+=E-L),b.__size=S,b.__cache={},this}function M(b,T){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(b){let T=b.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function Q(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:Q}}var If=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function Pf(){return Tn===null&&(Tn=new bs(If,16,16,jn,hn),Tn.name="DFG_LUT",Tn.minFilter=Fe,Tn.magFilter=Fe,Tn.wrapS=mn,Tn.wrapT=mn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var xo=class{constructor(t={}){let{canvas:e=Eh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ze}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let M=f,p=new Set([Ua,Na,Da]),Q=new Set([ze,cn,$i,xi,Ca,Ia]),b=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,L=null,m=[],v=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,V=null,P=null,z=null,k=null;this._outputColorSpace=Ue;let Z=0,B=0,K=null,H=-1,j=null,ht=new ue,yt=new ue,Vt=null,X=new Dt(0),gt=0,Lt=e.width,It=e.height,Qt=1,Pt=null,de=null,Nt=new ue(0,0,Lt,It),Yt=new ue(0,0,Lt,It),ne=!1,$=new qn,lt=new aa,st=!1,St=!1,pt=new oe,Ht=new N,Rt=new ue,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function se(){return K===null?Qt:1}let C=n;function Me(x,R){return e.getContext(x,R)}let $t,le,at,_e,Ut,kt,y,_,U,tt,J,ot,ut,q,Y,ct,bt,A,W,et,it,mt,_t;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),C===null){let R="webgl2";if(C=Me(R,x),C===null)throw Me(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(x){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ft("WebGLRenderer: "+x.message),x}function Bt(){$t=new V1(C),$t.init(),it=new Tf(C,$t),le=new I1(C,$t,t,it),at=new Lf(C,$t),le.reversedDepthBuffer&&u&&at.buffers.depth.setReversed(!0),P=C.createFramebuffer(),z=C.createFramebuffer(),k=C.createFramebuffer(),_e=new X1(C),Ut=new hf,kt=new bf(C,$t,at,Ut,le,it,_e),y=new G1(w),_=new W2(C),mt=new R1(C,_),U=new H1(C,_,_e,mt),tt=new Y1(C,U,_,mt,_e),A=new q1(C,le,kt),Y=new P1(Ut),J=new cf(w,y,$t,le,mt,Y),ot=new Rf(w,Ut),ut=new df,q=new _f($t),bt=new w1(w,y,at,tt,g,l),ct=new Sf(w,tt,le),_t=new Cf(C,_e,le,at),W=new C1(C,$t,_e),et=new W1(C,$t,_e),_e.programs=J.programs,w.capabilities=le,w.extensions=$t,w.properties=Ut,w.renderLists=ut,w.shadowMap=ct,w.state=at,w.info=_e}M!==ze&&(I=new J1(M,e.width,e.height,o,s,r));let nt=new jl(w,C);this.xr=nt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let x=$t.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=$t.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Qt},this.setPixelRatio=function(x){x===void 0||x===Qt||(Qt=x,this.setSize(Lt,It,!1))},this.getSize=function(x){return x.set(Lt,It)},this.setSize=function(x,R,G=!0){if(nt.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=x,It=R,e.width=Math.floor(x*Qt),e.height=Math.floor(R*Qt),G===!0&&(e.style.width=x+"px",e.style.height=R+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,x,R)},this.getDrawingBufferSize=function(x){return x.set(Lt*Qt,It*Qt).floor()},this.setDrawingBufferSize=function(x,R,G){Lt=x,It=R,Qt=G,e.width=Math.floor(x*G),e.height=Math.floor(R*G),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,x,R)},this.setEffects=function(x){if(M===ze){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let R=0;R<x.length;R++)if(x[R].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ht)},this.getViewport=function(x){return x.copy(Nt)},this.setViewport=function(x,R,G,F){x.isVector4?Nt.set(x.x,x.y,x.z,x.w):Nt.set(x,R,G,F),at.viewport(ht.copy(Nt).multiplyScalar(se()).round())},this.getScissor=function(x){return x.copy(Yt)},this.setScissor=function(x,R,G,F){x.isVector4?Yt.set(x.x,x.y,x.z,x.w):Yt.set(x,R,G,F),at.scissor(yt.copy(Yt).multiplyScalar(se()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(x){at.setScissorTest(ne=x)},this.setOpaqueSort=function(x){Pt=x},this.setTransparentSort=function(x){de=x},this.getClearColor=function(x){return x.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(x=!0,R=!0,G=!0){let F=0;if(x){let O=!1;if(K!==null){let dt=K.texture.format;O=p.has(dt)}if(O){let dt=K.texture.type,Tt=Q.has(dt),ft=bt.getClearColor(),vt=bt.getClearAlpha(),Ct=ft.r,zt=ft.g,te=ft.b;Tt?(b[0]=Ct,b[1]=zt,b[2]=te,b[3]=vt,C.clearBufferuiv(C.COLOR,0,b)):(T[0]=Ct,T[1]=zt,T[2]=te,T[3]=vt,C.clearBufferiv(C.COLOR,0,T))}else F|=C.COLOR_BUFFER_BIT}R&&(F|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&C.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),V=x},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),I!==null&&I.dispose(),bt.dispose(),ut.dispose(),q.dispose(),kt.dispose(),Ut.dispose(),y.dispose(),tt.dispose(),U.dispose(),mt.dispose(),_t.dispose(),J.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",nc),nt.removeEventListener("sessionend",ic),ti.stop()};function Wt(x){x.preventDefault(),Ul("WebGLRenderer: Context Lost."),D=!0}function wt(){Ul("WebGLRenderer: Context Restored."),D=!1;let x=_e.autoReset,R=ct.enabled,G=ct.autoUpdate,F=ct.needsUpdate,O=ct.type;Bt(),_e.autoReset=x,ct.enabled=R,ct.autoUpdate=G,ct.needsUpdate=F,ct.type=O}function xt(x){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Xt(x){let R=x.target;R.removeEventListener("dispose",Xt),ve(R)}function ve(x){je(x),Ut.remove(x)}function je(x){let R=Ut.get(x).programs;R!==void 0&&(R.forEach(function(G){J.releaseProgram(G)}),(x.isShaderMaterial||x.isNodeMaterial)&&J.releaseShaderCache(x))}this.renderBufferDirect=function(x,R,G,F,O,dt){R===null&&(R=Jt);let Tt=O.isMesh&&O.matrixWorld.determinantAffine()<0,ft=Su(x,R,G,F,O);at.setMaterial(F,Tt);let vt=G.index,Ct=1;if(F.wireframe===!0){if(vt=U.getWireframeAttribute(G),vt===void 0)return;Ct=2}let zt=G.drawRange,te=G.attributes.position,Et=zt.start*Ct,Kt=(zt.start+zt.count)*Ct;dt!==null&&(Et=Math.max(Et,dt.start*Ct),Kt=Math.min(Kt,(dt.start+dt.count)*Ct)),vt!==null?(Et=Math.max(Et,0),Kt=Math.min(Kt,vt.count)):te!=null&&(Et=Math.max(Et,0),Kt=Math.min(Kt,te.count));let xe=Kt-Et;if(xe<0||xe===1/0)return;mt.setup(O,F,ft,G,vt);let he,ce=W;if(vt!==null&&(he=_.get(vt),ce=et,ce.setIndex(he)),O.isMesh)F.wireframe===!0?(at.setLineWidth(F.wireframeLinewidth*se()),ce.setMode(C.LINES)):ce.setMode(C.TRIANGLES);else if(O.isLine){let we=F.linewidth;we===void 0&&(we=1),at.setLineWidth(we*se()),O.isLineSegments?ce.setMode(C.LINES):O.isLineLoop?ce.setMode(C.LINE_LOOP):ce.setMode(C.LINE_STRIP)}else O.isPoints?ce.setMode(C.POINTS):O.isSprite&&ce.setMode(C.TRIANGLES);if(O.isBatchedMesh)if($t.get("WEBGL_multi_draw"))ce.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let we=O._multiDrawStarts,At=O._multiDrawCounts,Ne=O._multiDrawCount,re=vt?_.get(vt).bytesPerElement:1,ei=Ut.get(F).currentProgram.getUniforms();for(let Re=0;Re<Ne;Re++)ei.setValue(C,"_gl_DrawID",Re),ce.render(we[Re]/re,At[Re])}else if(O.isInstancedMesh)ce.renderInstances(Et,xe,O.count);else if(G.isInstancedBufferGeometry){let we=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,At=Math.min(G.instanceCount,we);ce.renderInstances(Et,xe,At)}else ce.render(Et,xe)};function ec(x,R,G,F){V!==null&&x.isNodeMaterial&&V.setObject(F,x),st===!0&&Y.setState(x,G,!1),x.transparent===!0&&x.side===Sn&&x.forceSinglePass===!1?(x.side=Ee,x.needsUpdate=!0,rs(x,R,F),x.side=$n,x.needsUpdate=!0,rs(x,R,F),x.side=Sn):rs(x,R,F)}this.compile=function(x,R,G=null){G===null&&(G=x),V!==null&&V.renderStart(x,R,G),L=q.get(G),L.init(R),v.push(L),G.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(L.pushLight(O),O.castShadow&&L.pushShadow(O))}),x!==G&&x.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(L.pushLight(O),O.castShadow&&L.pushShadow(O))}),L.setupLights(),V!==null&&V.updateLights(L.state.lightsArray),St=this.localClippingEnabled,st=Y.init(this.clippingPlanes,St),st===!0&&Y.setGlobalState(this.clippingPlanes,R),V!==null&&ct.render(L.state.shadowsArray,G,R);let F=new Set;return x.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let dt=O.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let ft=dt[Tt];ec(ft,G,R,O),F.add(ft)}else ec(dt,G,R,O),F.add(dt)}),L=v.pop(),V!==null&&V.renderEnd(),F},this.compileAsync=function(x,R,G=null){let F=this.compile(x,R,G);return new Promise(O=>{function dt(){if(F.forEach(function(Tt){let vt=Ut.get(Tt).currentProgram;(vt===void 0||vt.isReady())&&F.delete(Tt)}),F.size===0){O(x);return}setTimeout(dt,10)}$t.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Lo=null;function vu(x){Lo&&Lo(x)}function nc(){ti.stop()}function ic(){ti.start()}let ti=new ou;ti.setAnimationLoop(vu),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(x){Lo=x,nt.setAnimationLoop(x),x===null?ti.stop():ti.start()},nt.addEventListener("sessionstart",nc),nt.addEventListener("sessionend",ic),this.render=function(x,R){if(R!==void 0&&R.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;V!==null&&V.renderStart(x,R);let G=nt.enabled===!0&&nt.isPresenting===!0,F=I!==null&&(K===null||G)&&I.begin(w,K);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(R),R=nt.getCamera()),x.isScene===!0&&x.onBeforeRender(w,x,R,K),L=q.get(x,v.length),L.init(R),L.state.textureUnits=kt.getTextureUnits(),v.push(L),pt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?lt.setFromArrayCamera(R):$.setFromProjectionMatrix(pt,Ze,R.reversedDepth),St=this.localClippingEnabled,st=Y.init(this.clippingPlanes,St),E=ut.get(x,m.length),E.init(),m.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Tt=w.xr.getDepthSensingMesh();Tt!==null&&bo(Tt,R,-1/0,w.sortObjects)}bo(x,R,0,w.sortObjects),E.finish(),V!==null&&V.updateLights(L.state.lightsArray),w.sortObjects===!0&&E.sort(Pt,de),jt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,jt&&bt.addToRenderList(E,x),this.info.autoReset===!0&&this.info.reset(),st===!0&&Y.beginShadows();let O=L.state.shadowsArray;if(ct.render(O,x,R),st===!0&&Y.endShadows(),(F&&I.hasRenderPass())===!1){let Tt=E.opaque,ft=E.transmissive;if(L.setupLights(),R.isArrayCamera){let vt=R.cameras;if(ft.length>0)for(let Ct=0,zt=vt.length;Ct<zt;Ct++){let te=vt[Ct];rc(Tt,ft,x,te)}jt&&bt.render(x);for(let Ct=0,zt=vt.length;Ct<zt;Ct++){let te=vt[Ct];sc(E,x,te,te.viewport)}}else ft.length>0&&rc(Tt,ft,x,R),jt&&bt.render(x),sc(E,x,R)}K!==null&&B===0&&(kt.updateMultisampleRenderTarget(K),kt.updateRenderTargetMipmap(K)),F&&I.end(w),x.isScene===!0&&x.onAfterRender(w,x,R),mt.resetDefaultState(),H=-1,j=null,v.pop(),v.length>0?(L=v[v.length-1],kt.setTextureUnits(L.state.textureUnits),st===!0&&Y.setGlobalState(w.clippingPlanes,L.state.camera)):L=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,V!==null&&V.renderEnd()};function bo(x,R,G,F){if(x.visible===!1)return;if(x.layers.test(R.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(R);else if(x.isLight)L.pushLight(x),x.castShadow&&L.pushShadow(x);else if(x.isSprite){let Tt=R.isArrayCamera?lt:$;if(!x.frustumCulled||x.intersectsFrustum(Tt)){F&&Rt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(pt);let ft=tt.update(x),vt=x.material;vt.visible&&E.push(x,ft,vt,G,Rt.z,null,R)}}else if(x.isMesh||x.isLine||x.isPoints){let Tt=R.isArrayCamera?lt:$;if(!x.frustumCulled||x.intersectsFrustum(Tt)){let ft=tt.update(x),vt=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Rt.copy(x.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Rt.copy(ft.boundingSphere.center)),Rt.applyMatrix4(x.matrixWorld).applyMatrix4(pt)),Array.isArray(vt)){let Ct=ft.groups;for(let zt=0,te=Ct.length;zt<te;zt++){let Et=Ct[zt],Kt=vt[Et.materialIndex];Kt&&Kt.visible&&E.push(x,ft,Kt,G,Rt.z,Et,R)}}else vt.visible&&E.push(x,ft,vt,G,Rt.z,null,R)}}}let dt=x.children;for(let Tt=0,ft=dt.length;Tt<ft;Tt++)bo(dt[Tt],R,G,F)}function sc(x,R,G,F){let{opaque:O,transmissive:dt,transparent:Tt}=x;L.setupLightsView(G),st===!0&&Y.setGlobalState(w.clippingPlanes,G),F&&at.viewport(ht.copy(F)),O.length>0&&dr(O,R,G),dt.length>0&&dr(dt,R,G),Tt.length>0&&dr(Tt,R,G),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function rc(x,R,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[F.id]===void 0){let Et=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[F.id]=new He(1,1,{generateMipmaps:!0,type:Et?hn:ze,minFilter:_i,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let dt=L.state.transmissionRenderTarget[F.id],Tt=F.viewport||ht;dt.setSize(Tt.z*w.transmissionResolutionScale,Tt.w*w.transmissionResolutionScale);let ft=w.getRenderTarget(),vt=w.getActiveCubeFace(),Ct=w.getActiveMipmapLevel();w.setRenderTarget(dt),w.getClearColor(X),gt=w.getClearAlpha(),gt<1&&w.setClearColor(16777215,.5),w.clear(),jt&&bt.render(G);let zt=w.toneMapping;w.toneMapping=Ln;let te=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),L.setupLightsView(F),st===!0&&Y.setGlobalState(w.clippingPlanes,F),dr(x,G,F),kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Kt=0,xe=R.length;Kt<xe;Kt++){let he=R[Kt],{object:ce,geometry:we,material:At,group:Ne}=he;if(At.side===Sn&&ce.layers.test(F.layers)){let re=At.side;At.side=Ee,At.needsUpdate=!0,ac(ce,G,F,we,At,Ne),At.side=re,At.needsUpdate=!0,Et=!0}}Et===!0&&(kt.updateMultisampleRenderTarget(dt),kt.updateRenderTargetMipmap(dt))}w.setRenderTarget(ft,vt,Ct),w.setClearColor(X,gt),te!==void 0&&(F.viewport=te),w.toneMapping=zt}function dr(x,R,G){let F=R.isScene===!0?R.overrideMaterial:null;for(let O=0,dt=x.length;O<dt;O++){let Tt=x[O],{object:ft,geometry:vt,group:Ct}=Tt,zt=Tt.material;zt.allowOverride===!0&&F!==null&&(zt=F),ft.layers.test(G.layers)&&ac(ft,R,G,vt,zt,Ct)}}function ac(x,R,G,F,O,dt){V!==null&&O.isNodeMaterial&&V.setObject(x,O),x.onBeforeRender(w,R,G,F,O,dt),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),O.onBeforeRender(w,R,G,F,x,dt),O.transparent===!0&&O.side===Sn&&O.forceSinglePass===!1?(O.side=Ee,O.needsUpdate=!0,w.renderBufferDirect(G,R,F,O,x,dt),O.side=$n,O.needsUpdate=!0,w.renderBufferDirect(G,R,F,O,x,dt),O.side=Sn):w.renderBufferDirect(G,R,F,O,x,dt),x.onAfterRender(w,R,G,F,O,dt)}function oc(x){let R=0;for(let G of x)G.texture!==null&&R++;return R}function rs(x,R,G){R.isScene!==!0&&(R=Jt);let F=Ut.get(x),O=L.state.lights,dt=L.state.shadowsArray,Tt=O.state.version,ft=J.getParameters(x,O.state,dt,R,G,L.state.lightProbeGridArray),vt=J.getProgramCacheKey(ft),Ct=F.programs;F.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,F.fog=R.fog;let zt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;F.envMap=y.get(x.envMap||F.environment,zt),F.envMapRotation=F.environment!==null&&x.envMap===null?R.environmentRotation:x.envMapRotation,Ct===void 0&&(x.addEventListener("dispose",Xt),Ct=new Map,F.programs=Ct,F.programVariants=new Map);let te=Ct.get(vt);if(te!==void 0){if(F.currentProgram===te&&F.lightsStateVersion===Tt)return cc(x,ft),te}else ft.uniforms=J.getUniforms(x),V!==null&&x.isNodeMaterial&&V.build(x,G,ft),x.onBeforeCompile(ft,w),te=J.acquireProgram(ft,vt),Ct.set(vt,te),F.uniforms=ft.uniforms;let Et=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Et.clippingPlanes=Y.uniform),cc(x,ft),F.needsLights=bu(x),F.lightsStateVersion=Tt,F.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.sunLights.value=O.state.sun,Et.sunLightShadows.value=O.state.sunShadow,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.sunShadowMatrix.value=O.state.sunShadowMatrix,Et.sunShadowCascade.value=O.state.sunShadowCascade,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),F.numLightProbeGrids=oc(L.state.lightProbeGridArray),F.currentProgram=te,F.uniformsList=null,te}function yu(x,R,G,F,O){let dt=Ut.get(x),Tt=dt.currentProgram.id+","+F+","+O,ft=dt.programVariants.get(Tt);return ft===void 0?(ft=rs(x,R,G),dt.programVariants.set(Tt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=F,dt.toneMapping=O),ft}function lc(x){if(x.uniformsList===null){let R=x.currentProgram.getUniforms();x.uniformsList=ji.seqWithValue(R.seq,x.uniforms)}return x.uniformsList}function cc(x,R){let G=Ut.get(x);G.outputColorSpace=R.outputColorSpace,G.batching=R.batching,G.batchingColor=R.batchingColor,G.instancing=R.instancing,G.instancingColor=R.instancingColor,G.instancingMorph=R.instancingMorph,G.skinning=R.skinning,G.morphTargets=R.morphTargets,G.morphNormals=R.morphNormals,G.morphColors=R.morphColors,G.morphTargetsCount=R.morphTargetsCount,G.numClippingPlanes=R.numClippingPlanes,G.numIntersection=R.numClipIntersection,G.vertexAlphas=R.vertexAlphas,G.vertexTangents=R.vertexTangents,G.toneMapping=R.toneMapping}function Su(x,R,G,F,O){R.isScene!==!0&&(R=Jt),kt.resetTextureUnits();let dt=R.fog,Tt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?R.environment:null,ft=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ee.workingColorSpace,vt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ct=y.get(F.envMap||Tt,vt),zt=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,te=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Et=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,xe=!!G.morphAttributes.color,he=Ln;F.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(he=w.toneMapping);let ce=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,we=ce!==void 0?ce.length:0,At=Ut.get(F),Ne=L.state.lights;if(st===!0&&(St===!0||x!==j)){let fe=x===j&&F.id===H;Y.setState(F,x,fe)}let re=!1,ei=!1;F.version===At.__version?At.needsLights&&At.lightsStateVersion!==Ne.state.version||O.isBatchedMesh&&At.batching===!1||!O.isBatchedMesh&&At.batching===!0||O.isBatchedMesh&&At.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&At.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&At.instancing===!1||!O.isInstancedMesh&&At.instancing===!0||O.isSkinnedMesh&&At.skinning===!1||!O.isSkinnedMesh&&At.skinning===!0||O.isInstancedMesh&&At.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&At.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&At.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&At.instancingMorph===!1&&O.morphTexture!==null||At.envMap!==Ct||F.fog===!0&&At.fog!==dt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Y.numPlanes||At.numIntersection!==Y.numIntersection)||At.vertexAlphas!==zt||At.vertexTangents!==te||At.morphTargets!==Et||At.morphNormals!==Kt||At.morphColors!==xe||At.morphTargetsCount!==we||At.numLightProbeGrids!==oc(L.state.lightProbeGridArray)?re=!0:(At.outputColorSpace!==ft||At.toneMapping!==he)&&(ei=!0):(re=!0,At.__version=F.version);let Re=At.currentProgram;(re===!0||ei===!0)&&(Re=ei===!0?yu(F,R,O,ft,he):rs(F,R,O),V&&F.isNodeMaterial&&V.onUpdateProgram(F,Re,At));let fr=!1,kn=!1,ni=!1,ie=Re.getUniforms(),Ae=At.uniforms;if(at.useProgram(Re.program)&&(fr=!0,kn=!0,ni=!0),F.id!==H&&(H=F.id,kn=!0),fr||j!==x){at.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),ie.setValue(C,"projectionMatrix",x.projectionMatrix),ie.setValue(C,"viewMatrix",x.matrixWorldInverse);let Se=ie.map.cameraPosition;Se!==void 0&&Se.setValue(C,Ht.setFromMatrixPosition(x.matrixWorld)),le.logarithmicDepthBuffer&&ie.setValue(C,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ie.setValue(C,"isOrthographic",x.isOrthographicCamera===!0),j!==x&&(j=x,kn=!0,ni=!0)}if(At.needsLights&&(Ne.state.sunShadowMap.length>0&&ie.setValue(C,"sunShadowMap",Ne.state.sunShadowMap,kt),Ne.state.directionalShadowMap.length>0&&ie.setValue(C,"directionalShadowMap",Ne.state.directionalShadowMap,kt),Ne.state.spotShadowMap.length>0&&ie.setValue(C,"spotShadowMap",Ne.state.spotShadowMap,kt),Ne.state.pointShadowMap.length>0&&ie.setValue(C,"pointShadowMap",Ne.state.pointShadowMap,kt)),O.isSkinnedMesh){ie.setOptional(C,O,"bindMatrix"),ie.setOptional(C,O,"bindMatrixInverse");let fe=O.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),ie.setValue(C,"boneTexture",fe.boneTexture,kt))}O.isBatchedMesh&&(ie.setOptional(C,O,"batchingTexture"),ie.setValue(C,"batchingTexture",O._matricesTexture,kt),ie.setOptional(C,O,"batchingIdTexture"),ie.setValue(C,"batchingIdTexture",O._indirectTexture,kt),ie.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&ie.setValue(C,"batchingColorTexture",O._colorsTexture,kt));let tn=G.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&A.update(O,G,Re),(kn||At.receiveShadow!==O.receiveShadow)&&(At.receiveShadow=O.receiveShadow,ie.setValue(C,"receiveShadow",O.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&R.environment!==null&&(Ae.envMapIntensity.value=R.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=Pf()),kn){if(ie.setValue(C,"toneMappingExposure",w.toneMappingExposure),At.needsLights&&Lu(Ae,ni),dt&&F.fog===!0&&ot.refreshFogUniforms(Ae,dt),ot.refreshMaterialUniforms(Ae,F,Qt,It,L.state.transmissionRenderTarget[x.id]),At.needsLights&&At.numLightProbeGrids>0){let fe=S,Se=0;for(let dn of L.state.lightProbeGridArray)dn.texture!==null&&(fe.textures[Se]=dn.texture,fe.min[Se]=dn.boundingBox.min,fe.max[Se]=dn.boundingBox.max,fe.resolution[Se]=dn.resolution,fe.intensity[Se]=dn.intensity,Se++);for(let dn in fe)fe[dn].length=Se;Ae.probesSH.value=fe.textures,Ae.probesMin.value=fe.min,Ae.probesMax.value=fe.max,Ae.probesResolution.value=fe.resolution,Ae.probesIntensity.value=fe.intensity}ji.upload(C,lc(At),Ae,kt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ji.upload(C,lc(At),Ae,kt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ie.setValue(C,"center",O.center),ie.setValue(C,"modelViewMatrix",O.modelViewMatrix),ie.setValue(C,"normalMatrix",O.normalMatrix),ie.setValue(C,"modelMatrix",O.matrixWorld),F.uniformsGroups!==void 0){let fe=F.uniformsGroups;for(let Se=0,dn=fe.length;Se<dn;Se++){let uc=fe[Se];_t.update(uc,Re),_t.bind(uc,Re)}}return Re}function Lu(x,R){x.ambientLightColor.needsUpdate=R,x.sunLights.needsUpdate=R,x.sunLightShadows.needsUpdate=R,x.directionalLights.needsUpdate=R,x.directionalLightShadows.needsUpdate=R,x.pointLights.needsUpdate=R,x.pointLightShadows.needsUpdate=R,x.spotLights.needsUpdate=R,x.spotLightShadows.needsUpdate=R,x.rectAreaLights.needsUpdate=R,x.hemisphereLights.needsUpdate=R}function bu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(x,R,G){let F=Ut.get(x);F.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ut.get(x.texture).__webglTexture=R,Ut.get(x.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,R){let G=Ut.get(x);G.__webglFramebuffer=R,G.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(x,R=0,G=0){K=x,Z=R,B=G;let F=null,O=!1,dt=!1;if(x){let ft=Ut.get(x);if(ft.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(C.FRAMEBUFFER,ft.__webglFramebuffer),ht.copy(x.viewport),yt.copy(x.scissor),Vt=x.scissorTest,at.viewport(ht),at.scissor(yt),at.setScissorTest(Vt),H=-1;return}else if(ft.__webglFramebuffer===void 0)kt.setupRenderTarget(x);else if(ft.__hasExternalTextures)kt.rebindTextures(x,Ut.get(x.texture).__webglTexture,Ut.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let zt=x.depthTexture;if(ft.__boundDepthTexture!==zt){if(zt!==null&&Ut.has(zt)&&(x.width!==zt.image.width||x.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(x)}}let vt=x.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(dt=!0);let Ct=Ut.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ct[R])?F=Ct[R][G]:F=Ct[R],O=!0):x.samples>0&&kt.useMultisampledRTT(x)===!1?F=Ut.get(x).__webglMultisampledFramebuffer:Array.isArray(Ct)?F=Ct[G]:F=Ct,ht.copy(x.viewport),yt.copy(x.scissor),Vt=x.scissorTest}else ht.copy(Nt).multiplyScalar(Qt).round(),yt.copy(Yt).multiplyScalar(Qt).round(),Vt=ne;if(G!==0&&(F=P),at.bindFramebuffer(C.FRAMEBUFFER,F)&&at.drawBuffers(x,F),at.viewport(ht),at.scissor(yt),at.setScissorTest(Vt),O){let ft=Ut.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+R,ft.__webglTexture,G)}else if(dt){let ft=R;for(let vt=0;vt<x.textures.length;vt++){let Ct=Ut.get(x.textures[vt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+vt,Ct.__webglTexture,G,ft)}}else if(x!==null&&G!==0){let ft=Ut.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ft.__webglTexture,G)}H=-1};function hc(x){let R=Ut.get(x);return(R.__readFormat!==x.format||R.__readType!==x.type)&&(R.__readFormat=x.format,R.__readType=x.type,R.__formatReadable=le.textureFormatReadable(x.format),R.__typeReadable=le.textureTypeReadable(x.type)),R}this.readRenderTargetPixels=function(x,R,G,F,O,dt,Tt,ft=0){if(!(x&&x.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Tt!==void 0&&(vt=vt[Tt]),Array.isArray(vt)&&(vt=vt[0]),vt){let Ct=at.getBoundFramebuffer(C.READ_FRAMEBUFFER);at.bindFramebuffer(C.READ_FRAMEBUFFER,vt);try{let zt=x.textures[ft],te=zt.format,Et=zt.type;x.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ft);let Kt=hc(zt);if(Kt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=x.width-F&&G>=0&&G<=x.height-O&&C.readPixels(R,G,F,O,it.convert(te),it.convert(Et),dt)}finally{at.bindFramebuffer(C.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(x,R,G,F,O,dt,Tt,ft=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Ut.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Tt!==void 0&&(vt=vt[Tt]),Array.isArray(vt)&&(vt=vt[0]),vt)if(R>=0&&R<=x.width-F&&G>=0&&G<=x.height-O){let Ct=at.getBoundFramebuffer(C.READ_FRAMEBUFFER);at.bindFramebuffer(C.READ_FRAMEBUFFER,vt);let zt=x.textures[ft],te=zt.format,Et=zt.type;x.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ft);let Kt=hc(zt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,xe),C.bufferData(C.PIXEL_PACK_BUFFER,dt.byteLength,C.STREAM_READ),C.readPixels(R,G,F,O,it.convert(te),it.convert(Et),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(C.READ_FRAMEBUFFER,Ct);let he=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Rh(C,he,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,xe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,dt),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(xe),C.deleteSync(he),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,R=null,G=0){let F=Math.pow(2,-G),O=Math.floor(x.image.width*F),dt=Math.floor(x.image.height*F),Tt=R!==null?R.x:0,ft=R!==null?R.y:0;kt.setTexture2D(x,0),at.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,G,0,0,Tt,ft,O,dt),at.unbindTexture()},this.copyTextureToTexture=function(x,R,G=null,F=null,O=0,dt=0){let Tt,ft,vt,Ct,zt,te,Et,Kt,xe,he=x.isCompressedTexture?x.mipmaps[dt]:x.image;if(G!==null)Tt=G.max.x-G.min.x,ft=G.max.y-G.min.y,vt=G.isBox3?G.max.z-G.min.z:1,Ct=G.min.x,zt=G.min.y,te=G.isBox3?G.min.z:0;else{let ie=Math.pow(2,-O);Tt=Math.floor(x.width*ie),ft=Math.floor(x.height*ie),x.isDataArrayTexture?vt=he.depth:x.isData3DTexture?vt=Math.floor(he.depth*ie):vt=1,Ct=0,zt=0,te=0}F!==null?(Et=F.x,Kt=F.y,xe=F.z):(Et=0,Kt=0,xe=0);let ce=it.convert(R.format),we=it.convert(R.type),At;R.isData3DTexture?(kt.setTexture3D(R,0),At=C.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(kt.setTexture2DArray(R,0),At=C.TEXTURE_2D_ARRAY):(kt.setTexture2D(R,0),At=C.TEXTURE_2D),at.activeTexture(C.TEXTURE0),at.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,R.flipY),at.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),at.pixelStorei(C.UNPACK_ALIGNMENT,R.unpackAlignment);let Ne=at.getParameter(C.UNPACK_ROW_LENGTH),re=at.getParameter(C.UNPACK_IMAGE_HEIGHT),ei=at.getParameter(C.UNPACK_SKIP_PIXELS),Re=at.getParameter(C.UNPACK_SKIP_ROWS),fr=at.getParameter(C.UNPACK_SKIP_IMAGES);at.pixelStorei(C.UNPACK_ROW_LENGTH,he.width),at.pixelStorei(C.UNPACK_IMAGE_HEIGHT,he.height),at.pixelStorei(C.UNPACK_SKIP_PIXELS,Ct),at.pixelStorei(C.UNPACK_SKIP_ROWS,zt),at.pixelStorei(C.UNPACK_SKIP_IMAGES,te);let kn=x.isDataArrayTexture||x.isData3DTexture,ni=R.isDataArrayTexture||R.isData3DTexture;if(x.isDepthTexture){let ie=Ut.get(x),Ae=Ut.get(R),tn=Ut.get(ie.__renderTarget),fe=Ut.get(Ae.__renderTarget);at.bindFramebuffer(C.READ_FRAMEBUFFER,tn.__webglFramebuffer),at.bindFramebuffer(C.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Se=0;Se<vt;Se++)kn&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ut.get(x).__webglTexture,O,te+Se),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ut.get(R).__webglTexture,dt,xe+Se)),C.blitFramebuffer(Ct,zt,Ct+Tt,zt+ft,Et,Kt,Et+Tt,Kt+ft,C.DEPTH_BUFFER_BIT,C.NEAREST);at.bindFramebuffer(C.READ_FRAMEBUFFER,null),at.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||x.isRenderTargetTexture||Ut.has(x)){let ie=Ut.get(x),Ae=Ut.get(R);at.bindFramebuffer(C.READ_FRAMEBUFFER,z),at.bindFramebuffer(C.DRAW_FRAMEBUFFER,k);for(let tn=0;tn<vt;tn++)kn?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ie.__webglTexture,O,te+tn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ie.__webglTexture,O),ni?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.__webglTexture,dt,xe+tn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ae.__webglTexture,dt),O!==0?C.blitFramebuffer(Ct,zt,Ct+Tt,zt+ft,Et,Kt,Et+Tt,Kt+ft,C.COLOR_BUFFER_BIT,C.NEAREST):ni?C.copyTexSubImage3D(At,dt,Et,Kt,xe+tn,Ct,zt,Tt,ft):C.copyTexSubImage2D(At,dt,Et,Kt,Ct,zt,Tt,ft);at.bindFramebuffer(C.READ_FRAMEBUFFER,null),at.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ni?x.isDataTexture||x.isData3DTexture?C.texSubImage3D(At,dt,Et,Kt,xe,Tt,ft,vt,ce,we,he.data):R.isCompressedArrayTexture?C.compressedTexSubImage3D(At,dt,Et,Kt,xe,he.width,he.height,vt,ce,he.data):C.texSubImage3D(At,dt,Et,Kt,xe,Tt,ft,vt,ce,we,he):x.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,dt,Et,Kt,Tt,ft,ce,we,he.data):x.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,dt,Et,Kt,he.width,he.height,ce,he.data):C.texSubImage2D(C.TEXTURE_2D,dt,Et,Kt,Tt,ft,ce,we,he);at.pixelStorei(C.UNPACK_ROW_LENGTH,Ne),at.pixelStorei(C.UNPACK_IMAGE_HEIGHT,re),at.pixelStorei(C.UNPACK_SKIP_PIXELS,ei),at.pixelStorei(C.UNPACK_SKIP_ROWS,Re),at.pixelStorei(C.UNPACK_SKIP_IMAGES,fr),dt===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&C.generateMipmap(At),at.unbindTexture()},this.initRenderTarget=function(x){Ut.get(x).__webglFramebuffer===void 0&&kt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?kt.setTextureCube(x,0):x.isData3DTexture?kt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?kt.setTexture2DArray(x,0):kt.setTexture2D(x,0),at.unbindTexture()},this.resetState=function(){Z=0,B=0,K=null,at.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var yo=class extends li{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new vn;t.deleteAttribute("uv");let e=new ln({side:Ee}),n=new ln,s=new Xs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new me(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new hi(t,n,6),o=new Le;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new me(t,is(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new me(t,is(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new me(t,is(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new me(t,is(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new me(t,is(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new me(t,is(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function is(i){return new ks({color:0,emissive:16777215,emissiveIntensity:i})}var cr={titan:{s:225,g:{"!":[332,"M 302 701 Q 302 672 284 219 Q 283 194 248 174 Q 213 154 149 154 Q 62 154 58 201 L 31 700 Q 30 711 88 718 Q 146 724 224 724 Q 302 724 302 701 M 47 9 Q 47 99 169 99 Q 291 99 291 9 Q 291 -42 258 -62 Q 226 -81 168 -81 Q 109 -81 78 -64 Q 47 -46 47 9"],'"':[522,"M 231 690 Q 231 437 130 437 Q 30 437 30 690 Q 30 745 49 762 Q 68 780 127 780 Q 186 780 208 764 Q 231 748 231 690 M 492 690 Q 492 437 392 437 Q 291 437 291 690 Q 291 745 310 762 Q 329 780 388 780 Q 447 780 470 764 Q 492 748 492 690"],"#":[814,"M 105 0 Q 83 0 74 14 Q 64 27 64 42 Q 64 57 83 130 L 37 130 Q 26 130 18 148 Q 10 167 10 202 Q 10 236 32 272 Q 54 307 75 307 L 131 307 L 157 403 L 95 403 Q 84 403 76 422 Q 68 440 68 474 Q 68 509 90 544 Q 112 580 133 580 L 205 580 Q 213 612 226 657 Q 241 711 380 711 Q 432 711 432 676 Q 432 670 408 580 L 513 580 Q 521 612 534 657 Q 549 711 688 711 Q 740 711 740 676 Q 740 670 716 580 L 778 580 Q 804 580 804 515 Q 804 482 783 442 Q 762 403 743 403 L 668 403 L 642 307 L 720 307 Q 746 307 746 242 Q 746 209 725 170 Q 704 130 685 130 L 595 130 L 572 44 Q 560 0 413 0 Q 391 0 382 14 Q 372 27 372 42 Q 372 57 391 130 L 287 130 L 264 44 Q 252 0 105 0 M 360 403 L 334 307 L 439 307 L 465 403"],$:[664,"M 235 716 Q 235 739 273 760 Q 311 780 373 780 Q 421 780 435 760 Q 445 746 445 734 L 445 704 Q 558 692 602 662 Q 620 650 620 639 Q 620 587 596 527 Q 571 467 548 467 Q 544 467 522 476 Q 456 505 412 505 Q 369 505 354 497 Q 338 489 338 472 Q 338 456 360 447 Q 382 438 414 432 Q 447 425 486 410 Q 524 395 557 374 Q 590 353 612 312 Q 634 270 634 227 Q 634 184 626 156 Q 618 128 598 98 Q 579 68 540 44 Q 500 21 445 10 L 445 -6 Q 445 -29 407 -50 Q 369 -70 307 -70 Q 259 -70 245 -50 Q 235 -36 235 -24 L 235 6 Q 170 12 122 25 Q 30 50 30 79 Q 30 135 46 196 Q 62 256 84 256 Q 88 256 167 229 Q 246 202 286 202 Q 326 202 338 210 Q 350 219 350 235 Q 350 251 328 262 Q 306 274 273 281 Q 240 288 202 303 Q 163 318 130 338 Q 97 358 75 397 Q 53 436 53 488 Q 53 672 235 703"],"%":[975,"M 234 26 Q 234 28 236 34 L 590 660 Q 599 676 606 684 Q 614 693 634 702 Q 654 710 684 710 Q 746 710 746 683 Q 746 678 744 674 L 386 44 Q 374 23 353 12 Q 332 0 283 0 Q 234 0 234 26 M 224 329 Q 180 329 148 337 Q 115 345 87 365 Q 30 406 30 524 Q 30 639 90 678 Q 141 711 224 711 Q 306 711 359 678 Q 419 639 419 524 Q 419 405 362 365 Q 310 329 224 329 M 224 426 Q 232 426 237 432 Q 250 446 250 503 Q 250 560 246 582 Q 242 603 237 608 Q 232 613 224 613 Q 198 613 198 520 Q 198 426 224 426 M 750 -10 Q 706 -10 674 -2 Q 641 6 613 26 Q 556 67 556 185 Q 556 300 616 338 Q 667 372 750 372 Q 832 372 885 338 Q 945 300 945 185 Q 945 66 888 26 Q 836 -10 750 -10 M 750 87 Q 758 87 763 92 Q 776 107 776 164 Q 776 221 772 242 Q 768 264 763 269 Q 758 274 750 274 Q 724 274 724 180 Q 724 87 750 87"],"&":[776,"M 447 438 L 716 438 Q 761 438 761 362 Q 761 326 752 296 Q 744 267 734 267 L 684 267 L 684 238 Q 684 107 675 94 Q 604 -9 326 -9 Q 188 -9 109 43 Q 30 95 30 205 Q 30 294 88 349 Q 101 362 119 373 Q 116 375 110 378 Q 105 381 91 394 Q 77 407 66 423 Q 39 465 39 524 Q 39 711 327 711 Q 408 711 466 700 Q 524 688 548 672 Q 573 656 573 639 Q 573 611 554 544 Q 535 477 512 477 Q 507 477 454 493 Q 401 509 358 509 Q 314 509 314 479 Q 314 453 352 446 Q 391 438 447 438 M 423 200 L 424 211 L 424 266 Q 314 264 314 223 Q 314 193 368 193 Q 393 193 423 200"],"'":[261,"M 231 690 Q 231 437 130 437 Q 30 437 30 690 Q 30 745 49 762 Q 68 780 127 780 Q 186 780 208 764 Q 231 748 231 690"],"(":[450,"M 388 -149 Q 35 -149 35 295 Q 35 511 126 616 Q 217 720 378 720 Q 420 720 420 671 Q 420 631 412 596 Q 405 562 388 562 Q 346 562 324 491 Q 302 420 302 290 Q 302 159 325 84 Q 348 10 381 10 Q 401 10 410 -12 Q 418 -34 418 -74 Q 418 -114 412 -132 Q 406 -149 388 -149"],")":[450,"M 62 -149 Q 44 -149 38 -132 Q 32 -114 32 -74 Q 32 10 69 10 Q 102 10 125 84 Q 148 159 148 290 Q 148 420 126 491 Q 104 562 62 562 Q 45 562 38 596 Q 30 631 30 671 Q 30 720 72 720 Q 233 720 324 616 Q 415 511 415 295 Q 415 -149 62 -149"],"*":[558,"M 15 549 Q 15 582 32 618 Q 49 655 79 655 Q 100 655 132 638 Q 165 622 208 590 Q 201 686 201 720 Q 201 753 216 766 Q 230 780 276 780 Q 323 780 340 768 Q 357 755 357 710 Q 357 694 350 646 Q 343 598 340 590 Q 351 597 358 602 Q 365 606 376 612 Q 386 618 396 624 Q 407 630 419 636 Q 431 642 442 646 Q 464 656 481 656 Q 510 656 526 620 Q 543 584 543 550 Q 543 526 500 509 Q 458 492 416 486 L 374 481 Q 480 394 480 353 Q 480 329 444 300 Q 407 272 382 272 Q 343 272 279 421 Q 258 362 228 318 Q 198 274 174 274 Q 151 274 116 300 Q 80 327 80 348 Q 80 368 104 400 Q 127 432 174 480 Q 174 480 170 480 Q 165 480 130 486 Q 94 492 54 509 Q 15 526 15 549"],"+":[553,"M 253 31 Q 188 31 188 57 L 188 190 L 57 190 Q 46 190 38 208 Q 30 227 30 262 Q 30 296 52 332 Q 74 367 95 367 L 188 367 L 188 479 Q 188 498 222 511 Q 255 524 292 524 Q 328 524 346 516 Q 365 508 365 497 L 365 367 L 497 367 Q 523 367 523 302 Q 523 269 502 230 Q 481 190 462 190 L 365 190 L 365 72 Q 365 55 328 43 Q 290 31 253 31"],",":[293,"M 47 48 Q 40 68 40 105 Q 40 142 61 166 Q 82 191 146 191 Q 210 191 232 166 Q 253 141 253 90 Q 253 -153 89 -153 Q 74 -153 60 -117 Q 45 -81 45 -60 Q 45 -39 52 -39 Q 72 -39 85 -30 Q 98 -20 101 -10 L 104 0 Q 64 0 47 48"],"-":[553,"M 462 190 L 57 190 Q 46 190 38 208 Q 30 227 30 262 Q 30 296 52 332 Q 74 367 95 367 L 497 367 Q 523 367 523 302 Q 523 269 502 230 Q 481 190 462 190"],".":[293,"M 253 94 Q 253 35 226 13 Q 199 -9 146 -9 Q 94 -9 67 13 Q 40 35 40 94 Q 40 153 68 172 Q 95 192 147 192 Q 199 192 226 172 Q 253 153 253 94"],"/":[418,"M 66 0 Q 44 0 34 14 Q 25 27 25 42 Q 25 57 187 657 Q 202 711 341 711 Q 393 711 393 676 Q 393 670 225 44 Q 213 0 66 0"],"0":[726,"M 121 59 Q 30 136 30 360 Q 30 576 125 653 Q 172 691 228 706 Q 284 721 362 721 Q 441 721 498 706 Q 554 691 601 653 Q 696 576 696 360 Q 696 136 605 59 Q 559 20 502 6 Q 446 -9 363 -9 Q 280 -9 224 6 Q 167 20 121 59 M 342 161 Q 350 148 364 148 Q 377 148 385 162 Q 393 175 398 221 Q 403 267 403 352 Q 403 437 398 484 Q 393 532 385 548 Q 377 563 364 563 Q 350 563 342 548 Q 322 514 322 352 Q 322 191 342 161"],"1":[453,"M 134 24 L 134 456 L 32 456 Q 15 456 15 529 Q 15 602 32 661 Q 37 680 138 696 Q 239 712 293 712 Q 347 712 365 708 Q 383 704 392 698 Q 401 693 406 686 Q 413 675 413 665 L 413 24 Q 413 13 352 6 Q 291 0 230 0 Q 169 0 152 6 Q 134 11 134 24"],"2":[614,"M 99 451 Q 71 451 50 517 Q 30 583 30 644 Q 30 658 61 676 Q 92 693 155 707 Q 218 721 292 721 Q 579 721 579 520 Q 579 464 555 415 Q 531 366 502 336 Q 473 307 434 282 Q 389 254 348 238 L 548 238 Q 554 238 561 232 Q 568 227 576 200 Q 584 174 584 134 Q 584 95 579 68 Q 574 42 567 30 Q 552 3 540 1 L 535 0 L 97 0 Q 34 0 34 197 Q 34 219 164 318 Q 213 354 254 397 Q 295 440 295 467 Q 295 497 250 497 Q 205 497 156 474 Q 106 451 99 451"],"3":[609,"M 570 534 Q 570 433 490 383 Q 501 378 518 359 Q 536 340 548 321 Q 579 272 579 205 Q 579 95 500 43 Q 421 -9 283 -9 Q 215 -9 154 2 Q 94 14 62 28 Q 30 43 30 55 Q 30 110 42 152 Q 54 194 69 212 Q 84 229 98 229 Q 102 229 151 211 Q 200 193 248 193 Q 295 193 295 223 Q 295 264 194 267 Q 154 268 150 269 Q 129 276 129 357 Q 129 438 150 446 Q 154 448 194 448 Q 295 450 295 489 Q 295 519 252 519 Q 208 519 155 498 Q 102 477 97 477 Q 74 477 55 544 Q 36 611 36 639 Q 36 665 94 692 Q 158 721 282 721 Q 570 721 570 534"],"4":[618,"M 299 24 L 299 147 L 49 147 Q 15 147 15 313 Q 15 332 96 476 Q 178 620 209 665 Q 221 682 299 697 Q 377 712 451 712 Q 578 712 578 665 L 578 24 Q 578 13 517 6 Q 456 0 395 0 Q 334 0 316 6 Q 299 11 299 24 M 316 303 L 317 521 L 247 303"],"5":[611,"M 30 67 Q 30 132 48 184 Q 66 237 88 237 Q 94 237 152 212 Q 210 188 238 188 Q 266 188 282 197 Q 297 206 297 221 Q 297 276 94 286 Q 59 288 59 500 Q 59 712 92 712 L 534 712 Q 560 712 560 632 Q 560 584 550 526 Q 541 469 518 469 L 238 469 L 238 424 Q 431 424 514 362 Q 581 311 581 212 Q 581 113 507 52 Q 433 -9 270 -9 Q 164 -9 97 15 Q 30 39 30 67"],"6":[662,"M 614 365 Q 632 311 632 255 Q 632 199 628 170 Q 623 142 606 107 Q 588 72 558 48 Q 529 24 474 8 Q 420 -9 347 -9 Q 190 -9 110 78 Q 30 164 30 358 Q 30 551 105 636 Q 180 722 333 722 Q 438 722 516 706 Q 593 691 593 670 Q 593 644 574 579 Q 554 514 538 514 Q 533 514 508 519 Q 440 533 384 533 Q 328 533 312 505 Q 296 478 296 425 Q 300 430 309 438 Q 318 445 357 458 Q 396 471 446 471 Q 495 471 530 456 Q 564 442 584 420 Q 603 398 614 365 M 331 347 Q 302 347 302 240 Q 302 132 331 132 Q 362 132 362 240 Q 362 347 331 347"],"7":[539,"M 106 24 Q 106 45 241 470 L 36 470 Q 22 470 14 518 Q 10 541 10 579 Q 10 617 20 664 Q 31 712 54 712 L 456 712 Q 505 712 518 690 Q 529 673 529 646 Q 529 618 506 513 Q 483 408 446 255 Q 410 102 394 24 Q 391 13 328 6 Q 264 0 202 0 Q 140 0 123 6 Q 106 11 106 24"],"8":[659,"M 629 224 Q 629 -9 330 -9 Q 30 -9 30 224 Q 30 329 78 382 Q 65 397 54 434 Q 43 472 43 509 Q 43 624 116 672 Q 189 721 329 721 Q 469 721 542 672 Q 616 624 616 509 Q 616 472 605 434 Q 594 397 581 382 Q 629 329 629 224 M 297 217 Q 297 167 305 152 Q 313 136 330 136 Q 346 136 354 152 Q 361 167 361 217 Q 361 267 354 284 Q 346 300 330 300 Q 313 300 305 284 Q 297 267 297 217 M 330 456 Q 361 456 361 516 Q 361 575 330 575 Q 297 575 297 516 Q 297 456 330 456"],"9":[662,"M 205 252 Q 119 252 74 314 Q 30 377 30 479 Q 30 565 86 636 Q 116 675 175 698 Q 234 722 315 722 Q 474 722 553 640 Q 632 558 632 359 Q 632 160 558 76 Q 484 -9 329 -9 Q 221 -9 145 4 Q 69 18 69 39 Q 69 64 88 129 Q 108 194 124 194 Q 129 194 154 190 Q 227 180 280 180 Q 334 180 350 208 Q 366 237 366 284 Q 352 273 304 262 Q 257 252 205 252 M 331 376 Q 360 376 360 478 Q 360 581 331 581 Q 300 581 300 478 Q 300 376 331 376"],":":[293,"M 253 418 Q 253 359 226 338 Q 199 316 146 316 Q 94 316 67 338 Q 40 359 40 418 Q 40 478 68 498 Q 95 517 147 517 Q 199 517 226 498 Q 253 478 253 418 M 253 94 Q 253 35 226 13 Q 199 -9 146 -9 Q 94 -9 67 13 Q 40 35 40 94 Q 40 153 68 172 Q 95 192 147 192 Q 199 192 226 172 Q 253 153 253 94"],";":[293,"M 253 418 Q 253 359 226 338 Q 199 316 146 316 Q 94 316 67 338 Q 40 359 40 418 Q 40 478 68 498 Q 95 517 147 517 Q 199 517 226 498 Q 253 478 253 418 M 253 90 Q 253 -153 89 -153 Q 74 -153 60 -117 Q 45 -81 45 -60 Q 45 -39 52 -39 Q 78 -39 94 -21 Q 104 -10 104 0 Q 82 2 62 20 Q 53 29 46 48 Q 40 68 40 105 Q 40 142 61 166 Q 82 191 146 191 Q 210 191 232 166 Q 253 141 253 90"],"<":[362,"M 215 288 Q 332 48 332 24 Q 332 0 280 0 Q 197 0 168 9 Q 140 18 126 40 Q 112 61 64 164 Q 15 266 15 284 Q 15 302 40 354 Q 64 406 94 464 Q 125 523 129 532 Q 133 542 144 552 Q 156 563 190 572 Q 224 580 278 580 Q 332 580 332 545 Q 332 524 215 288"],"=":[553,"M 462 317 L 57 317 Q 46 317 38 336 Q 30 354 30 388 Q 30 423 52 458 Q 74 494 95 494 L 497 494 Q 523 494 523 429 Q 523 396 502 356 Q 481 317 462 317 M 462 74 L 57 74 Q 46 74 38 92 Q 30 111 30 146 Q 30 180 52 216 Q 74 251 95 251 L 497 251 Q 523 251 523 186 Q 523 153 502 114 Q 481 74 462 74"],">":[362,"M 30 545 Q 30 580 152 580 Q 212 580 236 526 Q 237 523 268 464 Q 347 312 347 289 Q 347 266 298 164 Q 250 61 236 40 Q 223 19 205 10 Q 187 0 142 0 Q 98 0 70 4 Q 42 7 36 12 Q 30 17 30 26 Q 30 35 59 101 Q 88 167 147 288 Q 30 523 30 545"],"?":[599,"M 89 441 Q 61 441 40 507 Q 20 574 20 635 Q 20 649 51 666 Q 82 684 145 698 Q 208 711 282 711 Q 569 711 569 511 Q 569 454 546 412 Q 522 371 489 352 Q 422 315 366 314 L 343 313 Q 343 302 348 278 Q 353 254 353 236 Q 353 220 298 212 Q 244 203 204 203 Q 143 203 128 233 Q 114 263 114 360 Q 114 383 200 394 Q 232 399 258 415 Q 285 431 285 459 Q 285 487 240 487 Q 195 487 146 464 Q 96 441 89 441 M 246 169 Q 314 169 350 152 Q 386 134 386 79 Q 386 -11 246 -11 Q 106 -11 106 79 Q 106 169 246 169"],"@":[786,"M 431 235 L 427 235 Q 412 182 347 182 Q 214 182 214 286 Q 214 319 232 342 Q 251 365 280 376 Q 330 393 385 393 L 404 393 Q 404 407 396 419 Q 387 431 366 431 Q 346 431 314 417 Q 283 403 281 403 Q 271 403 253 434 Q 235 466 235 489 Q 235 509 304 522 Q 343 530 394 530 Q 444 530 477 518 Q 510 507 526 492 Q 542 477 551 452 Q 560 428 561 414 Q 562 399 562 377 L 562 267 L 594 267 Q 623 267 632 292 Q 642 316 642 370 Q 642 424 632 465 Q 623 506 598 542 Q 549 613 395 613 Q 240 613 191 544 Q 166 508 158 467 Q 149 426 149 370 Q 149 313 152 282 Q 155 251 168 212 Q 182 173 207 151 Q 232 129 280 114 Q 328 98 396 98 Q 407 98 417 74 Q 427 49 427 27 Q 427 -10 396 -10 Q 255 -10 182 32 Q 114 70 80 142 Q 40 226 40 359 Q 40 454 62 522 Q 83 591 115 628 Q 147 666 198 688 Q 248 709 292 714 Q 337 720 397 720 Q 574 720 660 636 Q 746 553 746 404 Q 746 242 662 204 Q 634 191 612 188 Q 591 186 559 186 Q 431 186 431 235 M 405 279 L 405 347 Q 390 347 380 334 Q 371 321 371 305 Q 371 267 388 267 Q 405 267 405 279"],A:[738,"M 10 48 Q 10 72 99 354 Q 188 637 201 680 Q 206 693 282 702 Q 357 710 444 710 Q 530 710 539 680 Q 728 52 728 42 Q 728 32 716 22 Q 688 0 605 0 Q 428 0 424 42 L 417 107 L 321 107 L 316 51 Q 314 22 286 11 Q 257 0 183 0 Q 109 0 60 14 Q 10 27 10 48 M 396 297 L 381 477 L 359 477 L 342 297"],B:[705,"M 343 0 L 124 0 Q 74 0 57 7 Q 40 14 40 29 L 40 672 Q 40 720 329 720 Q 495 720 558 688 Q 622 655 640 604 Q 650 574 650 534 Q 650 456 624 417 Q 597 378 566 373 Q 613 363 644 327 Q 675 291 675 205 Q 675 105 614 57 Q 561 15 452 4 Q 406 0 343 0 M 344 436 Q 395 436 395 504 Q 395 538 382 554 Q 368 571 351 571 L 319 571 L 319 436 M 319 149 L 344 149 Q 395 149 395 217 Q 395 251 382 268 Q 368 284 351 284 L 319 284"],C:[656,"M 81 130 Q 30 216 30 352 Q 30 443 58 513 Q 87 583 128 621 Q 168 659 220 682 Q 304 720 389 720 Q 511 720 564 700 Q 588 691 607 672 Q 626 653 626 617 Q 626 581 608 526 Q 591 471 558 471 Q 548 471 484 487 Q 420 503 397 503 Q 362 503 338 464 Q 313 425 313 353 Q 313 281 334 241 Q 356 201 391 201 Q 416 201 482 222 Q 547 242 558 242 Q 589 242 606 185 Q 624 128 624 93 Q 624 58 602 38 Q 581 17 541 8 Q 501 -2 460 -6 Q 418 -9 378 -9 Q 339 -9 318 -7 Q 296 -5 261 3 Q 226 11 197 25 Q 168 39 136 66 Q 103 93 81 130"],D:[731,"M 359 0 L 123 0 Q 74 0 57 7 Q 40 14 40 30 L 40 661 Q 40 687 62 698 Q 84 710 138 710 L 363 710 Q 555 710 628 634 Q 701 559 701 360 Q 701 161 625 80 Q 549 0 359 0 M 351 561 Q 327 561 319 557 L 319 153 L 357 149 Q 387 149 402 197 Q 418 245 418 363 Q 418 481 402 521 Q 386 561 351 561"],E:[610,"M 547 0 L 123 0 Q 74 0 57 7 Q 40 14 40 29 L 40 662 Q 40 688 64 699 Q 87 710 148 710 L 550 710 Q 571 710 571 640 Q 571 571 562 534 Q 553 498 538 498 Q 473 498 319 511 L 319 444 Q 467 450 512 450 Q 539 450 539 387 Q 539 324 528 292 Q 518 259 500 259 L 319 263 L 319 199 Q 493 212 559 212 Q 580 212 580 142 Q 580 72 571 36 Q 562 0 547 0"],F:[586,"M 40 29 L 40 663 Q 40 689 66 700 Q 92 711 164 711 L 535 711 Q 556 711 556 636 Q 556 560 546 520 Q 537 481 522 481 L 319 491 L 319 423 Q 452 429 497 429 Q 512 429 518 413 Q 523 397 523 352 Q 523 306 513 264 Q 503 223 485 223 L 319 229 L 319 29 Q 319 14 254 7 Q 190 0 132 0 Q 74 0 57 7 Q 40 14 40 29"],G:[674,"M 257 -8 Q 223 -8 194 -1 Q 165 6 134 28 Q 102 51 80 88 Q 30 172 30 341 Q 30 434 55 505 Q 80 576 118 616 Q 156 655 209 680 Q 262 705 308 712 Q 354 720 406 720 Q 526 720 575 700 Q 624 679 624 621 Q 624 575 607 522 Q 590 468 557 468 Q 549 468 489 484 Q 429 499 399 499 Q 313 499 313 354 Q 313 281 333 246 Q 353 210 383 206 L 383 296 Q 383 321 434 342 Q 485 363 532 363 Q 579 363 600 357 Q 622 351 630 340 Q 644 322 644 308 L 644 31 Q 644 18 592 10 Q 539 2 482 2 Q 426 2 411 8 Q 396 13 394 38 L 387 97 L 379 97 Q 372 54 344 23 Q 315 -8 257 -8"],H:[727,"M 40 29 L 40 644 Q 40 669 98 690 Q 156 710 224 710 Q 319 710 319 665 L 319 445 L 408 445 L 408 644 Q 408 669 466 690 Q 525 710 593 710 Q 687 710 687 665 L 687 29 Q 687 16 626 8 Q 565 0 504 0 Q 443 0 426 7 Q 408 14 408 29 L 408 258 L 319 258 L 319 29 Q 319 16 258 8 Q 198 0 136 0 Q 75 0 58 7 Q 40 14 40 29"],I:[359,"M 40 24 L 40 646 Q 40 668 98 690 Q 156 711 228 711 Q 292 711 312 684 Q 319 674 319 664 L 319 24 Q 319 13 258 6 Q 197 0 136 0 Q 74 0 57 6 Q 40 11 40 24"],J:[410,"M 42 -108 Q 10 -81 10 -24 Q 10 58 52 58 Q 65 58 72 62 Q 91 71 91 124 L 91 645 Q 91 667 148 688 Q 206 710 271 710 Q 370 710 370 663 L 370 110 Q 370 41 364 0 Q 358 -41 338 -74 Q 319 -108 282 -122 Q 244 -135 196 -135 Q 149 -135 127 -134 Q 105 -132 80 -126 Q 56 -119 42 -108"],K:[709,"M 40 31 L 40 644 Q 40 670 96 690 Q 153 710 227 710 Q 288 710 306 686 Q 319 669 319 655 L 319 490 L 327 490 Q 327 495 357 573 Q 414 720 440 720 Q 489 720 578 691 Q 621 677 652 650 Q 683 624 683 592 Q 683 572 642 514 Q 602 457 520 361 Q 539 341 568 310 Q 597 279 646 218 Q 694 156 694 130 Q 694 104 647 70 Q 600 35 547 14 Q 494 -8 468 -8 Q 451 -8 422 44 Q 392 95 350 198 L 319 161 L 319 31 Q 319 18 258 10 Q 196 2 135 2 Q 74 2 57 9 Q 40 16 40 31"],L:[544,"M 124 0 Q 74 0 57 6 Q 40 11 40 24 L 40 646 Q 40 668 98 690 Q 156 711 228 711 Q 292 711 312 684 Q 319 674 319 664 L 319 221 Q 441 229 503 229 Q 524 229 524 162 Q 524 96 515 48 Q 506 0 491 0"],M:[880,"M 194 0 Q 169 0 122 0 Q 74 0 57 7 Q 40 14 40 29 L 40 660 Q 40 683 102 696 Q 163 710 233 710 Q 303 710 333 692 Q 363 674 368 654 L 436 390 L 445 390 L 509 642 Q 516 669 574 690 Q 633 710 703 710 Q 773 710 806 699 Q 840 688 840 671 L 840 29 Q 840 16 783 8 Q 726 0 644 0 Q 562 0 562 29 Q 562 108 579 310 L 570 310 L 518 49 Q 515 34 494 27 Q 472 20 429 20 Q 386 20 376 26 Q 367 32 364 49 L 310 310 L 301 310 Q 319 104 319 29 Q 319 3 194 0"],N:[734,"M 40 29 L 40 643 Q 40 668 98 689 Q 155 710 228 710 Q 254 710 267 708 Q 301 703 315 665 L 411 407 L 415 407 L 415 643 Q 415 668 472 689 Q 529 710 602 710 Q 665 710 682 686 Q 694 669 694 655 L 694 29 Q 694 16 632 8 Q 571 0 498 0 Q 424 0 417 19 L 324 265 L 319 265 L 319 29 Q 319 16 258 8 Q 196 0 135 0 Q 74 0 57 7 Q 40 14 40 29"],O:[756,"M 378 -9 Q 295 -9 236 6 Q 176 22 126 62 Q 25 141 25 365 Q 25 459 52 529 Q 80 599 129 640 Q 225 720 378 720 Q 457 720 516 706 Q 574 692 626 655 Q 731 579 731 365 Q 731 173 636 82 Q 541 -9 378 -9 M 345 162 Q 357 148 378 148 Q 399 148 411 162 Q 423 177 431 224 Q 439 272 439 357 Q 439 442 431 488 Q 423 534 411 548 Q 399 562 378 562 Q 357 562 345 548 Q 333 534 325 488 Q 317 442 317 357 Q 317 272 325 224 Q 333 177 345 162"],P:[707,"M 318 29 Q 318 16 257 8 Q 196 0 135 0 Q 74 0 57 7 Q 40 14 40 29 L 40 672 Q 40 720 328 720 Q 502 720 558 696 Q 626 668 650 620 Q 682 558 682 461 Q 682 328 636 268 Q 603 224 570 211 Q 537 198 516 192 Q 494 187 462 184 Q 418 180 342 180 L 318 181 M 319 347 L 343 347 Q 362 347 373 352 Q 384 358 392 382 Q 401 407 401 452 Q 401 496 392 520 Q 382 543 372 548 Q 363 552 350 552 L 319 552"],Q:[746,"M 20 373 Q 20 465 48 533 Q 75 601 124 641 Q 221 720 373 720 Q 436 720 484 712 Q 533 704 580 682 Q 628 659 658 622 Q 726 539 726 386 Q 726 233 681 144 Q 636 56 555 24 Q 600 -50 600 -62 Q 600 -84 578 -100 Q 556 -115 522 -122 Q 459 -135 416 -135 Q 373 -135 356 -126 Q 340 -118 329 -92 L 286 0 Q 164 0 92 90 Q 20 181 20 373 M 340 550 Q 312 520 312 382 Q 312 243 327 196 Q 342 148 373 148 Q 404 148 419 196 Q 434 243 434 346 Q 434 448 426 492 Q 418 537 406 550 Q 394 562 373 562 Q 352 562 340 550"],R:[716,"M 320 29 Q 320 16 259 8 Q 198 0 136 0 Q 75 0 58 7 Q 40 14 40 29 L 40 672 Q 40 698 106 709 Q 171 720 271 720 Q 371 720 400 720 Q 430 719 470 716 Q 510 713 534 706 Q 557 699 586 688 Q 614 677 630 660 Q 646 642 661 618 Q 688 575 688 496 Q 688 416 662 362 Q 635 307 591 279 Q 706 98 706 49 Q 706 0 509 0 Q 452 0 430 5 Q 408 10 402 27 L 337 233 L 320 234 M 320 388 L 346 388 Q 404 388 404 478 Q 404 524 388 543 Q 373 562 353 562 L 320 562"],S:[654,"M 25 69 Q 25 125 41 186 Q 57 246 79 246 Q 83 246 162 219 Q 241 192 281 192 Q 321 192 333 200 Q 345 209 345 225 Q 345 241 323 254 Q 301 266 268 276 Q 235 285 196 303 Q 158 321 125 343 Q 92 365 70 406 Q 48 446 48 498 Q 48 720 313 720 Q 412 720 484 708 Q 556 695 586 680 Q 615 664 615 649 Q 615 597 590 537 Q 566 477 543 477 Q 539 477 517 486 Q 451 515 408 515 Q 364 515 348 507 Q 333 499 333 482 Q 333 466 355 456 Q 377 445 410 436 Q 442 428 480 410 Q 519 393 552 370 Q 585 346 607 303 Q 629 260 629 203 Q 629 143 598 94 Q 579 64 549 42 Q 519 20 466 6 Q 412 -9 328 -9 Q 243 -9 167 5 Q 91 19 58 36 Q 25 53 25 69"],T:[651,"M 186 24 L 186 454 L 47 454 Q 36 454 28 482 Q 20 510 20 566 Q 20 621 32 666 Q 44 710 64 710 L 605 710 Q 620 710 626 682 Q 631 654 631 601 Q 631 548 620 501 Q 609 454 590 454 L 465 454 L 465 24 Q 465 13 404 6 Q 342 0 280 0 Q 219 0 202 6 Q 186 11 186 24"],U:[726,"M 40 279 L 40 646 Q 40 671 96 691 Q 153 711 228 711 Q 288 711 306 688 Q 319 670 319 657 L 319 359 Q 319 246 328 210 Q 336 173 364 173 Q 392 173 400 208 Q 407 244 407 360 L 407 646 Q 407 671 464 691 Q 520 711 594 711 Q 657 711 674 688 Q 686 670 686 657 L 686 279 Q 686 135 604 64 Q 521 -8 364 -8 Q 208 -8 124 64 Q 40 135 40 279"],V:[727,"M 10 639 Q 10 651 36 668 Q 62 684 110 697 Q 157 710 213 710 Q 269 710 295 694 Q 321 678 323 659 L 358 295 L 372 295 L 403 650 Q 406 678 471 694 Q 536 710 592 710 Q 648 710 675 700 Q 702 691 710 681 Q 717 671 717 662 Q 717 654 702 616 Q 688 577 672 533 Q 619 393 493 31 Q 482 0 321 0 Q 271 0 255 7 Q 239 14 233 31 Q 174 201 92 417 Q 10 633 10 639"],W:[1016,"M 315 0 Q 267 0 252 7 Q 237 14 231 31 L 10 641 Q 10 660 82 685 Q 153 710 226 710 Q 320 710 326 651 L 360 334 L 374 334 L 402 651 Q 407 710 537 710 Q 587 710 604 696 Q 621 683 623 661 L 656 334 L 670 334 L 696 651 Q 699 680 764 695 Q 830 710 894 710 Q 959 710 982 691 Q 1006 672 1006 651 L 792 31 Q 781 0 644 0 Q 603 0 589 7 Q 575 14 570 31 L 518 205 L 506 205 L 453 31 Q 444 0 315 0"],X:[721,"M 209 0 Q 136 0 73 12 Q 10 25 10 49 Q 10 63 52 140 Q 93 218 177 360 Q 27 642 27 656 Q 27 678 90 694 Q 154 710 206 710 Q 259 710 292 694 Q 326 678 329 662 L 368 485 L 373 485 L 401 660 Q 402 667 425 679 Q 448 691 486 700 Q 525 710 576 710 Q 626 710 660 698 Q 694 686 694 653 Q 694 636 658 554 Q 622 472 549 326 Q 711 63 711 49 Q 711 0 592 0 Q 415 0 402 48 L 363 187 L 357 187 L 325 48 Q 314 0 209 0"],Y:[698,"M 208 29 L 208 203 Q 10 608 10 643 Q 10 664 77 687 Q 144 710 218 710 Q 313 710 319 654 L 346 385 L 357 385 L 376 647 Q 378 675 447 692 Q 516 710 578 710 Q 640 710 664 692 Q 688 674 688 654 Q 688 635 487 203 L 487 29 Q 487 16 426 8 Q 365 0 304 0 Q 244 0 226 6 Q 208 13 208 29"],Z:[627,"M 582 507 Q 582 489 529 424 Q 476 359 370 248 L 581 248 Q 592 248 600 218 Q 607 189 607 136 Q 607 82 594 41 Q 582 0 561 0 L 74 0 Q 45 0 32 58 Q 20 116 20 184 Q 20 199 76 266 Q 132 333 245 453 L 51 453 Q 24 453 24 540 Q 24 601 37 656 Q 50 710 70 710 L 531 710 Q 582 710 582 507"],"[":[470,"M 134 -143 Q 84 -143 67 -138 Q 50 -132 50 -119 L 50 686 Q 50 699 67 704 Q 84 710 134 710 L 387 710 Q 402 710 411 682 Q 420 654 420 618 Q 420 551 399 551 Q 344 551 294 559 L 294 8 Q 337 16 399 16 Q 420 16 420 -51 Q 420 -87 411 -115 Q 402 -143 387 -143"],"\\":[368,"M 0 676 Q 0 711 132 711 Q 160 711 180 695 Q 200 679 206 657 Q 368 57 368 44 Q 368 0 247 0 Q 219 0 196 12 Q 173 25 168 44 Q 0 670 0 676"],"]":[470,"M 336 -143 L 83 -143 Q 68 -143 59 -115 Q 50 -87 50 -51 Q 50 16 71 16 Q 126 16 176 8 L 176 559 Q 133 551 71 551 Q 50 551 50 618 Q 50 654 59 682 Q 68 710 83 710 L 336 710 Q 386 710 403 704 Q 420 699 420 686 L 420 -119 Q 420 -132 403 -138 Q 386 -143 336 -143"],"^":[440,"M 400 700 Q 400 665 389 638 Q 378 610 360 610 Q 346 610 220 649 Q 93 610 80 610 Q 62 610 51 638 Q 40 665 40 700 Q 40 711 114 746 Q 187 780 222 780 Q 258 780 329 746 Q 400 712 400 700"],_:[593,"M 537 -145 L 42 -145 Q 15 -145 15 -94 Q 15 -58 30 -34 Q 44 -10 65 -10 L 552 -10 Q 560 -10 565 -13 Q 578 -21 578 -59 Q 578 -97 566 -121 Q 555 -145 537 -145"],"`":[380,"M 120 780 Q 181 780 256 750 Q 330 721 330 690 Q 330 658 314 634 Q 299 610 280 610 Q 223 610 136 622 Q 50 633 50 648 Q 50 704 74 742 Q 97 780 120 780"],a:[664,"M 225 -9 Q 134 -9 82 34 Q 61 52 46 87 Q 30 122 30 169 Q 30 216 52 251 Q 75 286 107 305 Q 139 324 182 336 Q 247 353 325 353 L 358 353 Q 358 394 330 411 Q 318 418 294 418 Q 269 418 234 405 Q 200 392 177 378 Q 154 365 146 365 Q 128 365 97 412 Q 66 460 66 499 Q 66 512 103 533 Q 140 554 208 572 Q 275 589 339 589 Q 403 589 450 578 Q 496 568 526 553 Q 555 538 576 513 Q 596 488 606 468 Q 617 448 622 416 Q 629 379 629 325 L 629 24 Q 629 13 576 6 Q 522 0 470 0 Q 417 0 402 3 Q 386 6 383 10 Q 380 14 378 24 L 370 81 L 362 81 Q 337 -9 225 -9 M 359 157 L 359 274 Q 333 274 317 252 Q 301 230 301 202 Q 301 136 331 136 Q 344 136 352 142 Q 359 149 359 157"],b:[668,"M 90 10 Q 35 24 35 52 L 35 686 Q 35 708 94 729 Q 153 750 218 750 Q 306 750 306 704 L 306 591 L 295 522 L 303 522 Q 309 531 326 544 Q 342 557 360 566 Q 404 589 457 589 Q 510 589 540 576 Q 571 562 590 540 Q 608 519 619 486 Q 638 429 638 344 Q 638 203 606 128 Q 574 53 502 22 Q 430 -9 299 -9 Q 168 -9 90 10 M 305 138 L 336 138 Q 368 138 368 292 Q 368 445 335 445 L 305 445"],c:[550,"M 164 17 Q 140 28 112 50 Q 85 72 67 102 Q 25 174 25 290 Q 25 362 48 418 Q 71 475 104 506 Q 137 537 180 557 Q 249 589 318 589 Q 434 589 480 571 Q 525 553 525 510 Q 525 467 509 418 Q 494 370 469 370 Q 461 370 420 387 Q 380 404 350 404 Q 321 404 306 380 Q 290 357 290 290 Q 290 222 304 198 Q 318 173 348 173 Q 377 173 421 193 Q 465 213 470 213 Q 489 213 506 168 Q 524 123 524 88 Q 524 34 468 12 Q 412 -9 316 -9 Q 221 -9 164 17"],d:[664,"M 223 -9 Q 186 -9 154 2 Q 122 13 102 29 Q 81 45 66 72 Q 51 99 43 124 Q 35 148 31 184 Q 25 237 25 305 Q 25 444 76 516 Q 127 589 216 589 Q 307 589 348 546 Q 357 536 362 522 L 370 522 L 358 591 L 358 716 Q 358 738 414 759 Q 470 780 535 780 Q 603 780 622 754 Q 629 744 629 734 L 629 24 Q 629 13 574 6 Q 518 0 466 0 Q 415 0 400 4 Q 386 7 382 11 Q 379 15 378 24 L 370 81 L 362 81 Q 353 46 326 22 Q 292 -9 223 -9 M 335 137 Q 351 137 359 157 L 359 424 Q 359 434 348 440 Q 338 445 330 445 Q 296 445 296 289 Q 296 206 306 172 Q 315 137 335 137"],e:[640,"M 298 226 Q 298 161 360 161 Q 396 161 454 186 Q 512 210 515 210 Q 534 210 565 153 Q 596 96 596 69 Q 596 30 516 10 Q 436 -10 360 -10 Q 283 -10 232 2 Q 180 14 148 32 Q 115 51 90 78 Q 66 105 54 130 Q 42 154 35 184 Q 25 228 25 275 Q 25 457 120 526 Q 167 561 225 575 Q 283 589 362 589 Q 615 589 615 413 Q 615 226 331 226 M 296 372 L 296 306 Q 325 306 344 329 Q 362 352 362 385 Q 362 445 331 445 Q 296 445 296 372"],f:[559,"M 358 330 L 358 24 Q 358 13 303 6 Q 248 0 168 0 Q 88 0 88 24 L 88 330 L 37 330 Q 10 330 10 421 Q 10 457 22 488 Q 35 520 55 520 L 88 520 Q 88 587 108 637 Q 127 687 154 714 Q 182 740 221 756 Q 279 780 353 780 Q 539 780 539 719 Q 539 653 526 611 Q 513 569 491 569 Q 482 569 458 576 Q 433 582 411 582 Q 353 582 353 542 Q 353 532 358 520 L 491 520 Q 518 520 518 432 Q 518 393 506 362 Q 495 330 476 330"],g:[659,"M 369 66 L 369 124 L 361 124 Q 357 119 347 112 Q 337 104 298 91 Q 258 78 208 78 Q 159 78 125 93 Q 91 108 72 130 Q 53 153 42 191 Q 25 250 25 351 Q 25 467 74 529 Q 93 554 130 572 Q 168 589 211 589 Q 254 589 282 580 Q 310 570 324 557 Q 352 529 356 508 L 357 499 L 365 499 L 374 538 Q 384 580 532 580 Q 598 580 612 560 Q 620 548 622 538 Q 624 527 624 506 L 624 87 Q 624 -31 547 -93 Q 470 -155 321 -155 Q 163 -155 106 -124 Q 81 -110 81 -95 Q 81 -71 100 -14 Q 120 43 137 43 Q 141 43 165 36 Q 241 16 288 16 Q 336 16 352 28 Q 369 40 369 66 M 329 192 Q 340 192 347 200 Q 354 208 354 218 L 354 424 Q 350 445 332 445 Q 294 445 294 320 Q 294 262 304 227 Q 313 192 329 192"],h:[665,"M 360 24 L 360 302 Q 360 377 354 411 Q 348 445 325 445 Q 305 445 305 418 L 305 24 Q 305 13 247 6 Q 189 0 128 0 Q 67 0 51 6 Q 35 11 35 24 L 35 717 Q 35 738 93 759 Q 151 780 215 780 Q 282 780 300 755 Q 306 747 306 738 L 306 591 L 295 522 L 302 522 Q 316 543 346 559 Q 402 589 468 589 Q 563 589 596 528 Q 630 468 630 332 L 630 24 Q 630 13 572 6 Q 513 0 452 0 Q 392 0 376 6 Q 360 11 360 24"],i:[350,"M 310 517 L 310 24 Q 310 13 252 6 Q 195 0 134 0 Q 74 0 56 6 Q 39 11 39 24 L 39 499 Q 39 521 96 542 Q 152 564 219 564 Q 310 564 310 517 M 174 780 Q 240 780 278 760 Q 315 741 315 690 Q 315 600 175 600 Q 35 600 35 690 Q 35 780 174 780"],j:[400,"M 25 14 Q 60 19 74 32 Q 89 45 89 80 L 89 499 Q 89 521 146 542 Q 202 564 268 564 Q 360 564 360 517 L 360 90 Q 360 -33 304 -94 Q 249 -155 152 -155 Q 55 -155 28 -136 Q 0 -118 0 -54 Q 0 11 25 14 M 85 691 Q 85 742 122 761 Q 160 780 227 780 Q 294 780 330 762 Q 365 745 365 693 Q 365 600 225 600 Q 85 600 85 691"],k:[636,"M 35 24 L 35 716 Q 35 738 92 759 Q 148 780 213 780 Q 305 780 305 734 L 305 360 L 318 360 Q 366 589 389 589 Q 447 589 529 562 Q 611 535 611 502 Q 611 478 571 410 Q 531 342 488 299 Q 631 128 631 96 Q 631 66 540 23 Q 449 -20 412 -20 Q 394 -20 374 24 Q 354 67 331 154 L 305 123 L 305 24 Q 305 13 249 6 Q 193 0 132 0 Q 71 0 53 6 Q 35 11 35 24"],l:[340,"M 305 734 L 305 24 Q 305 13 248 6 Q 191 0 130 0 Q 70 0 52 6 Q 35 11 35 24 L 35 716 Q 35 738 92 759 Q 148 780 213 780 Q 305 780 305 734"],m:[981,"M 946 330 L 946 24 Q 946 13 890 6 Q 833 0 772 0 Q 712 0 694 6 Q 676 11 676 24 L 676 301 Q 676 444 647 444 Q 640 444 633 438 Q 626 432 626 417 L 626 24 Q 626 13 570 6 Q 513 0 452 0 Q 391 0 374 6 Q 356 11 356 24 L 356 301 Q 356 412 342 434 Q 335 444 324 444 Q 305 444 305 417 L 305 24 Q 305 13 248 6 Q 191 0 130 0 Q 70 0 52 6 Q 35 11 35 24 L 35 517 Q 35 538 92 559 Q 150 580 214 580 Q 278 580 286 543 L 295 499 L 302 499 Q 331 556 398 580 Q 426 589 470 589 Q 558 589 598 499 Q 611 529 663 559 Q 715 589 778 589 Q 877 589 912 528 Q 946 466 946 330"],n:[673,"M 638 332 L 638 24 Q 638 13 581 6 Q 524 0 464 0 Q 403 0 386 6 Q 368 11 368 24 L 368 342 Q 368 387 364 401 Q 361 415 358 426 Q 351 445 333 445 Q 305 445 305 418 L 305 24 Q 305 13 248 6 Q 192 0 132 0 Q 71 0 53 6 Q 35 11 35 24 L 35 517 Q 35 538 92 559 Q 150 580 214 580 Q 278 580 286 543 L 295 499 L 302 499 Q 331 557 402 580 Q 431 589 466 589 Q 567 589 602 528 Q 638 468 638 332"],o:[685,"M 343 -9 Q 268 -9 214 4 Q 160 17 116 50 Q 25 116 25 296 Q 25 456 118 525 Q 205 589 343 589 Q 402 589 444 584 Q 486 578 530 560 Q 573 542 600 511 Q 626 480 643 426 Q 660 371 660 296 Q 660 144 574 68 Q 488 -9 343 -9 M 365 431 Q 356 444 344 444 Q 331 444 323 436 Q 315 429 308 392 Q 301 356 301 289 Q 301 222 308 186 Q 315 150 322 143 Q 330 136 342 136 Q 355 136 362 143 Q 370 150 376 186 Q 383 222 383 276 Q 383 331 380 360 Q 378 390 374 406 Q 371 422 365 431"],p:[663,"M 35 -121 L 35 515 Q 35 536 91 558 Q 147 580 212 580 Q 242 580 259 573 Q 276 566 280 559 Q 284 552 295 499 L 303 499 Q 305 508 321 527 Q 337 546 354 558 Q 370 570 401 580 Q 432 589 474 589 Q 515 589 549 570 Q 583 552 600 528 Q 616 503 626 466 Q 635 428 636 406 Q 638 383 638 340 Q 638 298 635 256 Q 632 215 624 172 Q 616 129 601 98 Q 586 67 563 42 Q 517 -8 428 -8 Q 396 -8 372 2 Q 347 11 335 24 Q 310 51 306 72 L 305 82 L 297 82 L 311 -8 L 311 -121 Q 311 -132 254 -138 Q 196 -145 136 -145 Q 75 -145 55 -140 Q 35 -134 35 -121 M 305 426 L 305 164 Q 305 138 332 138 Q 367 138 367 293 Q 367 378 358 412 Q 349 446 331 446 Q 313 446 305 426"],q:[663,"M 44 114 Q 25 174 25 265 Q 25 438 104 514 Q 184 589 362 589 Q 461 589 504 582 Q 547 575 573 569 Q 628 556 628 527 L 628 -121 Q 628 -132 572 -138 Q 517 -145 437 -145 Q 357 -145 357 -121 L 357 -8 L 369 61 L 361 61 Q 361 53 351 39 Q 341 25 328 16 Q 314 7 288 0 Q 261 -8 218 -8 Q 175 -8 137 8 Q 99 25 78 50 Q 57 75 44 114 M 328 444 Q 296 444 296 291 Q 296 138 330 138 Q 338 138 348 143 Q 358 148 358 157 L 358 440 Q 351 444 328 444"],r:[586,"M 305 316 L 305 24 Q 305 13 248 6 Q 192 0 132 0 Q 71 0 53 6 Q 35 11 35 24 L 35 517 Q 35 536 90 558 Q 146 580 212 580 Q 277 580 285 544 L 295 498 L 302 498 Q 316 536 369 562 Q 422 589 475 589 Q 528 589 550 572 Q 571 555 571 528 Q 571 502 567 461 Q 563 420 548 372 Q 532 324 507 324 Q 497 324 444 339 Q 391 354 356 354 Q 322 354 314 344 Q 305 334 305 316"],s:[611,"M 307 -9 Q 141 -9 64 23 Q 25 40 25 56 Q 25 97 49 152 Q 73 207 91 207 Q 101 207 158 185 Q 216 163 256 163 Q 295 163 308 168 Q 320 173 320 188 Q 320 202 300 210 Q 280 219 250 222 Q 220 225 186 234 Q 151 243 121 257 Q 91 271 71 304 Q 51 336 51 374 Q 51 411 53 430 Q 55 448 70 482 Q 84 515 110 536 Q 137 557 192 574 Q 248 591 317 591 Q 386 591 432 586 Q 479 582 505 575 Q 532 568 549 559 Q 578 544 578 526 Q 578 487 550 436 Q 522 385 505 385 Q 489 385 434 402 Q 379 420 353 420 Q 311 420 311 396 Q 311 381 340 374 Q 368 366 408 358 Q 448 350 488 336 Q 529 321 558 283 Q 586 245 586 187 Q 586 -9 307 -9"],t:[482,"M 160 34 Q 87 83 87 238 L 87 394 L 37 394 Q 26 394 18 417 Q 10 440 10 480 Q 10 520 22 550 Q 35 581 55 581 L 87 581 L 87 702 Q 87 733 148 752 Q 208 771 266 771 Q 357 771 357 726 L 357 581 L 431 581 Q 457 581 457 506 Q 457 457 446 426 Q 434 394 416 394 L 357 394 L 357 211 Q 357 184 380 172 Q 403 161 420 161 Q 438 161 442 144 Q 446 127 446 93 Q 446 26 428 9 Q 410 -8 346 -8 Q 282 -8 240 0 Q 198 9 160 34"],u:[678,"M 236 -9 Q 124 -9 80 49 Q 35 107 35 251 L 35 523 Q 35 543 94 562 Q 153 580 218 580 Q 305 580 305 535 L 305 281 Q 305 205 311 170 Q 317 136 341 136 Q 373 136 373 163 L 373 523 Q 373 544 435 562 Q 497 580 570 580 Q 643 580 643 541 L 643 26 Q 643 12 580 6 Q 517 0 456 0 Q 395 0 394 16 L 384 81 L 376 81 Q 367 45 340 22 Q 326 10 298 0 Q 271 -9 236 -9"],v:[679,"M 5 509 Q 5 519 34 536 Q 63 552 113 566 Q 163 580 211 580 Q 308 580 311 533 L 336 215 L 349 215 L 371 517 Q 373 542 440 561 Q 507 580 558 580 Q 609 580 634 571 Q 660 562 667 552 Q 674 543 674 536 Q 674 529 632 433 Q 589 337 462 24 Q 452 0 299 0 Q 251 0 236 6 Q 221 11 216 24 Q 147 198 76 352 Q 5 505 5 509"],w:[983,"M 794 24 Q 781 0 658 0 Q 536 0 531 24 L 497 206 L 483 206 L 451 24 Q 448 0 276 0 Q 228 0 212 6 Q 197 11 191 24 Q 5 481 5 505 Q 5 529 78 554 Q 150 580 217 580 Q 303 580 306 534 L 340 260 L 352 260 L 364 481 Q 365 506 415 525 Q 465 544 516 544 Q 567 544 592 532 Q 618 519 619 501 L 630 260 L 641 260 L 674 517 Q 677 541 742 560 Q 806 580 855 580 Q 904 580 932 566 Q 978 544 978 514 Q 978 511 888 270 Q 797 29 794 24"],x:[679,"M 306 38 Q 298 0 217 0 Q 136 0 70 10 Q 5 19 5 39 Q 5 51 47 114 Q 89 177 174 291 Q 14 509 14 519 Q 14 538 84 559 Q 154 580 202 580 Q 250 580 276 568 Q 303 557 306 543 L 350 390 L 359 390 L 375 534 Q 376 540 398 550 Q 421 561 459 570 Q 497 580 532 580 Q 664 580 664 535 Q 664 521 625 456 Q 586 392 508 277 Q 674 52 674 39 Q 674 0 561 0 Q 386 0 378 38 L 339 169 L 332 169"],y:[661,"M 372 65 L 372 124 L 364 124 Q 359 119 349 111 Q 339 103 302 90 Q 265 77 220 77 Q 174 77 140 92 Q 105 106 85 130 Q 65 155 54 196 Q 35 261 35 380 L 35 518 Q 35 539 94 560 Q 153 580 218 580 Q 305 580 305 535 L 305 409 Q 305 209 337 209 Q 356 209 356 236 L 356 518 Q 356 539 419 560 Q 482 580 554 580 Q 626 580 626 541 L 626 68 Q 626 -155 324 -155 Q 165 -155 108 -124 Q 83 -110 83 -95 Q 83 -71 103 -14 Q 123 42 140 42 Q 144 42 168 36 Q 242 16 292 16 Q 341 16 356 27 Q 372 38 372 65"],z:[576,"M 531 428 Q 531 414 490 354 Q 448 293 365 187 L 526 187 Q 551 187 551 117 Q 551 71 538 36 Q 525 0 506 0 L 75 0 Q 48 0 36 48 Q 25 95 25 150 Q 25 162 72 222 Q 118 283 211 393 L 58 393 Q 33 393 33 463 Q 33 509 46 544 Q 58 580 78 580 L 483 580 Q 531 580 531 428"],"{":[466,"M 364 560 Q 325 560 312 526 Q 300 492 300 436 Q 300 381 294 358 Q 287 336 278 322 Q 259 296 235 283 Q 299 240 299 144 Q 299 70 312 40 Q 326 11 362 11 Q 421 11 421 -103 Q 421 -125 410 -138 Q 398 -151 370 -151 Q 341 -151 317 -148 Q 293 -146 256 -140 Q 218 -133 188 -116 Q 158 -100 130 -75 Q 69 -22 69 87 Q 69 199 48 216 Q 40 223 31 226 Q 10 231 10 286 Q 10 340 26 342 Q 57 347 64 400 Q 69 431 69 483 Q 69 535 85 576 Q 101 618 130 643 Q 158 668 188 684 Q 218 701 256 708 Q 322 719 362 719 Q 403 719 412 712 Q 421 704 421 662 Q 421 621 406 590 Q 390 560 364 560"],"|":[280,"M 235 669 L 235 -101 Q 235 -145 99 -145 Q 45 -145 45 -101 L 45 651 Q 45 710 173 710 Q 235 710 235 669"],"}":[466,"M 336 643 Q 397 590 397 481 Q 397 371 420 352 Q 426 347 432 346 Q 439 344 444 340 Q 456 330 456 292 Q 456 253 450 240 Q 444 228 436 226 Q 427 223 418 216 Q 397 200 397 87 Q 397 -22 336 -75 Q 276 -128 210 -140 Q 144 -151 106 -151 Q 68 -151 56 -138 Q 45 -125 45 -103 Q 45 11 104 11 Q 140 11 154 40 Q 167 70 167 122 Q 167 174 174 200 Q 181 225 190 240 Q 210 269 231 283 Q 224 285 210 298 Q 197 310 188 322 Q 166 356 166 408 Q 166 492 154 526 Q 141 560 102 560 Q 76 560 60 590 Q 45 621 45 662 Q 45 704 54 712 Q 63 719 94 719 Q 125 719 149 716 Q 173 714 210 708 Q 248 701 278 684 Q 308 668 336 643"],"~":[561,"M 40 700 Q 40 717 94 748 Q 149 780 185 780 Q 221 780 274 763 Q 326 746 349 746 Q 356 746 398 763 Q 441 780 460 780 Q 480 780 500 743 Q 521 706 521 689 Q 521 674 470 642 Q 418 610 380 610 Q 341 610 288 628 Q 234 645 218 645 Q 203 645 159 628 Q 115 610 97 610 Q 79 610 60 646 Q 40 681 40 700"],"\u2019":[274,"M 100 437 Q 71 437 58 484 Q 45 534 43 584 Q 40 658 40 727 Q 40 780 202 780 Q 230 780 237 744 Q 244 708 244 620 Q 244 437 100 437"],"\u2018":[274,"M 174 780 Q 203 780 216 733 Q 229 683 231 633 Q 234 559 234 490 Q 234 437 72 437 Q 44 437 37 473 Q 30 509 30 598 Q 30 780 174 780"],"\u201C":[565,"M 465 780 Q 505 780 516 682 Q 525 607 525 490 Q 525 437 363 437 Q 335 437 328 473 Q 321 509 321 598 Q 321 780 465 780 M 174 780 Q 203 780 216 733 Q 229 683 231 633 Q 234 559 234 490 Q 234 437 72 437 Q 44 437 37 473 Q 30 509 30 598 Q 30 780 174 780"],"\u201D":[565,"M 100 437 Q 60 437 48 536 Q 40 610 40 727 Q 40 780 202 780 Q 230 780 237 744 Q 244 708 244 620 Q 244 437 100 437 M 391 437 Q 362 437 350 484 Q 336 534 334 584 Q 331 658 331 727 Q 331 780 493 780 Q 521 780 528 744 Q 535 708 535 620 Q 535 437 391 437"],"\u2013":[673,"M 582 190 L 57 190 Q 46 190 38 208 Q 30 227 30 262 Q 30 296 52 332 Q 74 367 95 367 L 617 367 Q 643 367 643 302 Q 643 269 622 230 Q 601 190 582 190"],"\u2014":[954,"M 890 190 L 57 190 Q 46 190 38 208 Q 30 227 30 262 Q 30 296 52 332 Q 74 367 95 367 L 925 367 Q 951 367 951 302 Q 951 269 930 230 Q 909 190 890 190"],"\u2026":[948,"M 283 94 Q 283 35 256 13 Q 229 -9 176 -9 Q 124 -9 97 13 Q 70 35 70 94 Q 70 153 98 172 Q 125 192 177 192 Q 229 192 256 172 Q 283 153 283 94 M 596 94 Q 596 35 568 13 Q 541 -9 488 -9 Q 436 -9 409 13 Q 382 35 382 94 Q 382 153 410 172 Q 437 192 489 192 Q 541 192 568 172 Q 596 153 596 94 M 908 94 Q 908 35 881 13 Q 854 -9 802 -9 Q 749 -9 722 13 Q 695 35 695 94 Q 695 153 722 172 Q 749 192 801 192 Q 853 192 880 172 Q 908 153 908 94"],\u00E9:[640,"M 298 226 Q 298 161 360 161 Q 396 161 454 186 Q 512 210 515 210 Q 534 210 565 153 Q 596 96 596 69 Q 596 30 516 10 Q 436 -10 360 -10 Q 283 -10 232 2 Q 180 14 148 32 Q 115 51 90 78 Q 66 105 54 130 Q 42 154 35 184 Q 25 228 25 275 Q 25 457 120 526 Q 167 561 225 575 Q 283 589 362 589 Q 615 589 615 413 Q 615 226 331 226 M 296 372 L 296 306 Q 325 306 344 329 Q 362 352 362 385 Q 362 445 331 445 Q 296 445 296 372 M 439 780 Q 462 780 486 742 Q 509 704 509 648 Q 509 633 422 622 Q 336 610 279 610 Q 260 610 244 634 Q 229 658 229 690 Q 229 721 304 750 Q 378 780 439 780"],\u00E8:[640,"M 298 226 Q 298 161 360 161 Q 396 161 454 186 Q 512 210 515 210 Q 534 210 565 153 Q 596 96 596 69 Q 596 30 516 10 Q 436 -10 360 -10 Q 283 -10 232 2 Q 180 14 148 32 Q 115 51 90 78 Q 66 105 54 130 Q 42 154 35 184 Q 25 228 25 275 Q 25 457 120 526 Q 167 561 225 575 Q 283 589 362 589 Q 615 589 615 413 Q 615 226 331 226 M 296 372 L 296 306 Q 325 306 344 329 Q 362 352 362 385 Q 362 445 331 445 Q 296 445 296 372 M 220 780 Q 281 780 356 750 Q 430 721 430 690 Q 430 658 414 634 Q 399 610 380 610 Q 323 610 236 622 Q 150 633 150 648 Q 150 704 174 742 Q 197 780 220 780"],\u00EA:[640,"M 298 226 Q 298 161 360 161 Q 396 161 454 186 Q 512 210 515 210 Q 534 210 565 153 Q 596 96 596 69 Q 596 30 516 10 Q 436 -10 360 -10 Q 283 -10 232 2 Q 180 14 148 32 Q 115 51 90 78 Q 66 105 54 130 Q 42 154 35 184 Q 25 228 25 275 Q 25 457 120 526 Q 167 561 225 575 Q 283 589 362 589 Q 615 589 615 413 Q 615 226 331 226 M 296 372 L 296 306 Q 325 306 344 329 Q 362 352 362 385 Q 362 445 331 445 Q 296 445 296 372 M 510 700 Q 510 665 499 638 Q 488 610 470 610 Q 456 610 330 649 Q 203 610 190 610 Q 172 610 161 638 Q 150 665 150 700 Q 150 711 224 746 Q 297 780 332 780 Q 368 780 439 746 Q 510 712 510 700"],\u00EB:[640,"M 298 226 Q 298 161 360 161 Q 396 161 454 186 Q 512 210 515 210 Q 534 210 565 153 Q 596 96 596 69 Q 596 30 516 10 Q 436 -10 360 -10 Q 283 -10 232 2 Q 180 14 148 32 Q 115 51 90 78 Q 66 105 54 130 Q 42 154 35 184 Q 25 228 25 275 Q 25 457 120 526 Q 167 561 225 575 Q 283 589 362 589 Q 615 589 615 413 Q 615 226 331 226 M 296 372 L 296 306 Q 325 306 344 329 Q 362 352 362 385 Q 362 445 331 445 Q 296 445 296 372 M 270 620 Q 242 600 190 600 Q 138 600 111 620 Q 84 639 84 692 Q 84 744 112 762 Q 139 780 190 780 Q 242 780 270 762 Q 297 744 297 692 Q 297 639 270 620 M 546 620 Q 519 600 467 600 Q 415 600 388 620 Q 361 639 361 692 Q 361 744 388 762 Q 416 780 468 780 Q 519 780 546 762 Q 574 744 574 692 Q 574 639 546 620"],\u00E0:[659,"M 220 -9 Q 129 -9 78 34 Q 56 52 40 87 Q 25 122 25 169 Q 25 216 48 251 Q 70 286 102 305 Q 134 324 177 336 Q 242 353 320 353 L 353 353 Q 353 394 324 411 Q 313 418 288 418 Q 264 418 230 405 Q 195 392 172 378 Q 149 365 141 365 Q 123 365 92 412 Q 61 460 61 499 Q 61 512 98 533 Q 135 554 202 572 Q 270 589 334 589 Q 398 589 444 578 Q 491 568 520 553 Q 550 538 570 513 Q 591 488 602 468 Q 612 448 618 416 Q 624 379 624 325 L 624 24 Q 624 13 570 6 Q 517 0 464 0 Q 412 0 396 3 Q 381 6 378 10 Q 375 14 373 24 L 365 81 L 357 81 Q 332 -9 220 -9 M 354 157 L 354 274 Q 328 274 312 252 Q 296 230 296 202 Q 296 136 326 136 Q 339 136 346 142 Q 354 149 354 157 M 239 780 Q 300 780 374 750 Q 449 721 449 690 Q 449 658 434 634 Q 418 610 399 610 Q 342 610 256 622 Q 169 633 169 648 Q 169 704 192 742 Q 216 780 239 780"],\u00E1:[659,"M 220 -9 Q 129 -9 78 34 Q 56 52 40 87 Q 25 122 25 169 Q 25 216 48 251 Q 70 286 102 305 Q 134 324 177 336 Q 242 353 320 353 L 353 353 Q 353 394 324 411 Q 313 418 288 418 Q 264 418 230 405 Q 195 392 172 378 Q 149 365 141 365 Q 123 365 92 412 Q 61 460 61 499 Q 61 512 98 533 Q 135 554 202 572 Q 270 589 334 589 Q 398 589 444 578 Q 491 568 520 553 Q 550 538 570 513 Q 591 488 602 468 Q 612 448 618 416 Q 624 379 624 325 L 624 24 Q 624 13 570 6 Q 517 0 464 0 Q 412 0 396 3 Q 381 6 378 10 Q 375 14 373 24 L 365 81 L 357 81 Q 332 -9 220 -9 M 354 157 L 354 274 Q 328 274 312 252 Q 296 230 296 202 Q 296 136 326 136 Q 339 136 346 142 Q 354 149 354 157 M 439 780 Q 462 780 486 742 Q 509 704 509 648 Q 509 633 422 622 Q 336 610 279 610 Q 260 610 244 634 Q 229 658 229 690 Q 229 721 304 750 Q 378 780 439 780"],\u00E2:[659,"M 220 -9 Q 129 -9 78 34 Q 56 52 40 87 Q 25 122 25 169 Q 25 216 48 251 Q 70 286 102 305 Q 134 324 177 336 Q 242 353 320 353 L 353 353 Q 353 394 324 411 Q 313 418 288 418 Q 264 418 230 405 Q 195 392 172 378 Q 149 365 141 365 Q 123 365 92 412 Q 61 460 61 499 Q 61 512 98 533 Q 135 554 202 572 Q 270 589 334 589 Q 398 589 444 578 Q 491 568 520 553 Q 550 538 570 513 Q 591 488 602 468 Q 612 448 618 416 Q 624 379 624 325 L 624 24 Q 624 13 570 6 Q 517 0 464 0 Q 412 0 396 3 Q 381 6 378 10 Q 375 14 373 24 L 365 81 L 357 81 Q 332 -9 220 -9 M 354 157 L 354 274 Q 328 274 312 252 Q 296 230 296 202 Q 296 136 326 136 Q 339 136 346 142 Q 354 149 354 157 M 539 700 Q 539 665 528 638 Q 517 610 499 610 Q 485 610 359 649 Q 232 610 219 610 Q 201 610 190 638 Q 179 665 179 700 Q 179 711 252 746 Q 326 780 362 780 Q 397 780 468 746 Q 539 712 539 700"],\u00E4:[659,"M 220 -9 Q 129 -9 78 34 Q 56 52 40 87 Q 25 122 25 169 Q 25 216 48 251 Q 70 286 102 305 Q 134 324 177 336 Q 242 353 320 353 L 353 353 Q 353 394 324 411 Q 313 418 288 418 Q 264 418 230 405 Q 195 392 172 378 Q 149 365 141 365 Q 123 365 92 412 Q 61 460 61 499 Q 61 512 98 533 Q 135 554 202 572 Q 270 589 334 589 Q 398 589 444 578 Q 491 568 520 553 Q 550 538 570 513 Q 591 488 602 468 Q 612 448 618 416 Q 624 379 624 325 L 624 24 Q 624 13 570 6 Q 517 0 464 0 Q 412 0 396 3 Q 381 6 378 10 Q 375 14 373 24 L 365 81 L 357 81 Q 332 -9 220 -9 M 354 157 L 354 274 Q 328 274 312 252 Q 296 230 296 202 Q 296 136 326 136 Q 339 136 346 142 Q 354 149 354 157 M 272 618 Q 244 599 192 599 Q 140 599 113 618 Q 86 638 86 690 Q 86 743 114 761 Q 141 779 192 779 Q 244 779 272 761 Q 299 743 299 690 Q 299 638 272 618 M 548 618 Q 521 599 469 599 Q 417 599 390 618 Q 363 638 363 690 Q 363 743 390 761 Q 418 779 470 779 Q 521 779 548 761 Q 576 743 576 690 Q 576 638 548 618"],\u00E7:[545,"M 279 -84 L 250 -85 Q 234 -85 234 -54 L 234 -4 Q 25 30 25 290 Q 25 362 48 418 Q 71 475 104 506 Q 137 537 180 557 Q 249 589 318 589 Q 434 589 480 571 Q 525 553 525 510 Q 525 467 509 418 Q 494 370 469 370 Q 461 370 420 387 Q 380 404 350 404 Q 321 404 306 380 Q 290 357 290 290 Q 290 222 304 198 Q 318 173 348 173 Q 377 173 421 193 Q 465 213 470 213 Q 489 213 506 168 Q 524 123 524 88 Q 524 37 475 15 Q 426 -7 335 -9 L 335 -25 Q 422 -28 422 -94 Q 422 -125 392 -144 Q 362 -164 328 -170 Q 295 -175 257 -175 Q 249 -175 244 -160 Q 239 -144 239 -127 Q 239 -110 247 -110 Q 321 -110 321 -94 Q 321 -84 279 -84"],\u00EE:[341,"M 306 534 L 306 24 Q 306 13 248 6 Q 191 0 130 0 Q 70 0 52 6 Q 35 11 35 24 L 35 516 Q 35 538 92 559 Q 149 580 215 580 Q 306 580 306 534 M 356 690 Q 356 655 345 628 Q 334 600 316 600 Q 302 600 176 639 Q 49 600 36 600 Q 18 600 7 628 Q -4 655 -4 690 Q -4 701 70 736 Q 143 770 178 770 Q 214 770 285 736 Q 356 702 356 690"],\u00EF:[341,"M 306 534 L 306 24 Q 306 13 248 6 Q 191 0 130 0 Q 70 0 52 6 Q 35 11 35 24 L 35 516 Q 35 538 92 559 Q 149 580 215 580 Q 306 580 306 534 M 118 620 Q 90 600 38 600 Q -14 600 -41 620 Q -68 639 -68 692 Q -68 744 -40 762 Q -13 780 38 780 Q 90 780 118 762 Q 145 744 145 692 Q 145 639 118 620 M 394 620 Q 367 600 315 600 Q 263 600 236 620 Q 209 639 209 692 Q 209 744 236 762 Q 264 780 316 780 Q 367 780 394 762 Q 422 744 422 692 Q 422 639 394 620"],\u00ED:[341,"M 306 534 L 306 24 Q 306 13 248 6 Q 191 0 130 0 Q 70 0 52 6 Q 35 11 35 24 L 35 516 Q 35 538 92 559 Q 149 580 215 580 Q 306 580 306 534 M 271 780 Q 294 780 318 742 Q 341 704 341 648 Q 341 633 254 622 Q 168 610 111 610 Q 92 610 76 634 Q 61 658 61 690 Q 61 721 136 750 Q 210 780 271 780"],\u00F3:[685,"M 343 -9 Q 268 -9 214 4 Q 160 17 116 50 Q 25 116 25 296 Q 25 456 118 525 Q 205 589 343 589 Q 402 589 444 584 Q 486 578 530 560 Q 573 542 600 511 Q 626 480 643 426 Q 660 371 660 296 Q 660 144 574 68 Q 488 -9 343 -9 M 365 431 Q 356 444 344 444 Q 331 444 323 436 Q 315 429 308 392 Q 301 356 301 289 Q 301 222 308 186 Q 315 150 322 143 Q 330 136 342 136 Q 355 136 362 143 Q 370 150 376 186 Q 383 222 383 276 Q 383 331 380 360 Q 378 390 374 406 Q 371 422 365 431 M 462 780 Q 485 780 508 742 Q 532 704 532 648 Q 532 633 446 622 Q 359 610 302 610 Q 283 610 268 634 Q 252 658 252 690 Q 252 721 326 750 Q 401 780 462 780"],\u00F4:[685,"M 343 -9 Q 268 -9 214 4 Q 160 17 116 50 Q 25 116 25 296 Q 25 456 118 525 Q 205 589 343 589 Q 402 589 444 584 Q 486 578 530 560 Q 573 542 600 511 Q 626 480 643 426 Q 660 371 660 296 Q 660 144 574 68 Q 488 -9 343 -9 M 365 431 Q 356 444 344 444 Q 331 444 323 436 Q 315 429 308 392 Q 301 356 301 289 Q 301 222 308 186 Q 315 150 322 143 Q 330 136 342 136 Q 355 136 362 143 Q 370 150 376 186 Q 383 222 383 276 Q 383 331 380 360 Q 378 390 374 406 Q 371 422 365 431 M 522 700 Q 522 665 511 638 Q 500 610 482 610 Q 468 610 342 649 Q 215 610 202 610 Q 184 610 173 638 Q 162 665 162 700 Q 162 711 236 746 Q 309 780 344 780 Q 380 780 451 746 Q 522 712 522 700"],\u00F6:[685,"M 343 -9 Q 268 -9 214 4 Q 160 17 116 50 Q 25 116 25 296 Q 25 456 118 525 Q 205 589 343 589 Q 402 589 444 584 Q 486 578 530 560 Q 573 542 600 511 Q 626 480 643 426 Q 660 371 660 296 Q 660 144 574 68 Q 488 -9 343 -9 M 365 431 Q 356 444 344 444 Q 331 444 323 436 Q 315 429 308 392 Q 301 356 301 289 Q 301 222 308 186 Q 315 150 322 143 Q 330 136 342 136 Q 355 136 362 143 Q 370 150 376 186 Q 383 222 383 276 Q 383 331 380 360 Q 378 390 374 406 Q 371 422 365 431 M 282 620 Q 255 600 203 600 Q 151 600 124 620 Q 97 639 97 692 Q 97 744 124 762 Q 152 780 204 780 Q 255 780 282 762 Q 310 744 310 692 Q 310 639 282 620 M 560 620 Q 532 600 480 600 Q 428 600 401 620 Q 374 639 374 692 Q 374 744 402 762 Q 429 780 480 780 Q 532 780 560 762 Q 587 744 587 692 Q 587 639 560 620"],\u00FA:[678,"M 394 16 L 384 81 L 376 81 L 374 72 Q 370 50 340 23 Q 326 10 298 0 Q 271 -9 236 -9 Q 124 -9 80 49 Q 35 107 35 251 L 35 523 Q 35 543 94 562 Q 153 580 218 580 Q 305 580 305 535 L 305 281 Q 305 205 311 170 Q 317 136 341 136 Q 373 136 373 163 L 373 523 Q 373 544 435 562 Q 497 580 570 580 Q 643 580 643 541 L 643 26 Q 643 12 580 6 Q 517 0 456 0 Q 395 0 394 16 M 459 780 Q 482 780 505 742 Q 529 704 529 648 Q 529 633 442 622 Q 356 610 299 610 Q 280 610 264 634 Q 249 658 249 690 Q 249 721 324 750 Q 398 780 459 780"],\u00F9:[678,"M 236 -9 Q 124 -9 80 49 Q 35 107 35 251 L 35 523 Q 35 543 94 562 Q 153 580 218 580 Q 305 580 305 535 L 305 281 Q 305 205 311 170 Q 317 136 341 136 Q 373 136 373 163 L 373 523 Q 373 544 435 562 Q 497 580 570 580 Q 643 580 643 541 L 643 26 Q 643 12 580 6 Q 517 0 456 0 Q 395 0 394 16 L 384 81 L 376 81 Q 367 45 340 22 Q 326 10 298 0 Q 271 -9 236 -9 M 249 780 Q 310 780 384 750 Q 459 721 459 690 Q 459 658 444 634 Q 428 610 409 610 Q 352 610 266 622 Q 179 633 179 648 Q 179 704 202 742 Q 226 780 249 780"],\u00FB:[678,"M 394 16 L 384 81 L 376 81 L 374 72 Q 370 50 340 23 Q 326 10 298 0 Q 271 -9 236 -9 Q 124 -9 80 49 Q 35 107 35 251 L 35 523 Q 35 543 94 562 Q 153 580 218 580 Q 305 580 305 535 L 305 281 Q 305 205 311 170 Q 317 136 341 136 Q 373 136 373 163 L 373 523 Q 373 544 435 562 Q 497 580 570 580 Q 643 580 643 541 L 643 26 Q 643 12 580 6 Q 517 0 456 0 Q 395 0 394 16 M 521 690 Q 521 655 510 628 Q 499 600 481 600 Q 467 600 341 639 Q 214 600 201 600 Q 183 600 172 628 Q 161 655 161 690 Q 161 701 234 736 Q 308 770 344 770 Q 379 770 450 736 Q 521 702 521 690"],\u00FC:[678,"M 394 16 L 384 81 L 376 81 L 374 72 Q 370 50 340 23 Q 326 10 298 0 Q 271 -9 236 -9 Q 124 -9 80 49 Q 35 107 35 251 L 35 523 Q 35 543 94 562 Q 153 580 218 580 Q 305 580 305 535 L 305 281 Q 305 205 311 170 Q 317 136 341 136 Q 373 136 373 163 L 373 523 Q 373 544 435 562 Q 497 580 570 580 Q 643 580 643 541 L 643 26 Q 643 12 580 6 Q 517 0 456 0 Q 395 0 394 16 M 280 620 Q 252 600 200 600 Q 148 600 121 620 Q 94 639 94 692 Q 94 744 122 762 Q 149 780 200 780 Q 252 780 280 762 Q 307 744 307 692 Q 307 639 280 620 M 556 620 Q 529 600 477 600 Q 425 600 398 620 Q 371 639 371 692 Q 371 744 398 762 Q 426 780 478 780 Q 529 780 556 762 Q 584 744 584 692 Q 584 639 556 620"],\u00F1:[673,"M 638 332 L 638 24 Q 638 13 581 6 Q 524 0 464 0 Q 403 0 386 6 Q 368 11 368 24 L 368 342 Q 368 387 364 401 Q 361 415 358 426 Q 351 445 333 445 Q 305 445 305 418 L 305 24 Q 305 13 248 6 Q 192 0 132 0 Q 71 0 53 6 Q 35 11 35 24 L 35 517 Q 35 538 92 559 Q 150 580 214 580 Q 278 580 286 543 L 295 499 L 302 499 Q 331 557 402 580 Q 431 589 466 589 Q 567 589 602 528 Q 638 468 638 332 M 68 700 Q 68 717 122 748 Q 177 780 213 780 Q 249 780 302 763 Q 354 746 377 746 Q 384 746 426 763 Q 469 780 488 780 Q 508 780 528 743 Q 549 706 549 689 Q 549 674 498 642 Q 446 610 408 610 Q 369 610 316 628 Q 262 645 246 645 Q 231 645 187 628 Q 143 610 125 610 Q 107 610 88 646 Q 68 681 68 700"]}},mont:{s:300,g:{"!":[314,"M 67 268 L 22 700 L 292 700 L 247 268 M 157 -10 Q 99 -10 62 26 Q 25 61 25 110 Q 25 160 62 194 Q 99 228 157 228 Q 216 228 252 194 Q 289 160 289 110 Q 289 61 252 26 Q 216 -10 157 -10"],'"':[489,"M 47 400 L 32 700 L 222 700 L 207 400 M 282 400 L 267 700 L 457 700 L 442 400"],"#":[740,"M 117 0 L 204 700 L 364 700 L 277 0 M 13 137 L 13 287 L 693 287 L 693 137 M 376 0 L 463 700 L 623 700 L 536 0 M 47 413 L 47 563 L 727 563 L 727 413"],$:[657,"M 318 -16 Q 230 -16 148 4 Q 66 24 13 56 L 89 228 Q 139 199 200 182 Q 262 164 320 164 Q 354 164 374 168 Q 393 173 402 182 Q 411 190 411 202 Q 411 221 390 232 Q 369 243 334 250 Q 300 258 259 266 Q 218 275 176 289 Q 135 303 100 326 Q 66 349 45 386 Q 24 424 24 480 Q 24 545 60 598 Q 97 652 170 684 Q 242 716 350 716 Q 421 716 490 701 Q 559 686 614 655 L 543 484 Q 491 510 442 523 Q 394 536 348 536 Q 314 536 294 530 Q 274 524 266 514 Q 257 504 257 492 Q 257 474 278 464 Q 299 453 334 446 Q 368 439 410 431 Q 451 423 492 409 Q 533 395 568 372 Q 602 349 623 312 Q 644 275 644 220 Q 644 156 608 102 Q 571 49 499 16 Q 427 -16 318 -16 M 264 -120 L 264 820 L 405 820 L 405 -120"],"%":[917,"M 135 0 L 613 700 L 782 700 L 304 0 M 202 320 Q 149 320 107 342 Q 65 365 40 409 Q 16 453 16 515 Q 16 577 40 620 Q 65 664 107 687 Q 149 710 202 710 Q 255 710 297 687 Q 339 664 364 620 Q 388 577 388 515 Q 388 453 364 409 Q 339 365 297 342 Q 255 320 202 320 M 202 428 Q 219 428 232 446 Q 246 465 246 515 Q 246 565 232 584 Q 219 602 202 602 Q 186 602 172 584 Q 158 565 158 515 Q 158 465 172 446 Q 186 428 202 428 M 715 -10 Q 662 -10 620 12 Q 578 35 554 79 Q 529 123 529 185 Q 529 247 554 290 Q 578 334 620 357 Q 662 380 715 380 Q 768 380 810 357 Q 852 334 876 290 Q 901 247 901 185 Q 901 123 876 79 Q 852 35 810 12 Q 768 -10 715 -10 M 715 98 Q 732 98 746 116 Q 759 135 759 185 Q 759 235 746 254 Q 732 272 715 272 Q 699 272 685 254 Q 671 235 671 185 Q 671 135 685 116 Q 699 98 715 98"],"&":[777,"M 626 -13 L 202 351 Q 168 379 146 408 Q 124 436 113 465 Q 102 494 102 523 Q 102 579 134 622 Q 165 664 222 688 Q 278 712 354 712 Q 424 712 476 690 Q 528 669 557 629 Q 586 589 586 535 Q 586 487 562 448 Q 537 409 486 377 Q 436 345 359 316 Q 319 301 294 285 Q 269 269 258 252 Q 247 234 247 212 Q 247 196 258 182 Q 268 168 288 160 Q 307 152 335 152 Q 389 152 436 180 Q 484 209 518 263 Q 553 317 566 392 L 747 338 Q 724 235 664 155 Q 603 75 514 30 Q 426 -16 318 -16 Q 234 -16 168 10 Q 102 37 64 83 Q 26 129 26 187 Q 26 245 52 290 Q 77 334 130 370 Q 184 405 266 436 Q 316 455 344 471 Q 373 487 385 501 Q 397 516 397 530 Q 397 546 386 556 Q 376 566 355 566 Q 332 566 320 554 Q 307 543 307 526 Q 307 515 312 504 Q 318 493 334 478 Q 350 462 379 437 L 747 124"],"'":[254,"M 47 400 L 32 700 L 222 700 L 207 400"],"(":[381,"M 180 -194 Q 116 -104 82 16 Q 47 137 47 274 Q 47 411 82 532 Q 116 652 180 742 L 396 742 Q 329 622 298 508 Q 268 395 268 274 Q 268 153 298 40 Q 329 -74 396 -194"],")":[381,"M -15 -194 Q 53 -74 83 40 Q 113 153 113 274 Q 113 395 83 508 Q 53 622 -15 742 L 201 742 Q 266 652 300 532 Q 334 411 334 274 Q 334 137 300 16 Q 266 -104 201 -194"],"*":[473,"M 169 322 L 172 450 L 189 440 L 74 369 L 6 481 L 134 549 L 134 515 L 6 583 L 74 695 L 189 624 L 172 614 L 169 742 L 303 742 L 300 614 L 283 624 L 398 695 L 467 583 L 339 515 L 339 549 L 467 481 L 398 369 L 283 440 L 300 450 L 303 322"],"+":[620,"M 220 105 L 220 595 L 400 595 L 400 105 M 55 265 L 55 435 L 565 435 L 565 265"],",":[304,"M 35 -160 L 119 121 L 152 -5 Q 94 -5 57 28 Q 20 62 20 120 Q 20 179 58 214 Q 95 248 152 248 Q 209 248 246 214 Q 284 179 284 120 Q 284 104 282 88 Q 279 72 271 50 Q 263 27 245 -11 L 175 -160"],"-":[390,"M 45 204 L 45 374 L 345 374 L 345 204"],".":[304,"M 152 -10 Q 96 -10 58 26 Q 20 63 20 120 Q 20 178 58 213 Q 96 248 152 248 Q 208 248 246 213 Q 284 178 284 120 Q 284 63 246 26 Q 208 -10 152 -10"],"/":[440,"M -40 -100 L 290 842 L 490 842 L 160 -100"],"0":[692,"M 346 -16 Q 253 -16 182 27 Q 110 70 70 152 Q 29 234 29 350 Q 29 466 70 548 Q 110 630 182 673 Q 253 716 346 716 Q 439 716 510 673 Q 582 630 622 548 Q 663 466 663 350 Q 663 234 622 152 Q 582 70 510 27 Q 439 -16 346 -16 M 346 173 Q 369 173 387 189 Q 405 205 416 244 Q 426 283 426 350 Q 426 418 416 456 Q 405 495 387 511 Q 369 527 346 527 Q 323 527 305 511 Q 287 495 276 456 Q 266 418 266 350 Q 266 283 276 244 Q 287 205 305 189 Q 323 173 346 173"],"1":[418,"M 125 0 L 125 618 L 226 522 L 5 522 L 5 700 L 361 700 L 361 0"],"2":[608,"M 28 0 L 28 145 L 281 379 Q 305 402 316 419 Q 328 436 332 450 Q 336 463 336 475 Q 336 501 319 516 Q 302 530 268 530 Q 237 530 209 514 Q 181 497 165 465 L -13 554 Q 25 626 101 671 Q 177 716 290 716 Q 373 716 437 689 Q 501 662 537 613 Q 573 564 573 497 Q 573 463 564 429 Q 556 395 530 358 Q 504 320 453 274 L 263 101 L 226 183 L 589 183 L 589 0"],"3":[614,"M 270 -16 Q 198 -16 124 0 Q 50 16 -6 47 L 74 221 Q 119 195 168 182 Q 218 170 262 170 Q 302 170 328 184 Q 353 197 353 224 Q 353 247 334 260 Q 315 272 270 272 L 177 272 L 177 417 L 358 601 L 379 522 L 30 522 L 30 700 L 552 700 L 552 555 L 371 371 L 258 435 L 320 435 Q 452 435 521 376 Q 590 317 590 224 Q 590 164 556 109 Q 523 54 452 19 Q 382 -16 270 -16"],"4":[712,"M 23 120 L 23 270 L 320 700 L 562 700 L 276 270 L 166 303 L 708 303 L 708 120 M 386 0 L 386 120 L 393 303 L 393 410 L 615 410 L 615 0"],"5":[619,"M 281 -16 Q 209 -16 135 0 Q 61 16 5 47 L 85 221 Q 130 195 179 182 Q 228 170 272 170 Q 312 170 338 184 Q 364 198 364 225 Q 364 240 355 252 Q 346 263 324 269 Q 301 275 258 275 L 55 275 L 90 700 L 555 700 L 555 522 L 173 522 L 292 623 L 271 352 L 152 453 L 315 453 Q 419 453 482 423 Q 544 393 572 342 Q 601 292 601 230 Q 601 168 568 112 Q 534 55 464 20 Q 393 -16 281 -16"],"6":[661,"M 365 -16 Q 265 -16 190 22 Q 114 61 72 138 Q 29 214 29 328 Q 29 451 78 538 Q 127 624 214 670 Q 302 716 417 716 Q 479 716 536 702 Q 594 687 634 661 L 549 496 Q 518 518 486 526 Q 455 533 422 533 Q 351 533 308 490 Q 266 448 266 367 Q 266 352 266 338 Q 266 323 266 308 L 212 347 Q 232 381 259 404 Q 286 428 323 440 Q 360 453 409 453 Q 473 453 528 426 Q 582 398 616 348 Q 649 298 649 229 Q 649 154 611 99 Q 573 44 508 14 Q 444 -16 365 -16 M 349 147 Q 370 147 386 156 Q 403 164 412 180 Q 421 196 421 218 Q 421 251 401 270 Q 381 290 349 290 Q 328 290 312 281 Q 296 272 286 256 Q 277 240 277 218 Q 277 196 286 180 Q 296 164 312 156 Q 328 147 349 147"],"7":[645,"M 129 0 L 393 616 L 456 517 L 124 517 L 216 624 L 216 415 L 21 415 L 21 700 L 620 700 L 620 555 L 387 0"],"8":[678,"M 339 -16 Q 246 -16 176 12 Q 105 39 65 90 Q 25 140 25 208 Q 25 276 66 324 Q 107 372 178 397 Q 249 422 339 422 Q 429 422 500 397 Q 571 372 612 324 Q 653 276 653 208 Q 653 140 613 90 Q 573 39 502 12 Q 432 -16 339 -16 M 339 143 Q 373 143 394 162 Q 416 182 416 216 Q 416 250 394 270 Q 373 289 339 289 Q 305 289 284 270 Q 262 250 262 216 Q 262 182 284 162 Q 305 143 339 143 M 339 437 Q 363 437 379 453 Q 395 469 395 497 Q 395 526 379 542 Q 363 557 339 557 Q 315 557 299 542 Q 283 526 283 497 Q 283 469 299 453 Q 315 437 339 437 M 339 308 Q 257 308 192 332 Q 126 355 88 400 Q 50 444 50 507 Q 50 571 87 618 Q 124 664 189 690 Q 254 716 339 716 Q 424 716 489 690 Q 554 664 591 618 Q 628 571 628 507 Q 628 444 590 400 Q 552 355 487 332 Q 422 308 339 308"],"9":[661,"M 244 -16 Q 182 -16 124 -2 Q 67 13 27 39 L 112 204 Q 143 182 174 174 Q 206 167 239 167 Q 310 167 352 210 Q 395 252 395 333 Q 395 348 395 362 Q 395 377 395 392 L 449 353 Q 430 319 402 296 Q 375 272 338 260 Q 301 247 252 247 Q 188 247 134 274 Q 79 302 46 352 Q 12 403 12 471 Q 12 546 50 601 Q 88 656 152 686 Q 217 716 296 716 Q 396 716 472 678 Q 547 639 590 563 Q 632 487 632 372 Q 632 249 583 162 Q 534 76 447 30 Q 360 -16 244 -16 M 312 410 Q 333 410 350 419 Q 366 428 375 444 Q 384 460 384 482 Q 384 504 375 520 Q 366 536 350 544 Q 333 553 312 553 Q 291 553 275 544 Q 259 536 250 520 Q 240 504 240 482 Q 240 449 260 430 Q 281 410 312 410"],":":[304,"M 152 299 Q 96 299 58 336 Q 20 372 20 429 Q 20 487 58 522 Q 96 557 152 557 Q 208 557 246 522 Q 284 487 284 429 Q 284 372 246 336 Q 208 299 152 299 M 152 -10 Q 96 -10 58 26 Q 20 63 20 120 Q 20 178 58 213 Q 96 248 152 248 Q 208 248 246 213 Q 284 178 284 120 Q 284 63 246 26 Q 208 -10 152 -10"],";":[304,"M 152 299 Q 96 299 58 336 Q 20 372 20 429 Q 20 487 58 522 Q 96 557 152 557 Q 208 557 246 522 Q 284 487 284 429 Q 284 372 246 336 Q 208 299 152 299 M 35 -160 L 119 121 L 152 -5 Q 94 -5 57 28 Q 20 62 20 120 Q 20 179 58 214 Q 95 248 152 248 Q 209 248 246 214 Q 284 179 284 120 Q 284 104 282 88 Q 279 72 271 50 Q 263 27 245 -11 L 175 -160"],"<":[620,"M 565 76 L 55 261 L 55 439 L 565 624 L 565 454 L 119 301 L 119 399 L 565 246"],"=":[620,"M 55 395 L 55 565 L 565 565 L 565 395 M 55 135 L 55 305 L 565 305 L 565 135"],">":[620,"M 55 76 L 55 246 L 501 399 L 501 301 L 55 454 L 55 624 L 565 439 L 565 261"],"?":[606,"M 207 268 Q 207 298 216 322 Q 226 346 240 365 Q 255 384 272 400 Q 288 415 302 429 Q 317 443 326 457 Q 336 471 336 486 Q 336 509 316 521 Q 297 533 269 533 Q 237 533 209 515 Q 181 497 165 465 L -13 554 Q 25 626 102 671 Q 179 716 299 716 Q 378 716 440 694 Q 501 673 537 630 Q 573 588 573 525 Q 573 487 562 458 Q 550 429 532 408 Q 513 386 493 368 Q 473 350 454 334 Q 436 319 424 303 Q 413 287 413 268 M 310 -10 Q 252 -10 215 26 Q 178 61 178 110 Q 178 160 215 194 Q 252 228 310 228 Q 369 228 406 194 Q 442 160 442 110 Q 442 61 406 26 Q 369 -10 310 -10"],"@":[1037,"M 523 -210 Q 410 -210 319 -175 Q 228 -140 163 -77 Q 98 -14 64 70 Q 29 155 29 253 Q 29 350 64 434 Q 98 517 164 580 Q 229 643 321 678 Q 413 714 527 714 Q 635 714 724 680 Q 812 647 876 588 Q 939 528 974 450 Q 1008 371 1008 281 Q 1008 186 976 121 Q 944 56 890 24 Q 837 -9 773 -9 Q 691 -9 643 38 Q 595 85 595 177 L 595 198 L 595 245 L 586 424 L 586 479 L 778 479 L 778 193 Q 778 162 790 150 Q 801 138 817 138 Q 831 138 842 150 Q 854 161 861 192 Q 868 222 868 278 Q 868 346 844 402 Q 820 459 775 500 Q 730 542 667 564 Q 604 587 527 587 Q 450 587 387 562 Q 324 537 278 492 Q 233 446 208 385 Q 184 324 184 253 Q 184 180 208 118 Q 232 57 277 12 Q 322 -34 384 -58 Q 447 -83 523 -83 Q 573 -83 624 -72 Q 674 -62 725 -39 L 767 -162 Q 722 -184 656 -197 Q 590 -210 523 -210 M 463 -9 Q 409 -9 360 21 Q 312 51 282 107 Q 251 163 251 240 Q 251 317 281 372 Q 311 428 360 458 Q 408 488 463 488 Q 527 488 567 457 Q 607 426 626 370 Q 645 315 645 240 Q 645 166 628 110 Q 610 53 570 22 Q 531 -9 463 -9 M 518 148 Q 539 148 555 158 Q 571 169 580 190 Q 590 210 590 240 Q 590 270 580 290 Q 571 310 555 320 Q 539 331 518 331 Q 498 331 482 320 Q 465 310 456 290 Q 447 270 447 240 Q 447 210 456 190 Q 465 169 482 158 Q 498 148 518 148"],A:[806,"M -19 0 L 287 700 L 519 700 L 825 0 L 581 0 L 355 588 L 447 588 L 221 0 M 163 122 L 223 292 L 545 292 L 605 122"],B:[773,"M 57 0 L 57 700 L 431 700 Q 576 700 645 648 Q 714 597 714 517 Q 714 464 684 422 Q 655 381 599 357 Q 543 333 461 333 L 481 387 Q 563 387 622 364 Q 682 341 714 298 Q 747 254 747 193 Q 747 102 672 51 Q 596 0 451 0 M 289 165 L 431 165 Q 470 165 490 179 Q 509 193 509 220 Q 509 247 490 261 Q 470 275 431 275 L 273 275 L 273 431 L 399 431 Q 439 431 458 444 Q 476 458 476 483 Q 476 509 458 522 Q 439 535 399 535 L 289 535"],C:[737,"M 419 -16 Q 335 -16 264 10 Q 192 37 140 86 Q 87 135 58 202 Q 29 269 29 350 Q 29 431 58 498 Q 87 565 140 614 Q 192 663 264 690 Q 335 716 419 716 Q 522 716 602 680 Q 681 644 733 576 L 584 443 Q 553 482 516 503 Q 478 525 431 525 Q 394 525 364 513 Q 334 501 312 478 Q 291 455 279 422 Q 267 390 267 350 Q 267 310 279 278 Q 291 245 312 222 Q 334 199 364 187 Q 394 175 431 175 Q 478 175 516 196 Q 553 218 584 257 L 733 124 Q 681 57 602 20 Q 522 -16 419 -16"],D:[826,"M 57 0 L 57 700 L 402 700 Q 519 700 608 658 Q 697 615 747 537 Q 797 459 797 350 Q 797 242 747 164 Q 697 85 608 42 Q 519 0 402 0 M 293 184 L 392 184 Q 442 184 480 203 Q 517 222 538 260 Q 559 297 559 350 Q 559 404 538 441 Q 517 478 480 497 Q 442 516 392 516 L 293 516"],E:[673,"M 57 0 L 57 700 L 626 700 L 626 522 L 289 522 L 289 178 L 639 178 L 639 0 M 273 270 L 273 440 L 585 440 L 585 270"],F:[644,"M 57 0 L 57 700 L 626 700 L 626 522 L 293 522 L 293 0 M 277 224 L 277 402 L 585 402 L 585 224"],G:[769,"M 420 -16 Q 335 -16 264 10 Q 192 37 140 86 Q 87 135 58 202 Q 29 269 29 350 Q 29 431 58 498 Q 87 565 140 614 Q 193 663 266 690 Q 338 716 425 716 Q 529 716 610 681 Q 692 646 745 581 L 594 448 Q 561 486 522 505 Q 484 525 437 525 Q 398 525 366 513 Q 335 501 313 478 Q 291 455 279 423 Q 267 391 267 350 Q 267 311 279 278 Q 291 246 313 223 Q 335 200 366 188 Q 396 175 434 175 Q 474 175 512 188 Q 550 202 593 235 L 725 73 Q 661 30 579 7 Q 497 -16 420 -16 M 725 73 L 520 103 L 520 369 L 725 369"],H:[804,"M 511 0 L 511 700 L 747 700 L 747 0 M 57 0 L 57 700 L 293 700 L 293 0 M 277 258 L 277 452 L 527 452 L 527 258"],I:[350,"M 57 0 L 57 700 L 293 700 L 293 0"],J:[574,"M 234 -16 Q 152 -16 86 10 Q 20 37 -24 88 L 103 238 Q 131 204 158 186 Q 185 169 214 169 Q 290 169 290 256 L 290 522 L 52 522 L 52 700 L 523 700 L 523 270 Q 523 126 449 55 Q 375 -16 234 -16"],K:[765,"M 268 150 L 255 409 L 519 700 L 776 700 L 480 374 L 349 240 M 57 0 L 57 700 L 289 700 L 289 0 M 517 0 L 311 272 L 464 434 L 790 0"],L:[617,"M 57 0 L 57 700 L 293 700 L 293 183 L 609 183 L 609 0"],M:[954,"M 57 0 L 57 700 L 251 700 L 531 243 L 429 243 L 701 700 L 895 700 L 897 0 L 682 0 L 680 376 L 714 376 L 528 63 L 424 63 L 230 376 L 272 376 L 272 0"],N:[804,"M 57 0 L 57 700 L 251 700 L 607 274 L 517 274 L 517 700 L 747 700 L 747 0 L 553 0 L 197 426 L 287 426 L 287 0"],O:[848,"M 425 -16 Q 339 -16 266 11 Q 194 38 141 88 Q 88 137 58 204 Q 29 271 29 350 Q 29 430 58 496 Q 88 563 141 612 Q 194 662 266 689 Q 339 716 424 716 Q 510 716 582 689 Q 654 662 707 612 Q 760 563 790 496 Q 819 430 819 350 Q 819 271 790 204 Q 760 137 707 88 Q 654 38 582 11 Q 510 -16 425 -16 M 424 175 Q 457 175 486 187 Q 514 199 536 222 Q 557 244 569 276 Q 581 309 581 350 Q 581 391 569 424 Q 557 456 536 478 Q 514 501 486 513 Q 457 525 424 525 Q 391 525 362 513 Q 334 501 312 478 Q 291 456 279 424 Q 267 391 267 350 Q 267 309 279 276 Q 291 244 312 222 Q 334 199 362 187 Q 391 175 424 175"],P:[743,"M 57 0 L 57 700 L 394 700 Q 492 700 564 668 Q 635 636 674 576 Q 713 517 713 436 Q 713 355 674 296 Q 635 237 564 204 Q 492 172 394 172 L 188 172 L 293 273 L 293 0 M 293 247 L 188 354 L 379 354 Q 428 354 452 376 Q 475 398 475 436 Q 475 474 452 496 Q 428 518 379 518 L 188 518 L 293 625"],Q:[848,"M 424 -16 Q 339 -16 266 11 Q 194 38 141 88 Q 88 137 58 204 Q 29 271 29 350 Q 29 430 58 496 Q 88 563 141 612 Q 194 662 266 689 Q 339 716 424 716 Q 510 716 582 689 Q 654 662 707 612 Q 760 563 790 496 Q 819 430 819 350 Q 819 271 790 204 Q 760 137 707 88 Q 654 38 582 11 Q 510 -16 424 -16 M 653 -177 Q 604 -177 562 -168 Q 520 -158 480 -136 Q 441 -114 398 -76 Q 355 -37 302 20 L 546 80 Q 570 43 587 23 Q 604 3 620 -5 Q 637 -13 658 -13 Q 710 -13 755 32 L 857 -88 Q 782 -177 653 -177 M 424 175 Q 457 175 486 187 Q 514 199 536 222 Q 557 244 569 276 Q 581 309 581 350 Q 581 391 569 424 Q 557 456 536 478 Q 514 501 486 513 Q 457 525 424 525 Q 391 525 362 513 Q 334 501 312 478 Q 291 456 279 424 Q 267 391 267 350 Q 267 309 279 276 Q 291 244 312 222 Q 334 199 362 187 Q 391 175 424 175"],R:[745,"M 57 0 L 57 700 L 384 700 Q 545 700 629 629 Q 713 558 713 436 Q 713 355 674 296 Q 635 238 564 207 Q 492 176 394 176 L 188 176 L 293 273 L 293 0 M 476 0 L 304 255 L 554 255 L 728 0 M 293 247 L 188 354 L 379 354 Q 428 354 452 376 Q 475 398 475 436 Q 475 474 452 496 Q 428 518 379 518 L 188 518 L 293 625"],S:[657,"M 318 -16 Q 230 -16 148 4 Q 66 24 13 56 L 89 228 Q 139 199 200 182 Q 262 164 320 164 Q 354 164 374 168 Q 393 173 402 182 Q 411 190 411 202 Q 411 221 390 232 Q 369 243 334 250 Q 300 258 259 266 Q 218 275 176 289 Q 135 303 100 326 Q 66 349 45 386 Q 24 424 24 480 Q 24 545 60 598 Q 97 652 170 684 Q 242 716 350 716 Q 421 716 490 701 Q 559 686 614 655 L 543 484 Q 491 510 442 523 Q 394 536 348 536 Q 314 536 294 530 Q 274 524 266 514 Q 257 504 257 492 Q 257 474 278 464 Q 299 453 334 446 Q 368 439 410 431 Q 451 423 492 409 Q 533 395 568 372 Q 602 349 623 312 Q 644 275 644 220 Q 644 156 608 102 Q 571 49 499 16 Q 427 -16 318 -16"],T:[654,"M 209 0 L 209 517 L 4 517 L 4 700 L 650 700 L 650 517 L 445 517 L 445 0"],U:[784,"M 392 -16 Q 231 -16 141 71 Q 51 158 51 315 L 51 700 L 287 700 L 287 322 Q 287 242 316 208 Q 345 175 394 175 Q 444 175 472 208 Q 501 242 501 322 L 501 700 L 733 700 L 733 315 Q 733 158 643 71 Q 553 -16 392 -16"],V:[786,"M 277 0 L -19 700 L 235 700 L 476 109 L 325 109 L 573 700 L 805 700 L 509 0"],W:[1206,"M 234 0 L 10 700 L 253 700 L 434 109 L 312 109 L 504 700 L 721 700 L 900 109 L 783 109 L 972 700 L 1196 700 L 972 0 L 719 0 L 573 484 L 641 484 L 487 0"],X:[762,"M -8 0 L 304 436 L 303 271 L 1 700 L 266 700 L 442 440 L 329 439 L 501 700 L 755 700 L 453 280 L 453 444 L 770 0 L 500 0 L 324 272 L 433 273 L 261 0"],Y:[710,"M 237 0 L 237 307 L 291 166 L -27 700 L 222 700 L 437 335 L 292 335 L 509 700 L 737 700 L 421 166 L 473 307 L 473 0"],Z:[687,"M 32 0 L 32 145 L 422 599 L 451 517 L 42 517 L 42 700 L 659 700 L 659 555 L 269 101 L 240 183 L 675 183 L 675 0"],"[":[410,"M 57 -194 L 57 742 L 400 742 L 400 572 L 283 572 L 283 -24 L 400 -24 L 400 -194"],"\\":[440,"M 280 -100 L -50 842 L 150 842 L 480 -100"],"]":[410,"M 10 -194 L 10 -24 L 127 -24 L 127 572 L 10 572 L 10 742 L 353 742 L 353 -194"],"^":[620,"M 36 139 L 221 561 L 399 561 L 584 139 L 414 139 L 261 508 L 359 508 L 206 139"],_:[500,"M 0 -120 L 0 0 L 500 0 L 500 -120"],"`":[600,"M 255 607 L 58 767 L 273 767 L 405 607"],a:[639,"M 381 0 L 381 97 L 365 123 L 365 307 Q 365 347 340 368 Q 316 389 261 389 Q 224 389 186 378 Q 148 366 121 346 L 49 495 Q 97 525 164 541 Q 231 557 295 557 Q 436 557 514 494 Q 591 431 591 294 L 591 0 M 226 -10 Q 159 -10 114 13 Q 69 36 46 74 Q 23 113 23 160 Q 23 213 50 250 Q 77 287 132 306 Q 188 325 273 325 L 387 325 L 387 216 L 309 216 Q 273 216 256 204 Q 240 193 240 170 Q 240 151 254 138 Q 269 126 294 126 Q 317 126 336 138 Q 356 151 365 178 L 394 111 Q 381 50 339 20 Q 297 -10 226 -10"],b:[700,"M 415 -10 Q 340 -10 294 20 Q 248 50 228 113 Q 207 176 207 274 Q 207 371 229 434 Q 251 496 298 526 Q 344 557 415 557 Q 487 557 547 523 Q 607 489 643 426 Q 679 362 679 274 Q 679 186 643 122 Q 607 59 547 24 Q 487 -10 415 -10 M 50 0 L 50 742 L 276 742 L 276 474 L 266 274 L 265 74 L 265 0 M 361 166 Q 386 166 406 178 Q 426 190 438 214 Q 450 239 450 274 Q 450 310 438 334 Q 426 357 406 369 Q 386 381 361 381 Q 336 381 316 369 Q 296 357 284 334 Q 272 310 272 274 Q 272 239 284 214 Q 296 190 316 178 Q 336 166 361 166"],c:[615,"M 344 -10 Q 250 -10 177 26 Q 104 62 62 126 Q 21 191 21 274 Q 21 357 62 421 Q 104 485 177 521 Q 250 557 344 557 Q 444 557 515 514 Q 586 471 613 395 L 438 309 Q 421 347 396 364 Q 372 381 343 381 Q 318 381 296 369 Q 275 357 262 334 Q 250 310 250 274 Q 250 238 262 214 Q 275 190 296 178 Q 318 166 343 166 Q 372 166 396 183 Q 421 200 438 238 L 613 152 Q 586 76 515 33 Q 444 -10 344 -10"],d:[705,"M 290 -10 Q 219 -10 158 24 Q 98 59 62 122 Q 26 186 26 274 Q 26 362 62 426 Q 98 489 158 523 Q 219 557 290 557 Q 362 557 408 526 Q 454 496 476 434 Q 498 371 498 274 Q 498 176 478 113 Q 457 50 412 20 Q 366 -10 290 -10 M 344 166 Q 369 166 389 178 Q 409 190 421 214 Q 433 239 433 274 Q 433 310 421 334 Q 409 357 389 369 Q 369 381 344 381 Q 319 381 299 369 Q 279 357 267 334 Q 255 310 255 274 Q 255 239 267 214 Q 279 190 299 178 Q 319 166 344 166 M 440 0 L 440 74 L 439 274 L 429 474 L 429 742 L 655 742 L 655 0"],e:[653,"M 352 -10 Q 252 -10 178 27 Q 103 64 62 128 Q 21 193 21 274 Q 21 357 62 421 Q 102 485 172 521 Q 243 557 331 557 Q 412 557 480 525 Q 549 493 590 430 Q 632 367 632 274 Q 632 262 631 248 Q 630 233 629 221 L 208 221 L 208 330 L 509 330 L 424 301 Q 424 333 412 356 Q 401 378 381 390 Q 361 403 333 403 Q 305 403 284 390 Q 264 378 253 356 Q 242 333 242 301 L 242 267 Q 242 232 256 207 Q 270 182 296 170 Q 322 157 359 157 Q 397 157 422 167 Q 446 177 473 197 L 591 78 Q 551 35 492 12 Q 434 -10 352 -10"],f:[426,"M 75 0 L 75 520 Q 75 626 138 689 Q 202 752 319 752 Q 355 752 392 746 Q 428 739 453 725 L 399 568 Q 388 573 375 577 Q 362 581 348 581 Q 324 581 309 566 Q 294 551 294 518 L 294 492 L 301 399 L 301 0 M 0 352 L 0 517 L 413 517 L 413 352"],g:[711,"M 328 -204 Q 247 -204 176 -187 Q 105 -170 54 -136 L 130 18 Q 162 -7 212 -22 Q 261 -36 305 -36 Q 375 -36 405 -6 Q 435 23 435 78 L 435 124 L 445 294 L 446 464 L 446 547 L 661 547 L 661 109 Q 661 -50 573 -127 Q 485 -204 328 -204 M 284 30 Q 215 30 155 62 Q 95 95 58 154 Q 21 213 21 294 Q 21 375 58 434 Q 95 493 155 525 Q 215 557 284 557 Q 355 557 400 529 Q 446 501 468 442 Q 490 384 490 294 Q 490 204 468 146 Q 446 87 400 58 Q 355 30 284 30 M 344 206 Q 371 206 392 217 Q 413 228 425 248 Q 437 268 437 294 Q 437 321 425 340 Q 413 360 392 370 Q 371 381 344 381 Q 318 381 296 370 Q 275 360 262 340 Q 250 321 250 294 Q 250 268 262 248 Q 275 228 296 217 Q 318 206 344 206"],h:[702,"M 50 0 L 50 742 L 276 742 L 276 387 L 222 433 Q 254 495 308 526 Q 363 557 430 557 Q 493 557 544 532 Q 595 506 624 452 Q 654 398 654 312 L 654 0 L 428 0 L 428 273 Q 428 324 410 346 Q 392 367 361 367 Q 338 367 318 356 Q 299 346 288 322 Q 276 298 276 257 L 276 0"],i:[326,"M 50 0 L 50 547 L 276 547 L 276 0 M 163 591 Q 101 591 64 624 Q 27 657 27 706 Q 27 755 64 788 Q 101 821 163 821 Q 225 821 262 790 Q 299 759 299 710 Q 299 658 262 624 Q 225 591 163 591"],j:[334,"M 45 -204 Q 5 -204 -32 -197 Q -68 -190 -94 -177 L -40 -20 Q -16 -33 11 -33 Q 31 -33 44 -18 Q 58 -3 58 30 L 58 547 L 284 547 L 284 28 Q 284 -78 221 -141 Q 158 -204 45 -204 M 171 591 Q 109 591 72 624 Q 35 657 35 706 Q 35 755 72 788 Q 109 821 171 821 Q 233 821 270 790 Q 307 759 307 710 Q 307 658 270 624 Q 233 591 171 591"],k:[701,"M 239 90 L 244 356 L 433 547 L 700 547 L 450 285 L 337 194 M 50 0 L 50 742 L 276 742 L 276 0 M 445 0 L 295 190 L 434 361 L 718 0"],l:[326,"M 50 0 L 50 742 L 276 742 L 276 0"],m:[1040,"M 50 0 L 50 547 L 265 547 L 265 390 L 221 434 Q 252 496 304 526 Q 356 557 420 557 Q 492 557 548 520 Q 603 482 622 401 L 553 412 Q 583 480 640 518 Q 698 557 774 557 Q 836 557 886 532 Q 935 506 964 452 Q 992 398 992 312 L 992 0 L 766 0 L 766 273 Q 766 324 749 346 Q 732 367 705 367 Q 685 367 669 357 Q 653 347 644 326 Q 634 304 634 267 L 634 0 L 408 0 L 408 273 Q 408 324 392 346 Q 376 367 347 367 Q 327 367 311 357 Q 295 347 286 326 Q 276 304 276 267 L 276 0"],n:[702,"M 50 0 L 50 547 L 265 547 L 265 387 L 222 433 Q 254 495 308 526 Q 363 557 430 557 Q 493 557 544 532 Q 595 506 624 452 Q 654 398 654 312 L 654 0 L 428 0 L 428 273 Q 428 324 410 346 Q 392 367 361 367 Q 338 367 318 356 Q 299 346 288 322 Q 276 298 276 257 L 276 0"],o:[678,"M 339 -10 Q 246 -10 174 26 Q 103 63 62 127 Q 21 191 21 274 Q 21 357 62 421 Q 103 485 174 521 Q 246 557 339 557 Q 432 557 504 521 Q 576 485 616 421 Q 657 357 657 274 Q 657 191 616 127 Q 576 63 504 26 Q 432 -10 339 -10 M 339 166 Q 364 166 384 178 Q 404 190 416 214 Q 428 239 428 274 Q 428 310 416 334 Q 404 357 384 369 Q 364 381 339 381 Q 314 381 294 369 Q 274 357 262 334 Q 250 310 250 274 Q 250 239 262 214 Q 274 190 294 178 Q 314 166 339 166"],p:[700,"M 415 -10 Q 344 -10 298 20 Q 251 51 229 114 Q 207 176 207 273 Q 207 372 228 434 Q 248 497 294 527 Q 340 557 415 557 Q 487 557 547 522 Q 607 488 643 424 Q 679 361 679 273 Q 679 185 643 122 Q 607 58 547 24 Q 487 -10 415 -10 M 50 -194 L 50 547 L 265 547 L 265 473 L 266 273 L 276 73 L 276 -194 M 361 166 Q 386 166 406 178 Q 426 190 438 214 Q 450 238 450 273 Q 450 309 438 333 Q 426 357 406 369 Q 386 381 361 381 Q 336 381 316 369 Q 296 357 284 333 Q 272 309 272 273 Q 272 238 284 214 Q 296 190 316 178 Q 336 166 361 166"],q:[700,"M 285 -10 Q 214 -10 154 24 Q 93 58 57 122 Q 21 185 21 273 Q 21 361 57 424 Q 93 488 154 522 Q 214 557 285 557 Q 361 557 406 527 Q 452 497 472 434 Q 493 372 493 273 Q 493 176 471 114 Q 449 51 403 20 Q 357 -10 285 -10 M 339 166 Q 364 166 384 178 Q 404 190 416 214 Q 428 238 428 273 Q 428 309 416 333 Q 404 357 384 369 Q 364 381 339 381 Q 314 381 294 369 Q 274 357 262 333 Q 250 309 250 273 Q 250 238 262 214 Q 274 190 294 178 Q 314 166 339 166 M 424 -194 L 424 73 L 434 273 L 435 473 L 435 547 L 650 547 L 650 -194"],r:[456,"M 50 0 L 50 547 L 265 547 L 265 382 L 230 429 Q 255 493 310 525 Q 365 557 442 557 L 442 357 Q 427 359 416 360 Q 404 361 392 361 Q 341 361 308 334 Q 276 308 276 243 L 276 0"],s:[565,"M 264 -10 Q 194 -10 126 5 Q 58 20 16 44 L 78 193 Q 117 170 168 157 Q 220 144 269 144 Q 310 144 324 151 Q 339 158 339 170 Q 339 182 322 188 Q 305 193 277 196 Q 249 199 216 204 Q 182 208 148 217 Q 114 226 86 244 Q 58 262 41 292 Q 24 323 24 370 Q 24 422 56 464 Q 87 506 150 532 Q 212 557 304 557 Q 364 557 424 546 Q 484 535 527 512 L 465 363 Q 423 386 382 394 Q 342 403 307 403 Q 264 403 248 395 Q 233 387 233 377 Q 233 365 250 359 Q 267 353 295 350 Q 323 347 356 342 Q 390 338 424 328 Q 457 319 485 301 Q 513 283 530 252 Q 547 222 547 175 Q 547 126 516 84 Q 485 41 422 16 Q 359 -10 264 -10"],t:[460,"M 314 -10 Q 201 -10 138 44 Q 75 99 75 212 L 75 670 L 301 670 L 301 214 Q 301 189 314 175 Q 328 161 348 161 Q 377 161 399 176 L 453 19 Q 427 4 390 -3 Q 354 -10 314 -10 M 0 382 L 0 547 L 413 547 L 413 382"],u:[698,"M 278 -10 Q 213 -10 160 16 Q 108 43 78 100 Q 48 156 48 245 L 48 547 L 274 547 L 274 284 Q 274 226 293 203 Q 312 180 345 180 Q 365 180 382 190 Q 400 201 411 226 Q 422 250 422 290 L 422 547 L 648 547 L 648 0 L 433 0 L 433 158 L 476 115 Q 447 51 394 20 Q 340 -10 278 -10"],v:[644,"M 205 0 L -15 547 L 217 547 L 384 103 L 267 103 L 445 547 L 659 547 L 439 0"],w:[977,"M 184 0 L -6 547 L 208 547 L 352 103 L 249 103 L 400 547 L 592 547 L 736 103 L 636 103 L 785 547 L 983 547 L 793 0 L 573 0 L 458 352 L 524 352 L 404 0"],x:[645,"M -9 0 L 249 338 L 243 208 L -3 547 L 252 547 L 373 366 L 279 359 L 412 547 L 649 547 L 402 219 L 402 344 L 654 0 L 395 0 L 270 193 L 365 180 L 236 0"],y:[644,"M 170 -204 Q 125 -204 78 -190 Q 32 -177 4 -155 L 79 0 Q 96 -13 118 -21 Q 139 -29 159 -29 Q 189 -29 205 -16 Q 221 -4 231 21 L 254 79 L 270 101 L 445 547 L 659 547 L 434 -11 Q 404 -86 364 -128 Q 325 -170 276 -187 Q 228 -204 170 -204 M 223 -25 L -15 547 L 217 547 L 381 121"],z:[570,"M 30 0 L 30 130 L 321 454 L 358 382 L 38 382 L 38 547 L 541 547 L 541 417 L 250 93 L 213 165 L 552 165 L 552 0"],"{":[438,"M 354 -194 Q 238 -194 180 -138 Q 121 -82 121 19 L 121 145 Q 121 168 109 178 Q 97 189 78 189 L 45 189 L 45 359 L 78 359 Q 97 359 109 370 Q 121 381 121 403 L 121 529 Q 121 630 180 686 Q 238 742 354 742 L 428 742 L 428 572 L 418 572 Q 383 572 365 554 Q 347 536 347 503 L 347 408 Q 347 353 331 322 Q 315 292 280 279 Q 246 266 192 262 L 192 286 Q 246 282 280 269 Q 315 256 331 226 Q 347 195 347 140 L 347 45 Q 347 12 365 -6 Q 383 -24 418 -24 L 428 -24 L 428 -194"],"|":[320,"M 57 -194 L 57 742 L 263 742 L 263 -194"],"}":[438,"M 10 -194 L 10 -24 L 20 -24 Q 55 -24 73 -6 Q 91 12 91 45 L 91 140 Q 91 195 108 226 Q 124 256 158 269 Q 192 282 246 286 L 246 262 Q 192 266 158 279 Q 124 292 108 322 Q 91 353 91 408 L 91 503 Q 91 536 73 554 Q 55 572 20 572 L 10 572 L 10 742 L 84 742 Q 200 742 258 686 Q 317 630 317 529 L 317 403 Q 317 381 329 370 Q 341 359 360 359 L 393 359 L 393 189 L 360 189 Q 341 189 329 178 Q 317 168 317 145 L 317 19 Q 317 -82 258 -138 Q 200 -194 84 -194"],"~":[620,"M 409 235 Q 375 235 349 246 Q 323 258 302 272 Q 281 287 264 298 Q 246 310 229 310 Q 207 310 194 294 Q 180 277 178 247 L 40 247 Q 42 351 90 410 Q 137 468 211 468 Q 245 468 272 456 Q 298 445 318 430 Q 339 416 356 404 Q 374 393 391 393 Q 413 393 427 410 Q 441 426 442 456 L 580 456 Q 579 352 531 294 Q 483 235 409 235"],"\u2019":[304,"M 35 344 L 119 625 L 152 499 Q 94 499 57 532 Q 20 566 20 624 Q 20 683 58 718 Q 95 752 152 752 Q 209 752 246 718 Q 284 683 284 624 Q 284 608 282 592 Q 279 576 271 554 Q 263 531 245 493 L 175 344"],"\u2018":[304,"M 152 334 Q 95 334 58 369 Q 20 404 20 462 Q 20 478 22 494 Q 25 510 34 533 Q 42 556 59 593 L 129 742 L 269 742 L 185 461 L 152 587 Q 211 587 248 554 Q 284 521 284 462 Q 284 404 246 369 Q 209 334 152 334"],"\u201C":[594,"M 152 334 Q 95 334 58 369 Q 20 404 20 462 Q 20 478 22 494 Q 25 510 34 533 Q 42 556 59 593 L 129 742 L 269 742 L 185 461 L 152 587 Q 211 587 248 554 Q 284 521 284 462 Q 284 404 246 369 Q 209 334 152 334 M 442 334 Q 385 334 348 369 Q 310 404 310 462 Q 310 478 312 494 Q 315 510 324 533 Q 332 556 349 593 L 419 742 L 559 742 L 475 461 L 442 587 Q 501 587 538 554 Q 574 521 574 462 Q 574 404 536 369 Q 499 334 442 334"],"\u201D":[594,"M 35 344 L 119 625 L 152 499 Q 94 499 57 532 Q 20 566 20 624 Q 20 683 58 718 Q 95 752 152 752 Q 209 752 246 718 Q 284 683 284 624 Q 284 608 282 592 Q 279 576 271 554 Q 263 531 245 493 L 175 344 M 325 344 L 409 625 L 442 499 Q 384 499 347 532 Q 310 566 310 624 Q 310 683 348 718 Q 385 752 442 752 Q 499 752 536 718 Q 574 683 574 624 Q 574 608 572 592 Q 569 576 561 554 Q 553 531 535 493 L 465 344"],"\u2013":[500,"M 0 224 L 0 354 L 500 354 L 500 224"],"\u2014":[1e3,"M 0 224 L 0 354 L 1000 354 L 1000 224"],"\u2026":[922,"M 152 -10 Q 96 -10 58 26 Q 20 63 20 120 Q 20 178 58 213 Q 96 248 152 248 Q 208 248 246 213 Q 284 178 284 120 Q 284 63 246 26 Q 208 -10 152 -10 M 461 -10 Q 405 -10 367 26 Q 329 63 329 120 Q 329 178 367 213 Q 405 248 461 248 Q 517 248 555 213 Q 593 178 593 120 Q 593 63 555 26 Q 517 -10 461 -10 M 770 -10 Q 714 -10 676 26 Q 638 63 638 120 Q 638 178 676 213 Q 714 248 770 248 Q 826 248 864 213 Q 902 178 902 120 Q 902 63 864 26 Q 826 -10 770 -10"],\u00E9:[653,"M 352 -10 Q 252 -10 178 27 Q 103 64 62 128 Q 21 193 21 274 Q 21 357 62 421 Q 102 485 172 521 Q 243 557 331 557 Q 412 557 480 525 Q 549 493 590 430 Q 632 367 632 274 Q 632 262 631 248 Q 630 233 629 221 L 208 221 L 208 330 L 509 330 L 424 301 Q 424 333 412 356 Q 401 378 381 390 Q 361 403 333 403 Q 305 403 284 390 Q 264 378 253 356 Q 242 333 242 301 L 242 267 Q 242 232 256 207 Q 270 182 296 170 Q 322 157 359 157 Q 397 157 422 167 Q 446 177 473 197 L 591 78 Q 551 35 492 12 Q 434 -10 352 -10 M 222 607 L 354 767 L 569 767 L 372 607"],\u00E8:[653,"M 352 -10 Q 252 -10 178 27 Q 103 64 62 128 Q 21 193 21 274 Q 21 357 62 421 Q 102 485 172 521 Q 243 557 331 557 Q 412 557 480 525 Q 549 493 590 430 Q 632 367 632 274 Q 632 262 631 248 Q 630 233 629 221 L 208 221 L 208 330 L 509 330 L 424 301 Q 424 333 412 356 Q 401 378 381 390 Q 361 403 333 403 Q 305 403 284 390 Q 264 378 253 356 Q 242 333 242 301 L 242 267 Q 242 232 256 207 Q 270 182 296 170 Q 322 157 359 157 Q 397 157 422 167 Q 446 177 473 197 L 591 78 Q 551 35 492 12 Q 434 -10 352 -10 M 282 607 L 85 767 L 300 767 L 432 607"],\u00EA:[653,"M 352 -10 Q 252 -10 178 27 Q 103 64 62 128 Q 21 193 21 274 Q 21 357 62 421 Q 102 485 172 521 Q 243 557 331 557 Q 412 557 480 525 Q 549 493 590 430 Q 632 367 632 274 Q 632 262 631 248 Q 630 233 629 221 L 208 221 L 208 330 L 509 330 L 424 301 Q 424 333 412 356 Q 401 378 381 390 Q 361 403 333 403 Q 305 403 284 390 Q 264 378 253 356 Q 242 333 242 301 L 242 267 Q 242 232 256 207 Q 270 182 296 170 Q 322 157 359 157 Q 397 157 422 167 Q 446 177 473 197 L 591 78 Q 551 35 492 12 Q 434 -10 352 -10 M 103 607 L 231 767 L 423 767 L 551 607 L 411 607 L 269 737 L 385 737 L 243 607"],\u00EB:[653,"M 352 -10 Q 252 -10 178 27 Q 103 64 62 128 Q 21 193 21 274 Q 21 357 62 421 Q 102 485 172 521 Q 243 557 331 557 Q 412 557 480 525 Q 549 493 590 430 Q 632 367 632 274 Q 632 262 631 248 Q 630 233 629 221 L 208 221 L 208 330 L 509 330 L 424 301 Q 424 333 412 356 Q 401 378 381 390 Q 361 403 333 403 Q 305 403 284 390 Q 264 378 253 356 Q 242 333 242 301 L 242 267 Q 242 232 256 207 Q 270 182 296 170 Q 322 157 359 157 Q 397 157 422 167 Q 446 177 473 197 L 591 78 Q 551 35 492 12 Q 434 -10 352 -10 M 438 599 Q 400 599 374 623 Q 348 647 348 687 Q 348 727 374 752 Q 400 776 438 776 Q 476 776 502 752 Q 528 727 528 687 Q 528 647 502 623 Q 476 599 438 599 M 216 599 Q 178 599 152 623 Q 126 647 126 687 Q 126 727 152 752 Q 178 776 216 776 Q 254 776 280 752 Q 306 727 306 687 Q 306 647 280 623 Q 254 599 216 599"],\u00E0:[639,"M 381 0 L 381 97 L 365 123 L 365 307 Q 365 347 340 368 Q 316 389 261 389 Q 224 389 186 378 Q 148 366 121 346 L 49 495 Q 97 525 164 541 Q 231 557 295 557 Q 436 557 514 494 Q 591 431 591 294 L 591 0 M 226 -10 Q 159 -10 114 13 Q 69 36 46 74 Q 23 113 23 160 Q 23 213 50 250 Q 77 287 132 306 Q 188 325 273 325 L 387 325 L 387 216 L 309 216 Q 273 216 256 204 Q 240 193 240 170 Q 240 151 254 138 Q 269 126 294 126 Q 317 126 336 138 Q 356 151 365 178 L 394 111 Q 381 50 339 20 Q 297 -10 226 -10 M 276 607 L 79 767 L 294 767 L 426 607"],\u00E1:[639,"M 381 0 L 381 97 L 365 123 L 365 307 Q 365 347 340 368 Q 316 389 261 389 Q 224 389 186 378 Q 148 366 121 346 L 49 495 Q 97 525 164 541 Q 231 557 295 557 Q 436 557 514 494 Q 591 431 591 294 L 591 0 M 226 -10 Q 159 -10 114 13 Q 69 36 46 74 Q 23 113 23 160 Q 23 213 50 250 Q 77 287 132 306 Q 188 325 273 325 L 387 325 L 387 216 L 309 216 Q 273 216 256 204 Q 240 193 240 170 Q 240 151 254 138 Q 269 126 294 126 Q 317 126 336 138 Q 356 151 365 178 L 394 111 Q 381 50 339 20 Q 297 -10 226 -10 M 216 607 L 348 767 L 563 767 L 366 607"],\u00E2:[639,"M 381 0 L 381 97 L 365 123 L 365 307 Q 365 347 340 368 Q 316 389 261 389 Q 224 389 186 378 Q 148 366 121 346 L 49 495 Q 97 525 164 541 Q 231 557 295 557 Q 436 557 514 494 Q 591 431 591 294 L 591 0 M 226 -10 Q 159 -10 114 13 Q 69 36 46 74 Q 23 113 23 160 Q 23 213 50 250 Q 77 287 132 306 Q 188 325 273 325 L 387 325 L 387 216 L 309 216 Q 273 216 256 204 Q 240 193 240 170 Q 240 151 254 138 Q 269 126 294 126 Q 317 126 336 138 Q 356 151 365 178 L 394 111 Q 381 50 339 20 Q 297 -10 226 -10 M 97 607 L 225 767 L 417 767 L 545 607 L 405 607 L 263 737 L 379 737 L 237 607"],\u00E4:[639,"M 381 0 L 381 97 L 365 123 L 365 307 Q 365 347 340 368 Q 316 389 261 389 Q 224 389 186 378 Q 148 366 121 346 L 49 495 Q 97 525 164 541 Q 231 557 295 557 Q 436 557 514 494 Q 591 431 591 294 L 591 0 M 226 -10 Q 159 -10 114 13 Q 69 36 46 74 Q 23 113 23 160 Q 23 213 50 250 Q 77 287 132 306 Q 188 325 273 325 L 387 325 L 387 216 L 309 216 Q 273 216 256 204 Q 240 193 240 170 Q 240 151 254 138 Q 269 126 294 126 Q 317 126 336 138 Q 356 151 365 178 L 394 111 Q 381 50 339 20 Q 297 -10 226 -10 M 432 599 Q 394 599 368 623 Q 342 647 342 687 Q 342 727 368 752 Q 394 776 432 776 Q 470 776 496 752 Q 522 727 522 687 Q 522 647 496 623 Q 470 599 432 599 M 210 599 Q 172 599 146 623 Q 120 647 120 687 Q 120 727 146 752 Q 172 776 210 776 Q 248 776 274 752 Q 300 727 300 687 Q 300 647 274 623 Q 248 599 210 599"],\u00E7:[615,"M 344 -10 Q 250 -10 177 26 Q 104 62 62 126 Q 21 191 21 274 Q 21 357 62 421 Q 104 485 177 521 Q 250 557 344 557 Q 444 557 515 514 Q 586 471 613 395 L 438 309 Q 421 347 396 364 Q 372 381 343 381 Q 318 381 296 369 Q 275 357 262 334 Q 250 310 250 274 Q 250 238 262 214 Q 275 190 296 178 Q 318 166 343 166 Q 372 166 396 183 Q 421 200 438 238 L 613 152 Q 586 76 515 33 Q 444 -10 344 -10 M 291 -240 Q 266 -240 238 -234 Q 210 -228 193 -219 L 221 -136 Q 232 -140 248 -144 Q 263 -148 281 -148 Q 307 -148 318 -141 Q 329 -134 329 -124 Q 329 -115 320 -110 Q 310 -104 288 -104 L 247 -104 L 274 10 L 390 10 L 376 -52 Q 423 -58 442 -82 Q 461 -106 461 -132 Q 461 -182 414 -211 Q 368 -240 291 -240"],\u00EE:[326,"M 50 0 L 50 547 L 276 547 L 276 0 M -36 607 L 69 767 L 257 767 L 362 607 L 222 607 L 107 737 L 219 737 L 104 607"],\u00EF:[326,"M 50 0 L 50 547 L 276 547 L 276 0 M 257 599 Q 222 599 198 623 Q 174 647 174 687 Q 174 727 198 752 Q 222 776 257 776 Q 292 776 316 752 Q 339 727 339 687 Q 339 647 316 623 Q 292 599 257 599 M 70 599 Q 35 599 11 623 Q -13 647 -13 687 Q -13 727 11 752 Q 35 776 70 776 Q 105 776 128 752 Q 152 727 152 687 Q 152 647 128 623 Q 105 599 70 599"],\u00ED:[326,"M 50 0 L 50 547 L 276 547 L 276 0 M 58 607 L 190 767 L 405 767 L 208 607"],\u00F3:[678,"M 339 -10 Q 246 -10 174 26 Q 103 63 62 127 Q 21 191 21 274 Q 21 357 62 421 Q 103 485 174 521 Q 246 557 339 557 Q 432 557 504 521 Q 576 485 616 421 Q 657 357 657 274 Q 657 191 616 127 Q 576 63 504 26 Q 432 -10 339 -10 M 339 166 Q 364 166 384 178 Q 404 190 416 214 Q 428 239 428 274 Q 428 310 416 334 Q 404 357 384 369 Q 364 381 339 381 Q 314 381 294 369 Q 274 357 262 334 Q 250 310 250 274 Q 250 239 262 214 Q 274 190 294 178 Q 314 166 339 166 M 231 607 L 363 767 L 578 767 L 381 607"],\u00F4:[678,"M 339 -10 Q 246 -10 174 26 Q 103 63 62 127 Q 21 191 21 274 Q 21 357 62 421 Q 103 485 174 521 Q 246 557 339 557 Q 432 557 504 521 Q 576 485 616 421 Q 657 357 657 274 Q 657 191 616 127 Q 576 63 504 26 Q 432 -10 339 -10 M 339 166 Q 364 166 384 178 Q 404 190 416 214 Q 428 239 428 274 Q 428 310 416 334 Q 404 357 384 369 Q 364 381 339 381 Q 314 381 294 369 Q 274 357 262 334 Q 250 310 250 274 Q 250 239 262 214 Q 274 190 294 178 Q 314 166 339 166 M 112 607 L 240 767 L 432 767 L 560 607 L 420 607 L 278 737 L 394 737 L 252 607"],\u00F6:[678,"M 339 -10 Q 246 -10 174 26 Q 103 63 62 127 Q 21 191 21 274 Q 21 357 62 421 Q 103 485 174 521 Q 246 557 339 557 Q 432 557 504 521 Q 576 485 616 421 Q 657 357 657 274 Q 657 191 616 127 Q 576 63 504 26 Q 432 -10 339 -10 M 339 166 Q 364 166 384 178 Q 404 190 416 214 Q 428 239 428 274 Q 428 310 416 334 Q 404 357 384 369 Q 364 381 339 381 Q 314 381 294 369 Q 274 357 262 334 Q 250 310 250 274 Q 250 239 262 214 Q 274 190 294 178 Q 314 166 339 166 M 447 599 Q 409 599 383 623 Q 357 647 357 687 Q 357 727 383 752 Q 409 776 447 776 Q 485 776 511 752 Q 537 727 537 687 Q 537 647 511 623 Q 485 599 447 599 M 225 599 Q 187 599 161 623 Q 135 647 135 687 Q 135 727 161 752 Q 187 776 225 776 Q 263 776 289 752 Q 315 727 315 687 Q 315 647 289 623 Q 263 599 225 599"],\u00FA:[698,"M 278 -10 Q 213 -10 160 16 Q 108 43 78 100 Q 48 156 48 245 L 48 547 L 274 547 L 274 284 Q 274 226 293 203 Q 312 180 345 180 Q 365 180 382 190 Q 400 201 411 226 Q 422 250 422 290 L 422 547 L 648 547 L 648 0 L 433 0 L 433 158 L 476 115 Q 447 51 394 20 Q 340 -10 278 -10 M 243 607 L 375 767 L 590 767 L 393 607"],\u00F9:[698,"M 278 -10 Q 213 -10 160 16 Q 108 43 78 100 Q 48 156 48 245 L 48 547 L 274 547 L 274 284 Q 274 226 293 203 Q 312 180 345 180 Q 365 180 382 190 Q 400 201 411 226 Q 422 250 422 290 L 422 547 L 648 547 L 648 0 L 433 0 L 433 158 L 476 115 Q 447 51 394 20 Q 340 -10 278 -10 M 303 607 L 106 767 L 321 767 L 453 607"],\u00FB:[698,"M 278 -10 Q 213 -10 160 16 Q 108 43 78 100 Q 48 156 48 245 L 48 547 L 274 547 L 274 284 Q 274 226 293 203 Q 312 180 345 180 Q 365 180 382 190 Q 400 201 411 226 Q 422 250 422 290 L 422 547 L 648 547 L 648 0 L 433 0 L 433 158 L 476 115 Q 447 51 394 20 Q 340 -10 278 -10 M 124 607 L 252 767 L 444 767 L 572 607 L 432 607 L 290 737 L 406 737 L 264 607"],\u00FC:[698,"M 278 -10 Q 213 -10 160 16 Q 108 43 78 100 Q 48 156 48 245 L 48 547 L 274 547 L 274 284 Q 274 226 293 203 Q 312 180 345 180 Q 365 180 382 190 Q 400 201 411 226 Q 422 250 422 290 L 422 547 L 648 547 L 648 0 L 433 0 L 433 158 L 476 115 Q 447 51 394 20 Q 340 -10 278 -10 M 459 599 Q 421 599 395 623 Q 369 647 369 687 Q 369 727 395 752 Q 421 776 459 776 Q 497 776 523 752 Q 549 727 549 687 Q 549 647 523 623 Q 497 599 459 599 M 237 599 Q 199 599 173 623 Q 147 647 147 687 Q 147 727 173 752 Q 199 776 237 776 Q 275 776 301 752 Q 327 727 327 687 Q 327 647 301 623 Q 275 599 237 599"],\u00F1:[702,"M 50 0 L 50 547 L 265 547 L 265 387 L 222 433 Q 254 495 308 526 Q 363 557 430 557 Q 493 557 544 532 Q 595 506 624 452 Q 654 398 654 312 L 654 0 L 428 0 L 428 273 Q 428 324 410 346 Q 392 367 361 367 Q 338 367 318 356 Q 299 346 288 322 Q 276 298 276 257 L 276 0 M 436 597 Q 408 597 386 606 Q 365 615 348 626 Q 330 638 316 647 Q 302 656 288 656 Q 269 656 257 643 Q 245 630 243 607 L 136 607 Q 138 686 174 733 Q 210 780 274 780 Q 302 780 324 771 Q 345 762 362 750 Q 380 739 394 730 Q 409 721 422 721 Q 442 721 454 734 Q 466 746 467 767 L 574 767 Q 573 691 536 644 Q 500 597 436 597"]}},play:{s:223,g:{"!":[306,"M 153 782 Q 194 782 226 748 Q 259 714 259 656 Q 259 610 246 559 Q 232 508 214 450 Q 196 393 181 330 Q 166 266 162 196 L 162 196 L 144 196 Q 140 266 125 330 Q 110 393 92 450 Q 74 508 60 559 Q 47 610 47 656 Q 47 714 77 748 Q 107 782 153 782 M 153 158 Q 200 158 226 136 Q 252 115 252 72 Q 252 29 226 8 Q 200 -14 153 -14 Q 105 -14 80 8 Q 54 29 54 72 Q 54 115 80 136 Q 105 158 153 158"],'"':[417,"M 111 730 Q 146 730 169 708 Q 192 687 192 650 Q 192 622 181 598 Q 170 574 153 544 Q 136 515 118 468 L 104 468 Q 87 513 70 542 Q 52 572 41 596 Q 30 621 30 649 Q 30 686 54 708 Q 77 730 111 730 M 306 730 Q 341 730 364 708 Q 387 687 387 650 Q 387 622 376 598 Q 365 574 348 544 Q 331 515 313 468 L 299 468 Q 282 513 264 542 Q 247 572 236 596 Q 225 621 225 649 Q 225 686 248 708 Q 272 730 306 730"],"#":[609,"M 457 602 L 360 101 L 340 101 L 437 602 M 539 267 L 535 247 L 34 247 L 38 267 M 270 602 L 173 101 L 153 101 L 250 602 M 575 454 L 572 434 L 71 434 L 74 454"],$:[608,"M 300 722 Q 365 722 401 709 Q 437 696 462 682 Q 474 675 482 672 Q 489 668 496 668 Q 506 668 510 679 Q 515 690 518 712 L 541 712 Q 540 691 538 663 Q 537 635 536 589 Q 536 543 536 468 L 513 468 Q 503 540 482 592 Q 462 643 424 670 Q 386 698 321 698 Q 257 698 230 675 Q 203 652 203 619 Q 203 604 206 588 Q 210 572 228 550 Q 247 529 290 495 Q 334 461 413 410 Q 459 381 496 350 Q 532 318 554 278 Q 575 239 575 184 Q 575 117 538 73 Q 500 29 438 8 Q 376 -14 303 -14 Q 235 -14 198 0 Q 160 14 140 22 Q 126 28 114 32 Q 103 37 92 37 Q 82 37 78 26 Q 73 15 70 -7 L 47 -7 Q 49 19 50 54 Q 50 88 50 143 Q 51 198 51 283 L 74 283 Q 81 200 97 146 Q 113 93 140 64 Q 166 34 206 22 Q 247 10 302 10 Q 357 10 387 22 Q 417 33 428 52 Q 440 71 440 93 Q 440 108 436 122 Q 431 137 412 157 Q 393 177 350 210 Q 307 244 230 298 Q 183 330 142 363 Q 101 396 76 437 Q 52 478 52 533 Q 52 599 87 640 Q 122 682 179 702 Q 236 722 300 722 M 272 840 L 272 -132 L 252 -132 L 252 840 M 378 840 L 378 -132 L 358 -132 L 358 840"],"%":[719,"M 204 761 Q 280 761 328 718 Q 375 675 375 598 Q 375 548 352 510 Q 330 472 292 451 Q 253 430 204 430 Q 128 430 80 473 Q 32 516 32 593 Q 32 643 54 681 Q 77 719 116 740 Q 155 761 204 761 M 514 299 Q 486 299 472 261 Q 457 223 457 150 Q 457 77 474 40 Q 490 4 518 4 Q 547 4 560 42 Q 574 80 574 152 Q 574 226 558 262 Q 543 299 514 299 M 516 317 Q 592 317 640 274 Q 687 231 687 154 Q 687 104 664 66 Q 642 28 604 7 Q 565 -14 516 -14 Q 440 -14 392 29 Q 344 72 344 149 Q 344 199 366 237 Q 389 275 428 296 Q 467 317 516 317 M 202 743 Q 174 743 160 705 Q 145 667 145 594 Q 145 521 162 484 Q 178 448 206 448 Q 235 448 248 486 Q 262 524 262 596 Q 262 670 246 706 Q 231 743 202 743 M 646 824 L 665 811 L 80 -55 L 61 -42"],"&":[938,"M 346 715 Q 385 715 408 712 Q 431 708 450 701 Q 467 696 484 685 Q 502 674 514 656 Q 526 638 526 612 Q 526 578 500 557 Q 473 536 435 536 Q 399 536 374 553 Q 349 570 349 606 Q 349 634 368 658 Q 388 681 420 689 Q 410 693 394 695 Q 377 697 361 697 Q 308 697 269 663 Q 230 629 230 558 Q 230 539 236 514 Q 242 490 261 464 Q 278 469 290 471 Q 302 473 313 473 Q 331 473 340 465 Q 348 457 348 444 Q 348 434 340 428 Q 331 422 320 422 Q 304 422 288 432 Q 272 442 262 450 Q 222 422 197 385 Q 172 348 172 290 Q 172 226 208 186 Q 243 147 312 128 Q 381 110 479 110 Q 527 110 577 120 Q 627 130 669 151 Q 711 172 737 204 Q 763 235 763 278 Q 763 292 760 313 Q 758 334 746 356 Q 734 378 705 394 L 708 402 Q 749 389 776 343 Q 802 297 802 235 Q 802 159 754 103 Q 706 47 622 16 Q 538 -14 430 -14 Q 335 -14 262 3 Q 188 20 137 52 Q 86 85 60 131 Q 33 177 33 235 Q 33 292 58 332 Q 82 372 118 398 Q 154 424 190 438 Q 226 453 248 458 Q 218 469 190 484 Q 162 500 144 524 Q 127 548 127 582 Q 127 620 148 646 Q 168 671 202 686 Q 235 701 273 708 Q 311 715 346 715 M 758 722 Q 834 722 880 684 Q 926 646 926 577 Q 926 514 893 474 Q 860 433 798 410 Q 737 386 651 373 Q 642 372 632 370 Q 623 369 614 368 Q 605 366 596 364 Q 588 363 579 361 Q 475 342 422 320 Q 368 299 368 258 Q 368 234 386 216 Q 403 197 430 187 Q 458 177 487 177 Q 492 177 496 178 Q 501 178 505 178 Q 510 179 514 179 Q 483 190 472 211 Q 461 232 461 254 Q 461 291 489 310 Q 517 329 558 329 Q 602 329 626 308 Q 651 287 651 252 Q 651 219 632 198 Q 612 177 577 168 Q 542 158 494 158 Q 447 158 410 174 Q 372 189 350 219 Q 329 249 329 294 Q 329 358 364 400 Q 398 441 461 466 Q 524 491 609 503 Q 624 505 638 507 Q 652 510 666 512 Q 681 515 696 517 Q 782 531 836 552 Q 889 573 889 618 Q 889 644 872 663 Q 856 682 830 692 Q 805 702 778 702 Q 771 702 764 702 Q 757 701 751 700 Q 782 689 798 668 Q 813 647 813 625 Q 813 588 786 570 Q 759 551 718 551 Q 674 551 648 572 Q 623 593 623 628 Q 623 655 637 676 Q 651 698 681 710 Q 711 722 758 722"],"'":[222,"M 111 730 Q 146 730 169 708 Q 192 687 192 650 Q 192 622 181 598 Q 170 574 153 544 Q 136 515 118 468 L 104 468 Q 87 513 70 542 Q 52 572 41 596 Q 30 621 30 649 Q 30 686 54 708 Q 77 730 111 730"],"(":[334,"M 299 806 L 314 794 Q 259 686 231 570 Q 203 455 203 312 Q 203 170 231 56 Q 259 -58 314 -170 L 299 -182 Q 168 -97 98 22 Q 29 142 29 312 Q 29 482 98 602 Q 168 721 299 806"],")":[334,"M 35 806 Q 166 721 236 602 Q 305 482 305 312 Q 305 142 236 22 Q 166 -97 35 -182 L 20 -170 Q 76 -58 104 56 Q 131 170 131 312 Q 131 455 103 570 Q 75 686 20 794"],"*":[473,"M 344 646 Q 370 661 390 652 Q 409 642 419 624 Q 430 605 428 584 Q 427 563 401 548 Q 376 534 336 530 Q 297 527 238 517 L 236 520 Q 272 564 296 598 Q 320 632 344 646 M 238 520 Q 294 511 336 507 Q 377 503 401 489 Q 427 474 429 452 Q 431 431 420 413 Q 410 394 390 385 Q 371 376 345 391 Q 320 405 298 438 Q 275 471 237 517 M 239 518 Q 259 465 276 428 Q 294 390 294 361 Q 294 331 276 319 Q 258 307 238 307 Q 216 307 198 319 Q 181 331 181 361 Q 181 390 198 426 Q 214 462 236 517 M 236 518 L 238 516 Q 202 472 178 438 Q 154 404 130 390 Q 104 375 84 384 Q 65 394 55 412 Q 44 431 46 452 Q 47 473 73 488 Q 98 502 138 505 Q 177 509 236 518 M 129 645 Q 154 631 177 598 Q 200 566 237 519 L 236 516 Q 180 525 138 529 Q 97 533 73 547 Q 47 562 46 584 Q 44 605 54 623 Q 65 642 84 651 Q 103 660 129 645 M 237 729 Q 258 729 276 717 Q 293 705 293 675 Q 293 647 276 610 Q 259 574 238 518 L 235 518 Q 215 571 198 609 Q 180 647 180 675 Q 180 705 198 717 Q 216 729 237 729"],"+":[565,"M 301 606 L 301 370 L 533 370 L 533 340 L 301 340 L 301 105 L 265 105 L 265 340 L 32 340 L 32 370 L 265 370 L 265 606"],",":[278,"M 135 158 Q 161 158 182 148 Q 202 139 214 121 Q 225 107 232 82 Q 239 57 239 26 Q 239 -24 213 -68 Q 187 -113 133 -138 L 124 -120 Q 150 -108 171 -86 Q 192 -63 199 -38 Q 208 -10 202 17 Q 176 -14 129 -14 Q 89 -14 65 8 Q 41 31 41 72 Q 41 111 67 134 Q 93 158 135 158"],"-":[469,"M 415 321 L 415 222 L 54 222 L 54 321"],".":[282,"M 141 158 Q 188 158 214 136 Q 240 115 240 72 Q 240 29 214 8 Q 188 -14 141 -14 Q 93 -14 68 8 Q 42 29 42 72 Q 42 115 68 136 Q 93 158 141 158"],"/":[366,"M 336 722 L 64 -14 L 31 -14 L 303 722"],"0":[675,"M 343 533 Q 429 533 494 500 Q 560 467 598 408 Q 635 348 635 268 Q 635 188 597 124 Q 559 60 491 23 Q 423 -14 332 -14 Q 248 -14 182 19 Q 116 52 78 112 Q 40 172 40 252 Q 40 331 78 394 Q 115 458 184 496 Q 252 533 343 533 M 334 515 Q 288 515 258 446 Q 227 377 227 255 Q 227 165 243 110 Q 259 54 285 29 Q 311 4 341 4 Q 388 4 418 74 Q 448 143 448 265 Q 448 355 432 410 Q 416 465 390 490 Q 365 515 334 515"],"1":[392,"M 302 530 L 302 93 Q 302 51 314 36 Q 327 21 358 21 L 358 0 Q 338 1 300 2 Q 261 4 220 4 Q 165 4 114 2 Q 64 1 36 0 L 36 21 Q 77 21 100 38 Q 122 54 122 103 L 122 349 Q 122 397 114 420 Q 107 443 88 450 Q 69 457 36 457 L 36 479 Q 131 481 193 492 Q 255 503 302 530"],"2":[553,"M 295 533 Q 378 533 426 500 Q 474 466 474 405 Q 474 367 454 337 Q 433 307 400 282 Q 367 256 329 234 Q 291 212 256 191 Q 220 170 194 147 L 420 147 Q 461 147 472 156 Q 483 165 487 188 L 510 188 Q 510 112 511 70 Q 512 27 514 -5 Q 505 -3 481 -2 Q 457 -1 426 0 Q 395 0 365 0 L 36 0 L 36 21 Q 63 48 104 83 Q 144 118 184 162 Q 223 205 250 256 Q 277 307 277 365 Q 277 416 255 440 Q 233 463 188 463 Q 144 463 112 446 Q 80 428 54 396 L 37 408 Q 61 443 94 472 Q 128 500 177 516 Q 226 533 295 533"],"3":[512,"M 259 533 Q 313 533 356 519 Q 399 505 424 480 Q 448 454 448 417 Q 448 380 421 346 Q 394 313 341 288 Q 288 263 209 252 Q 291 257 353 240 Q 415 223 450 187 Q 484 151 484 99 Q 484 53 457 14 Q 430 -25 384 -56 Q 338 -86 278 -108 Q 219 -129 154 -140 Q 89 -151 24 -151 L 24 -130 Q 68 -128 116 -113 Q 164 -98 206 -70 Q 247 -41 273 1 Q 299 43 299 98 Q 299 157 272 194 Q 244 232 195 236 Q 180 229 167 224 Q 154 219 140 219 Q 131 219 126 222 Q 120 225 120 235 Q 120 248 131 253 Q 142 258 156 258 Q 164 258 172 257 Q 181 256 191 255 Q 235 284 252 316 Q 268 349 268 382 Q 268 426 244 448 Q 220 469 178 469 Q 140 469 106 451 Q 72 433 49 398 L 31 408 Q 51 441 80 470 Q 108 498 152 516 Q 195 533 259 533"],"4":[550,"M 407 533 L 411 507 L 79 105 L 102 151 L 429 151 Q 470 151 481 160 Q 492 169 496 192 L 519 192 Q 519 124 520 86 Q 521 48 523 19 Q 516 21 494 22 Q 473 22 444 23 Q 415 24 386 24 Q 357 24 334 24 L 2 24 L 2 45 M 423 533 L 423 -141 L 283 -141 L 283 368 L 407 533"],"5":[489,"M 419 549 Q 419 477 420 437 Q 421 397 423 366 Q 415 368 392 369 Q 370 370 341 370 Q 312 371 284 371 L 98 371 L 79 215 Q 105 235 149 248 Q 193 261 253 261 Q 324 261 370 240 Q 416 218 438 182 Q 460 145 460 101 Q 460 43 422 -3 Q 383 -49 319 -82 Q 255 -114 177 -131 Q 99 -148 20 -148 L 20 -130 Q 68 -130 114 -114 Q 159 -99 196 -70 Q 232 -41 254 1 Q 275 43 275 97 Q 275 159 248 192 Q 221 225 168 225 Q 137 225 114 215 Q 92 205 72 188 L 56 199 L 96 522 Q 107 520 122 519 Q 136 518 150 518 L 349 518 Q 371 518 382 525 Q 394 532 396 549"],"6":[591,"M 481 723 L 485 703 Q 447 691 410 674 Q 373 656 340 626 Q 307 597 282 550 Q 257 503 243 432 Q 229 362 229 261 Q 229 166 241 110 Q 253 54 272 30 Q 290 6 308 6 Q 326 6 342 27 Q 359 48 369 94 Q 379 141 379 217 Q 379 289 370 332 Q 360 375 344 394 Q 329 413 309 413 Q 296 413 278 403 Q 260 393 245 372 Q 230 350 223 313 L 214 323 Q 220 366 240 392 Q 261 418 292 430 Q 323 442 359 442 Q 417 442 464 416 Q 510 389 538 341 Q 566 293 566 226 Q 566 149 529 95 Q 492 41 430 14 Q 369 -14 297 -14 Q 178 -14 110 60 Q 42 135 42 271 Q 42 361 70 431 Q 99 501 146 552 Q 193 604 251 639 Q 309 674 369 694 Q 429 715 481 723"],"7":[488,"M 21 523 Q 30 521 54 520 Q 78 519 109 518 Q 140 518 170 518 L 492 518 L 492 497 Q 473 456 444 406 Q 414 355 384 296 Q 354 236 334 168 Q 314 99 314 22 Q 314 22 316 5 Q 317 -12 318 -32 Q 319 -51 319 -60 Q 319 -92 298 -120 Q 276 -148 228 -148 Q 182 -148 160 -118 Q 137 -88 137 -39 Q 137 8 158 56 Q 180 104 215 152 Q 250 200 290 246 Q 329 291 366 332 Q 404 373 429 407 L 410 371 L 115 371 Q 74 371 63 362 Q 52 353 48 330 L 25 330 Q 25 406 24 448 Q 23 491 21 523"],"8":[588,"M 301 722 Q 367 722 416 704 Q 464 685 491 653 Q 518 621 518 580 Q 518 531 478 496 Q 439 462 365 430 L 357 444 Q 366 462 370 487 Q 375 512 376 536 Q 378 560 378 575 Q 378 637 356 670 Q 333 704 295 704 Q 266 704 252 685 Q 238 666 238 637 Q 238 597 261 559 Q 284 521 320 485 Q 356 449 396 412 Q 436 376 472 338 Q 508 300 531 260 Q 554 219 554 173 Q 554 119 520 77 Q 485 35 426 10 Q 366 -14 289 -14 Q 222 -14 164 6 Q 107 25 72 64 Q 37 103 37 159 Q 37 205 60 240 Q 83 274 122 300 Q 162 325 211 344 L 219 330 Q 199 299 192 258 Q 185 217 185 179 Q 185 131 195 91 Q 205 51 228 28 Q 252 4 294 4 Q 340 4 360 32 Q 379 59 379 96 Q 379 141 356 179 Q 334 217 299 252 Q 264 286 224 320 Q 185 354 150 390 Q 115 425 92 466 Q 70 506 70 555 Q 70 614 103 651 Q 136 688 189 705 Q 242 722 301 722"],"9":[582,"M 292 533 Q 411 533 479 458 Q 547 384 547 248 Q 547 169 520 106 Q 492 44 446 -2 Q 399 -48 342 -80 Q 286 -111 228 -130 Q 169 -148 118 -154 L 114 -134 Q 160 -121 204 -99 Q 247 -77 282 -36 Q 318 6 339 76 Q 360 147 360 258 Q 360 354 348 410 Q 336 465 318 489 Q 300 513 281 513 Q 263 513 247 492 Q 231 471 220 424 Q 210 378 210 302 Q 210 231 220 188 Q 229 144 245 125 Q 261 106 280 106 Q 294 106 312 116 Q 329 126 344 148 Q 360 170 366 206 L 375 196 Q 370 153 349 127 Q 328 101 297 89 Q 266 77 230 77 Q 173 77 126 104 Q 79 130 51 178 Q 23 227 23 293 Q 23 371 60 424 Q 98 478 159 505 Q 220 533 292 533"],":":[306,"M 153 533 Q 200 533 226 511 Q 252 490 252 447 Q 252 404 226 382 Q 200 361 153 361 Q 105 361 80 382 Q 54 404 54 447 Q 54 490 80 511 Q 105 533 153 533 M 153 158 Q 200 158 226 136 Q 252 115 252 72 Q 252 29 226 8 Q 200 -14 153 -14 Q 105 -14 80 8 Q 54 29 54 72 Q 54 115 80 136 Q 105 158 153 158"],";":[304,"M 147 158 Q 173 158 194 148 Q 214 139 226 121 Q 237 107 244 82 Q 251 57 251 26 Q 251 -24 225 -68 Q 199 -113 145 -138 L 136 -120 Q 162 -108 183 -86 Q 204 -63 211 -38 Q 220 -10 214 17 Q 188 -14 141 -14 Q 101 -14 77 8 Q 53 31 53 72 Q 53 111 79 134 Q 105 158 147 158 M 152 533 Q 199 533 225 511 Q 251 490 251 447 Q 251 404 225 382 Q 199 361 152 361 Q 104 361 78 382 Q 53 404 53 447 Q 53 490 78 511 Q 104 533 152 533"],"<":[598,"M 514 582 L 531 546 L 122 355 L 531 164 L 514 128 L 27 355"],"=":[627,"M 564 440 L 564 410 L 63 410 L 63 440 M 564 300 L 564 270 L 63 270 L 63 300"],">":[598,"M 84 582 L 571 355 L 84 128 L 67 164 L 476 355 L 67 546"],"?":[540,"M 251 782 Q 329 782 388 760 Q 446 739 478 698 Q 511 658 511 602 Q 511 546 476 502 Q 442 458 380 428 Q 318 397 236 380 L 236 234 L 216 234 L 216 389 Q 266 414 290 444 Q 315 474 324 509 Q 332 544 332 583 Q 332 678 301 720 Q 270 762 221 762 Q 192 762 172 756 Q 151 751 142 743 Q 174 731 190 710 Q 207 689 207 655 Q 207 620 181 596 Q 155 571 111 571 Q 74 571 52 596 Q 29 620 29 651 Q 29 688 48 710 Q 66 732 93 747 Q 119 761 159 772 Q 199 782 251 782 M 228 158 Q 275 158 301 136 Q 327 115 327 72 Q 327 29 301 8 Q 275 -14 228 -14 Q 180 -14 154 8 Q 129 29 129 72 Q 129 115 154 136 Q 180 158 228 158"],"@":[888,"M 535 668 Q 625 668 698 640 Q 771 612 814 552 Q 857 491 857 393 Q 857 309 829 241 Q 801 173 756 125 Q 711 77 658 52 Q 606 26 557 26 Q 519 26 500 39 Q 481 52 476 73 Q 471 94 475 118 Q 479 143 486 167 L 546 464 Q 583 464 623 467 Q 663 470 697 478 L 621 121 Q 617 101 616 85 Q 615 69 622 63 Q 628 57 645 66 Q 677 81 710 110 Q 744 138 772 179 Q 801 220 819 274 Q 837 328 837 394 Q 837 487 796 543 Q 754 599 686 624 Q 617 650 536 650 Q 461 650 391 624 Q 321 598 262 550 Q 202 503 157 440 Q 112 376 87 301 Q 62 226 62 145 Q 62 42 102 -22 Q 143 -85 213 -114 Q 283 -143 372 -143 Q 426 -143 478 -130 Q 529 -118 578 -89 L 585 -102 Q 548 -128 493 -144 Q 438 -161 371 -161 Q 275 -161 201 -129 Q 127 -97 84 -30 Q 42 37 42 143 Q 42 224 66 300 Q 91 377 136 444 Q 181 510 242 560 Q 304 611 378 640 Q 453 668 535 668 M 455 478 Q 491 478 510 460 Q 530 441 536 414 Q 542 388 537 365 L 525 356 Q 529 368 528 386 Q 526 405 518 420 Q 509 435 493 435 Q 474 435 453 412 Q 432 389 414 350 Q 395 310 384 261 Q 372 212 372 160 Q 372 116 381 101 Q 390 86 406 86 Q 435 86 456 120 Q 477 154 498 218 L 502 201 Q 484 132 458 94 Q 433 56 402 41 Q 372 26 339 26 Q 306 26 278 40 Q 249 53 232 83 Q 215 113 215 162 Q 215 213 234 268 Q 252 323 285 370 Q 318 418 362 448 Q 405 478 455 478"],A:[692,"M 398 708 L 640 84 Q 654 50 670 36 Q 686 21 699 20 L 699 0 Q 663 2 615 2 Q 567 3 517 3 Q 466 3 421 2 Q 376 2 349 0 L 349 20 Q 400 22 414 38 Q 427 53 407 104 L 247 547 L 267 582 L 129 223 Q 104 158 98 118 Q 93 79 103 58 Q 113 37 135 29 Q 157 21 187 20 L 187 0 Q 150 2 120 2 Q 91 3 56 3 Q 37 3 16 2 Q -6 2 -21 0 L -21 20 Q 2 24 24 50 Q 47 75 71 137 L 293 708 Q 317 706 346 706 Q 374 706 398 708 M 433 288 L 433 268 L 135 268 L 145 288"],B:[704,"M 28 708 Q 57 707 104 706 Q 152 705 200 705 Q 250 705 296 706 Q 342 707 361 707 Q 498 707 565 663 Q 632 619 632 550 Q 632 515 607 478 Q 582 440 531 412 Q 480 383 401 373 L 401 371 Q 504 366 566 339 Q 628 312 656 274 Q 684 235 684 194 Q 684 127 648 84 Q 612 41 544 20 Q 477 0 384 0 Q 360 0 314 2 Q 267 3 202 3 Q 152 3 104 2 Q 57 2 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688 M 356 688 Q 322 688 312 671 Q 302 654 302 602 L 302 106 Q 302 71 307 53 Q 312 35 326 29 Q 340 23 367 23 Q 423 23 448 68 Q 474 114 474 198 Q 474 275 438 317 Q 401 359 316 359 L 243 359 Q 243 359 243 368 Q 243 376 243 376 L 329 376 Q 368 376 389 398 Q 410 421 418 458 Q 426 496 426 539 Q 426 613 410 650 Q 394 688 356 688"],C:[717,"M 414 722 Q 480 722 522 702 Q 565 683 598 657 Q 618 642 628 654 Q 639 665 643 708 L 666 708 Q 664 668 663 610 Q 662 553 662 458 L 639 458 Q 635 506 626 544 Q 617 581 599 610 Q 581 639 547 661 Q 526 675 502 683 Q 479 691 454 691 Q 397 691 360 660 Q 323 628 302 578 Q 282 527 274 468 Q 266 408 266 352 Q 266 296 274 236 Q 282 177 302 126 Q 323 76 360 44 Q 397 13 454 13 Q 479 13 502 22 Q 526 30 547 43 Q 597 74 614 126 Q 632 178 639 260 L 662 260 Q 662 162 663 102 Q 664 41 666 0 L 643 0 Q 639 43 630 54 Q 620 65 598 51 Q 561 25 520 6 Q 478 -14 413 -14 Q 300 -14 215 29 Q 130 72 83 153 Q 36 234 36 348 Q 36 460 84 544 Q 133 628 218 675 Q 303 722 414 722"],D:[811,"M 361 708 Q 571 708 672 618 Q 774 529 774 362 Q 774 253 724 172 Q 674 90 580 45 Q 485 0 352 0 Q 336 0 310 1 Q 283 2 254 2 Q 225 3 202 3 Q 152 3 104 2 Q 57 2 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688 L 28 708 Q 57 707 104 706 Q 152 704 200 705 Q 237 706 284 707 Q 330 708 361 708 M 376 690 Q 330 690 316 673 Q 302 656 302 604 L 302 104 Q 302 52 316 35 Q 331 18 377 18 Q 445 18 486 58 Q 527 97 546 173 Q 564 249 564 358 Q 564 470 544 544 Q 525 617 484 654 Q 442 690 376 690"],E:[650,"M 587 708 Q 583 658 582 612 Q 580 565 580 540 Q 580 519 581 500 Q 582 481 583 468 L 560 468 Q 548 551 520 598 Q 492 646 454 666 Q 417 685 376 685 L 363 685 Q 337 685 324 680 Q 311 676 306 663 Q 302 650 302 622 L 302 86 Q 302 59 306 46 Q 311 32 324 28 Q 337 23 363 23 L 396 23 Q 429 23 466 44 Q 502 66 533 118 Q 564 170 580 260 L 603 260 Q 600 224 600 168 Q 600 143 601 96 Q 602 50 607 0 Q 556 2 492 2 Q 428 3 378 3 Q 351 3 310 3 Q 268 3 220 2 Q 171 2 122 2 Q 72 1 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688 L 28 708 Q 72 707 122 706 Q 171 706 220 706 Q 268 705 310 705 Q 351 705 378 705 Q 424 705 482 706 Q 541 706 587 708 M 442 366 Q 442 366 442 356 Q 442 346 442 346 L 272 346 Q 272 346 272 356 Q 272 366 272 366 M 471 498 Q 467 441 468 411 Q 468 381 468 356 Q 468 331 469 301 Q 470 271 474 214 L 451 214 Q 445 251 426 281 Q 408 311 379 328 Q 350 346 312 346 L 312 366 Q 340 366 363 378 Q 386 390 404 410 Q 421 430 432 453 Q 444 476 448 498"],F:[608,"M 587 708 Q 583 658 582 612 Q 580 565 580 540 Q 580 519 581 500 Q 582 481 583 468 L 560 468 Q 543 551 513 598 Q 483 646 448 666 Q 412 685 376 685 L 363 685 Q 337 685 324 680 Q 311 676 306 663 Q 302 650 302 622 L 302 116 Q 302 76 310 56 Q 319 35 343 29 Q 367 23 413 23 L 413 0 Q 379 1 324 2 Q 269 3 207 3 Q 161 3 115 2 Q 69 1 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688 L 28 708 Q 72 707 122 706 Q 171 706 220 706 Q 268 705 310 705 Q 351 705 378 705 Q 424 705 482 706 Q 541 706 587 708 M 442 366 Q 442 366 442 356 Q 442 346 442 346 L 272 346 Q 272 346 272 356 Q 272 366 272 366 M 471 498 Q 467 441 468 411 Q 468 381 468 356 Q 468 331 469 301 Q 470 271 474 214 L 451 214 Q 445 251 426 281 Q 408 311 379 328 Q 350 346 312 346 L 312 366 Q 340 366 363 378 Q 386 390 404 410 Q 421 430 432 453 Q 444 476 448 498"],G:[756,"M 424 722 Q 494 722 539 703 Q 584 684 618 657 Q 629 648 638 648 Q 657 648 663 708 L 686 708 Q 684 668 683 610 Q 682 553 682 458 L 659 458 Q 652 530 634 578 Q 617 627 567 661 Q 546 675 518 683 Q 490 691 464 691 Q 406 691 368 660 Q 330 628 308 578 Q 285 527 276 468 Q 266 408 266 352 Q 266 172 310 89 Q 354 6 427 6 Q 443 6 455 9 Q 467 12 476 18 Q 487 26 492 38 Q 497 50 497 68 L 497 168 Q 497 217 490 241 Q 482 265 460 274 Q 438 283 396 284 L 396 304 Q 419 303 452 302 Q 485 302 521 302 Q 557 301 587 301 Q 635 301 676 302 Q 716 303 741 304 L 741 284 Q 724 283 715 277 Q 706 271 703 253 Q 700 235 700 198 L 700 0 L 680 0 Q 679 17 672 37 Q 665 57 649 57 Q 641 57 626 53 Q 612 49 581 34 Q 542 15 498 0 Q 455 -14 412 -14 Q 287 -14 203 29 Q 119 72 78 153 Q 36 234 36 348 Q 36 460 86 544 Q 135 628 222 675 Q 310 722 424 722"],H:[829,"M 456 0 L 456 20 Q 487 22 502 28 Q 517 34 522 52 Q 527 70 527 106 L 527 602 Q 527 639 522 656 Q 517 674 501 680 Q 486 687 456 688 L 456 708 Q 487 707 536 706 Q 584 705 633 705 Q 684 705 729 706 Q 774 707 801 708 L 801 688 Q 771 687 756 680 Q 740 674 735 656 Q 730 639 730 602 L 730 106 Q 730 70 736 52 Q 741 34 756 28 Q 771 22 801 20 L 801 0 Q 774 2 729 2 Q 684 3 633 3 Q 584 3 536 2 Q 487 2 456 0 M 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688 L 28 708 Q 57 707 104 706 Q 152 705 206 705 Q 253 705 298 706 Q 344 707 373 708 L 373 688 Q 343 687 328 680 Q 312 674 307 656 Q 302 639 302 602 L 302 106 Q 302 70 308 52 Q 313 34 328 28 Q 343 22 373 20 L 373 0 Q 344 2 298 2 Q 253 3 206 3 Q 152 3 104 2 Q 57 2 28 0 M 217 346 L 217 366 L 612 366 L 612 346"],I:[401,"M 373 708 L 373 688 Q 343 687 328 680 Q 312 674 307 656 Q 302 639 302 602 L 302 106 Q 302 70 308 52 Q 313 34 328 28 Q 343 22 373 20 L 373 0 Q 344 2 298 2 Q 253 3 206 3 Q 152 3 104 2 Q 57 2 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688 L 28 708 Q 57 707 104 706 Q 152 705 206 705 Q 253 705 298 706 Q 344 707 373 708"],J:[390,"M -25 -188 L -25 -167 Q 11 -162 38 -144 Q 65 -125 80 -78 Q 94 -32 94 55 L 94 602 Q 94 639 89 656 Q 84 674 68 680 Q 53 687 23 688 L 23 708 Q 50 707 95 706 Q 140 705 190 705 Q 240 705 288 706 Q 337 707 368 708 L 368 688 Q 338 687 322 680 Q 307 674 302 656 Q 297 639 297 602 L 297 236 Q 297 195 298 148 Q 298 100 294 55 Q 291 10 280 -25 Q 258 -94 183 -141 Q 108 -188 -25 -188"],K:[754,"M 739 708 L 739 689 Q 705 680 664 656 Q 622 632 575 579 L 391 370 L 472 476 L 709 81 Q 722 60 735 46 Q 748 32 770 20 L 770 0 Q 728 2 680 2 Q 633 3 590 3 Q 567 3 533 2 Q 499 2 447 0 L 447 20 Q 494 22 501 31 Q 509 40 494 65 L 349 310 Q 339 328 331 337 Q 323 346 316 350 Q 308 354 296 355 L 296 376 Q 340 378 379 406 Q 418 433 473 495 L 507 533 Q 549 580 552 614 Q 554 649 530 668 Q 507 688 469 689 L 469 708 Q 497 707 522 706 Q 546 706 574 706 Q 601 705 638 705 Q 670 705 694 706 Q 719 707 739 708 M 373 708 L 373 688 Q 343 687 328 680 Q 312 674 307 656 Q 302 639 302 602 L 302 106 Q 302 70 308 52 Q 313 34 328 28 Q 343 22 373 20 L 373 0 Q 344 2 298 2 Q 253 3 206 3 Q 152 3 104 2 Q 57 2 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688 L 28 708 Q 57 707 104 706 Q 152 705 206 705 Q 253 705 298 706 Q 344 707 373 708"],L:[626,"M 383 708 L 383 688 Q 349 687 332 680 Q 314 674 308 656 Q 302 639 302 602 L 302 86 Q 302 59 306 46 Q 310 32 321 28 Q 332 23 353 23 L 386 23 Q 412 23 442 43 Q 472 63 500 98 Q 529 133 550 178 Q 571 222 580 270 L 603 270 Q 600 234 600 178 Q 600 152 601 102 Q 602 53 607 0 Q 556 2 492 2 Q 428 3 378 3 Q 351 3 310 3 Q 268 3 220 2 Q 171 2 122 2 Q 72 1 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688 L 28 708 Q 57 707 104 706 Q 152 705 206 705 Q 256 705 304 706 Q 352 707 383 708"],M:[965,"M 937 708 L 937 688 Q 907 687 892 680 Q 876 674 871 656 Q 866 639 866 602 L 866 106 Q 866 70 872 52 Q 877 34 892 28 Q 907 22 937 20 L 937 0 Q 906 2 858 2 Q 810 3 760 3 Q 706 3 658 2 Q 611 2 582 0 L 582 20 Q 616 22 634 28 Q 651 34 657 52 Q 663 70 663 106 L 663 641 L 673 643 L 422 1 L 406 1 L 124 643 L 124 196 Q 124 129 130 94 Q 135 58 156 42 Q 178 27 225 20 L 225 0 Q 205 2 173 2 Q 141 3 113 3 Q 91 3 68 2 Q 45 2 30 0 L 30 20 Q 61 27 76 42 Q 91 56 96 88 Q 101 120 101 176 L 101 602 Q 101 639 96 656 Q 91 674 76 680 Q 60 687 30 688 L 30 708 Q 45 707 68 706 Q 91 705 113 705 Q 171 705 224 706 Q 277 707 320 708 L 518 262 L 488 229 L 673 705 Q 693 705 716 705 Q 739 705 760 705 Q 810 705 858 706 Q 906 707 937 708"],N:[732,"M 708 708 L 708 688 Q 678 682 662 667 Q 647 652 642 620 Q 637 589 637 532 L 637 0 Q 622 2 604 2 Q 587 2 567 0 L 124 484 L 124 196 Q 124 129 130 94 Q 135 58 156 42 Q 178 27 225 20 L 225 0 Q 205 2 173 2 Q 141 3 113 3 Q 91 3 68 2 Q 45 2 30 0 L 30 20 Q 61 27 76 42 Q 91 56 96 88 Q 101 120 101 176 L 101 602 Q 101 639 96 656 Q 91 674 76 680 Q 60 687 30 688 L 30 708 Q 45 707 68 706 Q 91 705 113 705 Q 138 705 162 706 Q 186 707 205 708 L 614 276 L 614 512 Q 614 579 608 614 Q 603 650 582 666 Q 561 682 513 688 L 513 708 Q 533 707 565 706 Q 597 705 625 705 Q 648 705 670 706 Q 693 707 708 708"],O:[827,"M 414 722 Q 527 722 612 679 Q 697 636 744 556 Q 791 475 791 360 Q 791 248 743 164 Q 695 80 610 33 Q 524 -14 413 -14 Q 300 -14 215 29 Q 130 72 83 153 Q 36 234 36 348 Q 36 460 84 544 Q 133 628 218 675 Q 303 722 414 722 M 410 704 Q 360 704 323 659 Q 286 614 266 535 Q 246 456 246 352 Q 246 246 269 168 Q 292 89 331 46 Q 370 4 417 4 Q 467 4 504 49 Q 541 94 561 174 Q 581 253 581 356 Q 581 463 558 541 Q 535 619 496 662 Q 457 704 410 704"],P:[678,"M 28 708 Q 57 707 104 706 Q 152 705 200 705 Q 250 705 296 706 Q 342 707 361 707 Q 513 707 588 652 Q 662 597 662 510 Q 662 474 647 434 Q 632 395 596 362 Q 560 328 498 307 Q 435 286 339 286 L 233 286 L 233 306 L 329 306 Q 380 306 406 333 Q 433 360 442 404 Q 452 448 452 499 Q 452 594 430 641 Q 409 688 356 688 Q 322 688 312 671 Q 302 654 302 602 L 302 116 Q 302 75 310 55 Q 319 35 343 29 Q 367 23 413 23 L 413 0 Q 379 1 324 2 Q 269 3 207 3 Q 161 3 115 2 Q 69 1 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688"],Q:[827,"M 775 36 L 794 31 Q 789 -33 771 -81 Q 753 -129 721 -153 Q 699 -170 665 -179 Q 631 -188 596 -188 Q 540 -188 486 -172 Q 431 -155 376 -130 Q 322 -106 264 -82 Q 258 -80 251 -78 Q 244 -75 240 -75 Q 221 -86 198 -93 Q 176 -100 156 -100 Q 136 -100 122 -93 Q 109 -86 109 -70 Q 109 -39 164 -39 Q 199 -39 240 -57 Q 278 -47 306 -34 Q 333 -22 362 -11 Q 391 0 432 3 L 433 -13 Q 401 -16 378 -24 Q 354 -33 330 -43 Q 307 -53 275 -62 Q 361 -64 424 -66 Q 486 -67 536 -64 Q 585 -61 630 -52 Q 685 -40 718 -21 Q 750 -2 775 36 M 414 722 Q 527 722 612 679 Q 697 636 744 556 Q 791 475 791 360 Q 791 248 743 164 Q 695 80 610 33 Q 524 -14 413 -14 Q 300 -14 215 29 Q 130 72 83 153 Q 36 234 36 348 Q 36 460 84 544 Q 133 628 218 675 Q 303 722 414 722 M 410 704 Q 360 704 323 659 Q 286 614 266 535 Q 246 456 246 352 Q 246 246 269 168 Q 292 89 331 46 Q 370 4 417 4 Q 467 4 504 49 Q 541 94 561 174 Q 581 253 581 356 Q 581 463 558 541 Q 535 619 496 662 Q 457 704 410 704"],R:[721,"M 28 708 Q 57 707 104 706 Q 152 705 200 705 Q 250 705 296 706 Q 342 707 361 707 Q 463 707 530 688 Q 596 669 629 630 Q 662 592 662 533 Q 662 496 647 461 Q 632 426 596 398 Q 560 369 498 352 Q 435 336 339 336 L 243 336 L 243 356 L 329 356 Q 380 356 406 378 Q 433 401 442 438 Q 452 476 452 522 Q 452 601 430 644 Q 409 688 356 688 Q 322 688 312 671 Q 302 654 302 602 L 302 106 Q 302 70 308 52 Q 313 34 328 28 Q 343 22 373 20 L 373 0 Q 344 2 298 2 Q 253 3 206 3 Q 152 3 104 2 Q 57 2 28 0 L 28 20 Q 59 22 74 28 Q 89 34 94 52 Q 99 70 99 106 L 99 602 Q 99 639 94 656 Q 89 674 74 680 Q 58 687 28 688 M 237 353 Q 273 352 305 349 Q 337 346 364 344 Q 391 341 410 340 Q 517 335 570 303 Q 624 271 636 209 L 657 105 Q 665 68 675 54 Q 685 40 702 40 Q 712 40 719 43 Q 726 46 733 53 L 746 40 Q 715 9 678 -2 Q 642 -14 596 -14 Q 531 -14 491 10 Q 451 33 442 94 L 427 194 Q 421 235 412 267 Q 403 299 388 318 Q 373 336 347 336 L 239 336"],S:[613,"M 302 722 Q 367 722 403 709 Q 439 696 464 682 Q 476 675 484 672 Q 491 668 498 668 Q 508 668 512 679 Q 517 690 520 712 L 543 712 Q 542 691 540 663 Q 539 635 538 589 Q 538 543 538 468 L 515 468 Q 511 523 490 575 Q 468 627 430 661 Q 393 695 341 695 Q 297 695 268 671 Q 239 647 239 602 Q 239 565 257 538 Q 275 512 314 483 Q 352 454 415 410 Q 460 379 496 348 Q 533 317 555 278 Q 577 239 577 184 Q 577 117 540 73 Q 502 29 440 8 Q 378 -14 305 -14 Q 237 -14 196 -2 Q 156 10 128 23 Q 106 37 94 37 Q 84 37 80 26 Q 75 15 72 -7 L 49 -7 Q 51 19 52 54 Q 52 88 52 143 Q 53 198 53 283 L 76 283 Q 80 213 98 152 Q 117 91 156 54 Q 194 16 258 16 Q 295 16 322 28 Q 348 39 363 61 Q 378 83 378 114 Q 378 156 359 188 Q 340 219 308 246 Q 275 274 232 302 Q 185 334 144 366 Q 103 398 78 438 Q 54 478 54 533 Q 54 599 89 640 Q 124 682 181 702 Q 238 722 302 722"],T:[699,"M 676 708 Q 672 649 670 594 Q 669 539 669 510 Q 669 489 670 470 Q 671 451 672 438 L 649 438 Q 626 532 594 586 Q 561 640 524 662 Q 488 685 452 685 L 451 685 L 451 113 Q 451 72 460 52 Q 468 32 492 26 Q 516 20 562 20 L 562 0 Q 527 1 468 2 Q 408 3 343 3 Q 281 3 226 2 Q 171 1 137 0 L 137 20 Q 183 20 207 26 Q 231 32 240 52 Q 248 72 248 113 L 248 685 L 247 685 Q 211 685 174 662 Q 138 640 106 586 Q 74 533 50 438 L 27 438 Q 29 451 30 470 Q 30 489 30 510 Q 30 539 28 594 Q 27 649 23 708 Q 71 707 129 706 Q 187 705 245 705 Q 303 705 350 705 Q 397 705 455 705 Q 513 705 571 706 Q 629 707 676 708"],U:[693,"M 681 708 L 681 688 Q 651 682 636 667 Q 620 652 615 620 Q 610 589 610 532 L 610 291 Q 610 229 602 174 Q 593 119 569 79 Q 543 36 492 11 Q 440 -14 354 -14 Q 308 -14 257 -4 Q 206 6 166 34 Q 132 59 114 95 Q 96 131 90 179 Q 84 227 84 288 L 84 602 Q 84 639 79 656 Q 74 674 59 680 Q 44 687 13 688 L 13 708 Q 42 707 90 706 Q 137 705 189 705 Q 241 705 289 706 Q 337 707 368 708 L 368 688 Q 334 687 316 680 Q 299 674 293 656 Q 287 639 287 602 L 287 194 Q 287 145 295 112 Q 303 78 318 58 Q 334 38 358 30 Q 381 21 412 21 Q 479 21 517 54 Q 555 86 571 144 Q 587 203 587 280 L 587 512 Q 587 579 582 614 Q 576 650 555 666 Q 534 682 486 688 L 486 708 Q 506 707 538 706 Q 570 705 598 705 Q 621 705 644 706 Q 666 707 681 708"],V:[693,"M 705 708 L 705 688 Q 682 677 655 644 Q 628 612 605 548 L 410 0 Q 398 1 384 2 Q 371 2 357 2 Q 344 2 330 2 Q 317 1 305 0 L 43 624 Q 29 659 14 673 Q -2 687 -16 688 L -16 708 Q 20 707 68 706 Q 117 705 166 705 Q 217 705 262 706 Q 307 707 334 708 L 334 688 Q 303 687 285 681 Q 267 675 264 658 Q 262 640 276 604 L 456 161 L 432 130 L 546 450 Q 577 538 579 590 Q 581 641 559 664 Q 537 687 497 688 L 497 708 Q 535 707 564 706 Q 594 705 628 705 Q 648 705 669 706 Q 690 707 705 708"],W:[1010,"M 1018 708 L 1018 688 Q 995 677 970 645 Q 945 613 925 548 L 757 0 Q 745 1 732 2 Q 718 2 704 2 Q 691 2 678 2 Q 664 1 652 0 L 442 641 Q 434 667 421 677 Q 408 687 391 688 L 391 708 Q 425 707 471 706 Q 517 705 564 705 Q 611 705 652 706 Q 694 707 719 708 L 719 688 Q 688 687 671 680 Q 654 674 652 656 Q 649 639 661 604 L 798 188 L 769 127 L 870 450 Q 898 539 897 590 Q 896 642 873 664 Q 850 687 810 688 L 810 708 Q 848 707 878 706 Q 907 705 941 705 Q 961 705 982 706 Q 1003 707 1018 708 M 295 708 L 295 688 Q 278 685 272 670 Q 267 656 270 638 Q 272 619 277 604 L 428 179 L 400 136 L 520 461 L 534 432 L 381 0 Q 369 1 356 2 Q 342 2 328 2 Q 315 2 302 2 Q 288 1 276 0 L 44 624 Q 31 659 15 673 Q -1 687 -15 688 L -15 708 Q 21 707 70 706 Q 118 705 162 705 Q 206 705 240 706 Q 274 707 295 708"],X:[729,"M 336 709 L 336 688 Q 294 688 280 681 Q 267 674 281 654 L 692 71 Q 712 43 724 33 Q 735 23 754 21 L 754 0 Q 729 1 681 2 Q 633 4 583 4 Q 534 4 484 2 Q 434 1 409 0 L 409 21 Q 451 21 464 28 Q 478 35 464 55 L 56 638 Q 36 667 25 677 Q 14 687 -6 688 L -6 709 Q 20 708 72 706 Q 123 705 175 705 Q 222 705 268 706 Q 313 708 336 709 M 314 350 Q 314 350 316 344 Q 318 337 320 330 Q 322 324 322 324 L 236 217 Q 194 164 186 120 Q 179 77 201 50 Q 223 24 268 20 L 268 0 Q 254 1 230 2 Q 206 2 180 2 Q 153 3 130 3 Q 107 3 95 3 Q 64 3 40 2 Q 15 2 -2 0 L -2 20 Q 36 36 78 72 Q 120 107 164 162 M 693 708 L 693 688 Q 659 675 622 642 Q 586 610 558 575 L 395 375 Q 395 375 391 388 Q 387 400 387 400 L 483 518 Q 522 563 530 600 Q 539 638 521 662 Q 503 685 463 688 L 463 708 Q 482 707 507 706 Q 532 706 556 706 Q 580 705 596 705 Q 627 705 652 706 Q 677 707 693 708"],Y:[644,"M 636 709 L 636 689 Q 613 678 587 648 Q 561 617 530 556 L 350 199 L 283 199 L 49 632 Q 32 664 17 676 Q 2 688 -9 688 L -9 709 Q 22 706 56 704 Q 89 703 129 703 Q 180 703 240 705 Q 299 707 349 709 L 349 688 Q 324 688 303 686 Q 282 684 273 676 Q 264 669 273 650 L 424 360 L 377 298 L 461 466 Q 503 549 507 597 Q 512 645 490 666 Q 468 688 428 689 L 428 709 Q 466 708 496 707 Q 525 706 559 706 Q 579 706 600 707 Q 621 708 636 709 M 437 393 L 437 106 Q 437 70 442 52 Q 448 34 463 28 Q 478 22 508 20 L 508 0 Q 479 2 431 2 Q 383 3 336 3 Q 285 3 238 2 Q 190 2 163 0 L 163 20 Q 194 22 209 28 Q 224 34 229 52 Q 234 70 234 106 L 234 311 L 343 249"],Z:[607,"M 561 708 L 561 688 L 258 23 L 300 23 Q 326 23 364 35 Q 401 47 439 74 Q 477 101 506 146 Q 535 192 542 260 L 565 260 Q 562 224 562 168 Q 562 143 563 96 Q 564 50 569 0 Q 532 2 488 2 Q 444 3 400 3 Q 357 3 320 3 Q 252 3 178 2 Q 103 2 37 0 L 37 20 L 340 685 L 290 685 Q 259 685 224 675 Q 189 665 156 640 Q 123 616 99 574 Q 75 532 66 468 L 43 468 Q 45 481 46 500 Q 46 519 46 540 Q 46 565 44 612 Q 43 658 39 708 Q 70 707 107 706 Q 144 705 181 705 Q 218 705 248 705 Q 323 705 406 706 Q 488 706 561 708"],"[":[340,"M 299 772 L 299 753 L 258 753 L 258 -162 L 299 -162 L 299 -181 L 78 -181 L 78 772"],"\\":[366,"M 30 722 L 63 722 L 335 -14 L 302 -14"],"]":[340,"M 41 772 L 262 772 L 262 -181 L 41 -181 L 41 -162 L 82 -162 L 82 753 L 41 753"],"^":[524,"M 271 528 Q 305 469 360 412 Q 415 354 478 316 L 470 302 Q 404 313 342 330 Q 280 346 242 362 Q 211 346 160 330 Q 108 313 54 302 L 46 316 Q 108 353 163 410 Q 218 468 253 528"],_:[591,"M 579 -63 L 579 -202 L 64 -202 L 64 -63"],"`":[304,"M 71 820 Q 94 841 124 836 Q 153 830 169 812 Q 187 792 195 766 Q 203 740 214 702 Q 226 665 254 608 L 243 599 Q 196 639 163 660 Q 130 680 107 694 Q 84 709 67 729 Q 50 750 50 776 Q 51 803 71 820"],a:[531,"M 156 -7 Q 109 -7 79 11 Q 49 29 36 58 Q 22 87 22 119 Q 22 161 41 188 Q 60 214 90 230 Q 121 247 155 258 Q 189 269 220 280 Q 250 290 269 304 Q 288 319 288 342 L 288 431 Q 288 447 282 466 Q 277 485 262 499 Q 247 513 217 513 Q 201 513 186 508 Q 172 504 161 496 Q 196 483 212 460 Q 228 436 228 408 Q 228 368 200 345 Q 172 322 134 322 Q 94 322 72 347 Q 50 372 50 409 Q 50 440 66 462 Q 81 483 112 501 Q 142 518 184 526 Q 226 533 272 533 Q 321 533 363 524 Q 405 514 435 483 Q 456 461 462 428 Q 468 395 468 343 L 468 75 Q 468 50 472 41 Q 475 32 484 32 Q 492 32 500 37 Q 507 42 514 47 L 524 30 Q 502 11 470 2 Q 437 -7 401 -7 Q 358 -7 334 4 Q 311 14 302 32 Q 292 49 291 69 Q 270 36 238 14 Q 207 -7 156 -7 M 251 73 Q 262 73 270 76 Q 279 80 288 90 L 288 301 Q 281 288 270 276 Q 258 263 246 250 Q 234 237 224 222 Q 213 207 206 188 Q 200 168 200 142 Q 200 104 214 88 Q 229 73 251 73"],b:[601,"M 395 533 Q 469 533 519 472 Q 569 410 569 282 Q 569 169 537 104 Q 505 39 452 12 Q 399 -14 336 -14 Q 302 -14 274 -10 Q 246 -6 220 10 L 231 26 Q 244 16 260 11 Q 276 6 290 6 Q 337 6 360 69 Q 382 132 382 259 Q 382 348 373 396 Q 364 444 349 462 Q 334 481 315 481 Q 287 481 265 461 Q 243 441 243 409 L 243 458 Q 266 496 305 514 Q 344 533 395 533 M 243 782 L 243 -2 Q 210 12 176 13 Q 141 14 113 6 Q 85 -2 70 -16 L 56 -6 Q 61 8 62 22 Q 63 35 63 49 L 63 662 Q 63 707 51 728 Q 39 750 7 750 L 7 771 Q 39 768 69 768 Q 119 768 162 772 Q 206 775 243 782"],c:[503,"M 287 533 Q 331 533 365 524 Q 399 515 419 503 Q 446 487 462 460 Q 479 434 479 399 Q 479 358 452 330 Q 425 302 383 302 Q 339 302 315 327 Q 291 352 291 392 Q 291 430 316 456 Q 340 483 373 492 Q 366 497 356 500 Q 347 504 333 504 Q 297 504 274 482 Q 252 461 240 426 Q 227 391 222 351 Q 217 311 217 273 Q 217 203 236 164 Q 255 125 284 110 Q 313 95 342 95 Q 356 95 376 99 Q 395 103 418 118 Q 441 132 463 162 L 480 156 Q 468 116 442 76 Q 415 37 373 12 Q 331 -14 271 -14 Q 204 -14 150 12 Q 95 38 62 98 Q 30 158 30 259 Q 30 355 64 416 Q 98 476 156 504 Q 215 533 287 533"],d:[609,"M 537 782 L 537 110 Q 537 65 550 44 Q 562 22 593 22 L 593 1 Q 562 4 531 4 Q 481 4 438 1 Q 395 -2 357 -10 L 357 662 Q 357 707 345 728 Q 333 750 301 750 L 301 771 Q 333 768 363 768 Q 413 768 456 772 Q 500 775 537 782 M 253 533 Q 297 533 327 522 Q 357 512 380 489 L 369 478 Q 356 489 340 494 Q 324 500 310 500 Q 264 500 241 441 Q 218 382 218 260 Q 218 172 227 124 Q 236 75 252 56 Q 267 38 285 38 Q 313 38 335 58 Q 357 79 357 110 L 357 61 Q 337 23 308 4 Q 279 -14 235 -14 Q 178 -14 132 14 Q 85 43 58 104 Q 31 165 31 263 Q 31 354 58 414 Q 86 473 136 503 Q 186 533 253 533"],e:[503,"M 288 533 Q 376 533 426 482 Q 477 430 477 309 L 164 309 L 162 328 L 331 328 Q 332 377 327 418 Q 322 460 311 485 Q 300 510 281 510 Q 254 510 237 468 Q 220 425 215 322 L 219 314 Q 218 304 218 294 Q 218 284 218 273 Q 218 203 236 164 Q 253 125 280 110 Q 306 95 333 95 Q 347 95 366 99 Q 386 103 409 118 Q 432 132 454 162 L 471 156 Q 459 116 432 76 Q 406 37 364 12 Q 322 -14 262 -14 Q 198 -14 146 12 Q 93 38 62 98 Q 31 158 31 259 Q 31 355 65 416 Q 99 476 158 504 Q 216 533 288 533"],f:[365,"M 296 782 Q 336 782 365 772 Q 394 762 416 745 Q 430 734 442 712 Q 453 691 453 662 Q 453 631 430 606 Q 407 581 370 581 Q 329 581 304 603 Q 280 625 280 664 Q 280 693 297 718 Q 314 742 349 753 Q 346 757 340 760 Q 333 762 322 762 Q 305 762 294 757 Q 283 752 275 743 Q 266 732 261 712 Q 256 692 256 652 L 256 518 L 363 518 L 363 498 L 256 498 L 256 103 Q 256 54 279 38 Q 302 21 342 21 L 342 0 Q 314 1 264 2 Q 214 4 158 4 Q 118 4 79 2 Q 40 1 20 0 L 20 21 Q 51 21 64 36 Q 76 51 76 93 L 76 498 L 16 498 L 16 518 L 76 518 Q 76 577 83 616 Q 90 655 106 682 Q 121 710 147 732 Q 170 752 210 767 Q 250 782 296 782"],g:[570,"M 221 -188 Q 153 -188 104 -178 Q 54 -167 27 -148 Q 0 -128 0 -100 Q 0 -72 28 -48 Q 56 -23 117 -9 L 127 -25 Q 111 -44 106 -60 Q 100 -75 100 -89 Q 100 -128 136 -150 Q 171 -171 235 -171 Q 280 -171 310 -158 Q 341 -146 356 -124 Q 372 -102 372 -74 Q 372 -46 351 -26 Q 330 -6 266 -6 L 212 -6 Q 166 -6 135 6 Q 104 18 88 40 Q 72 61 72 90 Q 72 137 109 169 Q 146 201 204 226 L 213 218 Q 203 211 192 201 Q 181 191 181 172 Q 181 140 217 140 L 314 140 Q 379 140 428 126 Q 476 112 503 80 Q 531 49 531 -2 Q 531 -52 498 -94 Q 466 -137 398 -162 Q 330 -188 221 -188 M 235 213 Q 173 213 124 230 Q 76 247 48 282 Q 20 318 20 373 Q 20 428 48 464 Q 76 499 124 516 Q 173 533 235 533 Q 297 533 346 516 Q 394 499 422 464 Q 450 428 450 373 Q 450 318 422 282 Q 394 247 346 230 Q 297 213 235 213 M 235 231 Q 254 231 265 262 Q 276 293 276 373 Q 276 453 265 484 Q 254 515 235 515 Q 216 515 205 484 Q 194 453 194 373 Q 194 293 205 262 Q 216 231 235 231 M 398 445 L 377 452 Q 393 494 426 520 Q 460 545 500 545 Q 535 545 552 526 Q 569 507 569 479 Q 569 450 554 434 Q 538 418 516 418 Q 497 418 482 431 Q 466 444 464 470 Q 462 496 483 536 L 487 529 Q 452 516 432 497 Q 412 478 398 445"],h:[622,"M 254 782 L 254 458 Q 278 498 318 516 Q 359 533 413 533 Q 459 533 486 522 Q 512 510 526 493 Q 541 475 548 445 Q 555 415 555 364 L 555 93 Q 555 51 568 36 Q 580 21 611 21 L 611 0 Q 591 1 550 2 Q 510 4 471 4 Q 429 4 389 2 Q 349 1 329 0 L 329 21 Q 355 21 365 36 Q 375 51 375 93 L 375 418 Q 375 439 370 453 Q 365 467 354 474 Q 344 481 326 481 Q 308 481 292 472 Q 275 463 264 446 Q 254 430 254 409 L 254 93 Q 254 51 264 36 Q 275 21 300 21 L 300 0 Q 281 1 244 2 Q 207 4 168 4 Q 126 4 83 2 Q 40 1 18 0 L 18 21 Q 49 21 62 36 Q 74 51 74 93 L 74 662 Q 74 707 62 728 Q 50 750 18 750 L 18 771 Q 50 768 80 768 Q 130 768 174 772 Q 217 775 254 782"],i:[330,"M 161 782 Q 213 782 242 760 Q 270 739 270 696 Q 270 653 242 632 Q 213 610 161 610 Q 109 610 80 632 Q 52 653 52 696 Q 52 739 80 760 Q 109 782 161 782 M 257 530 L 257 93 Q 257 51 270 36 Q 282 21 313 21 L 313 0 Q 293 1 253 2 Q 213 4 171 4 Q 129 4 86 2 Q 43 1 21 0 L 21 21 Q 52 21 64 36 Q 77 51 77 93 L 77 410 Q 77 455 65 476 Q 53 498 21 498 L 21 519 Q 53 516 83 516 Q 133 516 176 520 Q 220 523 257 530"],j:[317,"M -21 -188 L -21 -168 Q 19 -168 46 -140 Q 74 -111 74 -42 L 74 410 Q 74 455 62 476 Q 50 498 18 498 L 18 519 Q 50 516 80 516 Q 130 516 174 520 Q 217 523 254 530 L 254 80 Q 254 21 247 -19 Q 240 -59 224 -87 Q 209 -115 183 -138 Q 158 -160 110 -174 Q 62 -188 -21 -188 M 153 782 Q 205 782 234 760 Q 262 739 262 696 Q 262 653 234 632 Q 205 610 153 610 Q 101 610 72 632 Q 44 653 44 696 Q 44 739 72 760 Q 101 782 153 782"],k:[609,"M 254 782 L 254 93 Q 254 51 266 36 Q 279 21 310 21 L 310 0 Q 290 1 250 2 Q 210 4 168 4 Q 126 4 83 2 Q 40 1 18 0 L 18 21 Q 49 21 62 36 Q 74 51 74 93 L 74 662 Q 74 707 62 728 Q 50 750 18 750 L 18 771 Q 50 768 80 768 Q 130 768 174 772 Q 217 775 254 782 M 586 519 L 586 499 Q 550 489 513 464 Q 476 439 438 401 L 403 366 L 410 379 L 571 73 Q 579 58 588 44 Q 597 29 611 21 L 611 0 Q 594 1 560 2 Q 525 4 490 4 Q 450 4 410 2 Q 369 1 349 0 L 349 21 Q 369 21 376 30 Q 382 39 374 55 L 286 241 Q 279 255 270 259 Q 261 263 249 263 L 249 282 Q 263 282 275 284 Q 287 287 297 297 L 374 369 Q 409 401 410 430 Q 410 458 388 477 Q 365 496 329 499 L 329 519 Q 358 518 392 517 Q 425 516 449 516 Q 470 516 497 516 Q 524 517 548 518 Q 573 518 586 519"],l:[328,"M 254 782 L 254 93 Q 254 51 266 36 Q 279 21 310 21 L 310 0 Q 290 1 250 2 Q 210 4 168 4 Q 126 4 83 2 Q 40 1 18 0 L 18 21 Q 49 21 62 36 Q 74 51 74 93 L 74 662 Q 74 707 62 728 Q 50 750 18 750 L 18 771 Q 50 768 80 768 Q 130 768 174 772 Q 217 775 254 782"],m:[916,"M 406 533 Q 452 533 478 522 Q 505 510 519 493 Q 534 475 541 445 Q 548 415 548 364 L 548 93 Q 548 51 558 36 Q 568 21 594 21 L 594 0 Q 575 1 538 2 Q 500 4 464 4 Q 425 4 388 2 Q 351 1 332 0 L 332 21 Q 352 21 360 36 Q 368 51 368 93 L 368 418 Q 368 439 364 453 Q 360 467 352 474 Q 343 481 329 481 Q 311 481 294 472 Q 278 463 268 446 Q 257 430 257 409 L 257 93 Q 257 51 265 36 Q 273 21 293 21 L 293 0 Q 276 1 242 2 Q 207 4 171 4 Q 129 4 86 2 Q 43 1 21 0 L 21 21 Q 52 21 64 36 Q 77 51 77 93 L 77 410 Q 77 455 65 476 Q 53 498 21 498 L 21 519 Q 53 516 83 516 Q 133 516 176 520 Q 220 523 257 530 L 257 458 Q 280 498 318 516 Q 356 533 406 533 M 707 533 Q 753 533 780 522 Q 806 510 820 493 Q 835 475 842 445 Q 849 415 849 364 L 849 93 Q 849 51 862 36 Q 874 21 905 21 L 905 0 Q 885 1 844 2 Q 804 4 765 4 Q 726 4 689 2 Q 652 1 633 0 L 633 21 Q 653 21 661 36 Q 669 51 669 93 L 669 418 Q 669 439 664 453 Q 659 467 648 474 Q 638 481 620 481 Q 602 481 586 470 Q 569 459 558 442 Q 548 424 546 403 L 539 443 Q 566 496 610 514 Q 653 533 707 533"],n:[625,"M 416 533 Q 462 533 488 522 Q 515 510 529 493 Q 544 475 551 445 Q 558 415 558 364 L 558 93 Q 558 51 570 36 Q 583 21 614 21 L 614 0 Q 594 1 554 2 Q 513 4 474 4 Q 432 4 392 2 Q 352 1 332 0 L 332 21 Q 358 21 368 36 Q 378 51 378 93 L 378 418 Q 378 439 373 453 Q 368 467 358 474 Q 347 481 329 481 Q 311 481 294 472 Q 278 463 268 446 Q 257 430 257 409 L 257 93 Q 257 51 268 36 Q 278 21 303 21 L 303 0 Q 284 1 247 2 Q 210 4 171 4 Q 129 4 86 2 Q 43 1 21 0 L 21 21 Q 52 21 64 36 Q 77 51 77 93 L 77 410 Q 77 455 65 476 Q 53 498 21 498 L 21 519 Q 53 516 83 516 Q 133 516 176 520 Q 220 523 257 530 L 257 458 Q 281 498 322 516 Q 362 533 416 533"],o:[576,"M 288 533 Q 366 533 424 506 Q 481 480 513 420 Q 545 360 545 259 Q 545 158 513 98 Q 481 38 424 12 Q 366 -14 288 -14 Q 211 -14 153 12 Q 95 38 63 98 Q 31 158 31 259 Q 31 360 63 420 Q 95 480 153 506 Q 211 533 288 533 M 288 513 Q 258 513 238 453 Q 218 393 218 259 Q 218 125 238 66 Q 258 6 288 6 Q 318 6 338 66 Q 358 125 358 259 Q 358 393 338 453 Q 318 513 288 513"],p:[612,"M 254 529 L 254 -78 Q 254 -127 277 -144 Q 300 -160 340 -160 L 340 -181 Q 312 -180 262 -178 Q 212 -177 156 -177 Q 116 -177 77 -178 Q 38 -180 18 -181 L 18 -160 Q 49 -160 62 -145 Q 74 -130 74 -88 L 74 409 Q 74 454 62 476 Q 50 497 18 497 L 18 518 Q 50 515 80 515 Q 130 515 174 518 Q 217 522 254 529 M 406 533 Q 456 533 495 505 Q 534 478 557 422 Q 580 367 580 282 Q 580 197 562 140 Q 543 83 510 49 Q 478 15 436 0 Q 394 -14 347 -14 Q 313 -14 282 -6 Q 252 1 232 22 L 242 35 Q 250 24 263 20 Q 276 16 289 16 Q 326 16 349 43 Q 372 70 382 124 Q 393 178 393 259 Q 393 348 384 396 Q 375 444 360 462 Q 345 481 326 481 Q 298 481 276 461 Q 254 441 254 409 L 254 458 Q 277 496 316 514 Q 355 533 406 533"],q:[600,"M 253 533 Q 289 533 320 530 Q 352 526 380 510 L 369 494 Q 356 505 340 509 Q 324 513 310 513 Q 264 513 241 450 Q 218 387 218 260 Q 218 172 227 124 Q 236 75 252 56 Q 267 38 285 38 Q 313 38 335 58 Q 357 79 357 110 L 357 61 Q 337 23 308 4 Q 279 -14 235 -14 Q 178 -14 132 14 Q 85 43 58 104 Q 31 165 31 263 Q 31 354 58 414 Q 86 473 136 503 Q 186 533 253 533 M 530 535 L 544 525 Q 540 512 538 498 Q 537 484 537 470 L 537 -88 Q 537 -130 550 -145 Q 562 -160 593 -160 L 593 -181 Q 573 -180 534 -178 Q 496 -177 455 -177 Q 400 -177 350 -178 Q 299 -180 271 -181 L 271 -160 Q 312 -160 334 -144 Q 357 -127 357 -78 L 357 520 Q 390 507 424 506 Q 459 505 488 514 Q 516 522 530 535"],r:[481,"M 386 533 Q 422 533 442 518 Q 462 502 470 478 Q 478 455 478 432 Q 478 387 452 360 Q 427 334 386 334 Q 342 334 320 354 Q 297 374 297 406 Q 297 440 312 462 Q 326 484 348 499 Q 330 499 316 492 Q 304 487 293 478 Q 282 469 274 458 Q 266 446 262 432 Q 257 418 257 403 L 257 103 Q 257 55 277 38 Q 297 21 343 21 L 343 0 Q 320 1 274 2 Q 229 4 181 4 Q 136 4 90 2 Q 44 1 21 0 L 21 21 Q 52 21 64 36 Q 77 51 77 93 L 77 410 Q 77 455 65 476 Q 53 498 21 498 L 21 519 Q 53 516 83 516 Q 133 516 176 520 Q 220 523 257 530 L 257 458 Q 270 484 289 500 Q 308 517 332 525 Q 357 533 386 533"],s:[472,"M 231 533 Q 275 533 308 524 Q 342 514 357 506 Q 392 485 400 532 L 420 532 Q 418 503 417 462 Q 416 420 416 352 L 396 352 Q 392 389 378 425 Q 365 461 340 485 Q 314 509 273 509 Q 248 509 231 494 Q 214 479 214 453 Q 214 423 232 400 Q 250 376 278 354 Q 306 333 334 309 Q 365 284 389 260 Q 413 236 428 208 Q 442 179 442 140 Q 442 95 414 60 Q 387 25 342 6 Q 296 -14 240 -14 Q 205 -14 179 -6 Q 153 1 137 11 Q 121 19 110 24 Q 98 28 87 28 Q 77 28 70 18 Q 63 7 59 -7 L 39 -7 Q 41 25 42 71 Q 43 117 43 193 L 63 193 Q 69 140 86 99 Q 104 58 132 34 Q 159 11 195 11 Q 211 11 224 17 Q 237 23 245 35 Q 253 47 253 66 Q 253 110 226 140 Q 200 170 160 206 Q 130 234 104 260 Q 77 287 60 318 Q 43 350 43 389 Q 43 434 70 466 Q 96 498 139 516 Q 182 533 231 533"],t:[350,"M 252 681 L 252 519 L 350 519 L 350 499 L 252 499 L 252 84 Q 252 65 259 56 Q 266 48 282 48 Q 293 48 308 54 Q 323 61 336 77 L 351 65 Q 330 29 296 8 Q 261 -14 209 -14 Q 176 -14 150 -6 Q 123 3 106 20 Q 84 42 78 74 Q 72 107 72 159 L 72 499 L -4 499 L -4 519 L 72 519 L 72 637 Q 125 637 168 648 Q 212 658 252 681"],u:[622,"M 548 530 L 548 109 Q 548 64 560 42 Q 573 21 604 21 L 604 0 Q 573 3 542 3 Q 492 3 449 0 Q 406 -3 368 -11 L 368 61 Q 344 21 304 4 Q 263 -14 209 -14 Q 163 -14 136 -2 Q 110 9 96 26 Q 81 44 74 74 Q 67 104 67 155 L 67 410 Q 67 455 55 476 Q 43 498 11 498 L 11 519 Q 43 516 73 516 Q 123 516 166 520 Q 210 523 247 530 L 247 101 Q 247 80 252 66 Q 257 52 268 45 Q 279 38 296 38 Q 315 38 331 47 Q 347 56 358 72 Q 368 89 368 110 L 368 410 Q 368 455 356 476 Q 344 498 312 498 L 312 519 Q 344 516 374 516 Q 424 516 468 520 Q 511 523 548 530"],v:[520,"M 521 519 L 521 498 Q 502 491 484 470 Q 467 450 450 401 L 315 0 Q 291 2 266 2 Q 242 2 218 0 L 44 442 Q 29 480 13 489 Q -3 498 -14 498 L -14 519 Q 26 516 69 514 Q 112 513 164 513 Q 195 513 230 515 Q 264 517 294 519 L 294 498 Q 276 498 262 496 Q 247 495 240 488 Q 234 480 238 460 L 350 148 L 337 128 L 393 295 Q 416 363 412 407 Q 409 451 389 474 Q 369 496 339 498 L 339 519 Q 353 518 373 517 Q 393 516 412 516 Q 432 515 444 515 Q 462 515 486 516 Q 510 517 521 519"],w:[798,"M 297 519 L 297 498 Q 276 498 262 496 Q 247 493 242 485 Q 237 477 241 460 L 330 163 L 313 140 L 410 518 L 431 507 L 298 0 Q 274 2 250 2 Q 225 2 201 0 L 47 442 Q 33 482 16 490 Q 0 498 -11 498 L -11 519 Q 29 516 72 514 Q 115 513 167 513 Q 198 513 232 515 Q 267 517 297 519 M 801 519 L 801 498 Q 782 491 764 471 Q 746 451 730 401 L 605 0 Q 581 2 556 2 Q 532 2 508 0 L 381 369 L 411 518 Q 437 516 464 516 Q 491 517 517 518 L 641 120 L 628 142 L 674 295 Q 695 364 690 408 Q 685 451 663 473 Q 641 495 609 498 L 609 519 Q 623 518 646 517 Q 668 516 690 516 Q 712 515 724 515 Q 742 515 766 516 Q 790 517 801 519"],x:[547,"M 268 519 L 268 498 Q 248 498 240 489 Q 233 480 243 464 L 504 71 Q 513 58 526 41 Q 540 24 556 21 L 556 0 Q 537 1 500 2 Q 463 4 425 4 Q 385 4 346 2 Q 307 1 287 0 L 287 21 Q 307 21 314 30 Q 322 39 312 55 L 51 448 Q 37 470 26 482 Q 14 495 -1 498 L -1 519 Q 21 518 64 516 Q 107 515 150 515 Q 185 515 218 516 Q 251 518 268 519 M 212 228 Q 212 228 213 222 Q 214 217 215 212 Q 216 206 216 206 L 205 192 Q 172 150 168 112 Q 164 73 184 48 Q 204 23 239 20 L 239 0 Q 219 1 187 2 Q 155 2 124 2 Q 94 3 76 3 Q 54 3 38 2 Q 23 2 9 0 L 9 20 Q 35 33 56 52 Q 78 72 103 102 M 521 519 L 521 499 Q 499 489 476 468 Q 452 447 427 417 L 319 292 Q 319 292 318 298 Q 317 303 316 308 Q 315 314 315 314 L 347 353 Q 377 390 383 422 Q 389 454 373 475 Q 357 496 321 499 L 321 519 Q 352 518 390 517 Q 428 516 454 516 Q 476 516 492 517 Q 508 518 521 519"],y:[529,"M 525 519 L 525 498 Q 506 491 488 470 Q 471 450 454 401 L 329 29 L 278 -88 L 38 442 Q 21 480 6 489 Q -9 498 -20 498 L -20 519 Q 20 516 63 514 Q 106 513 143 513 Q 190 513 224 515 Q 258 517 288 519 L 288 498 Q 270 498 254 496 Q 238 494 231 486 Q 224 479 232 460 L 360 156 L 349 148 L 397 295 Q 420 363 416 407 Q 413 451 393 474 Q 373 496 343 498 L 343 519 Q 357 518 377 517 Q 397 516 416 516 Q 436 515 448 515 Q 466 515 490 516 Q 514 517 525 519 M 329 29 L 287 -92 Q 278 -117 268 -135 Q 257 -153 243 -164 Q 230 -174 208 -181 Q 187 -188 150 -188 Q 122 -188 90 -179 Q 59 -170 36 -150 Q 14 -129 14 -94 Q 14 -59 41 -38 Q 68 -17 112 -17 Q 153 -17 178 -36 Q 202 -54 202 -91 Q 202 -113 186 -135 Q 171 -157 137 -168 Q 145 -169 155 -170 Q 165 -170 171 -170 Q 203 -170 228 -150 Q 253 -131 266 -90 L 301 19"],z:[472,"M 447 523 L 223 15 L 237 15 Q 275 15 312 32 Q 350 49 378 90 Q 405 132 410 206 L 430 206 Q 430 127 431 78 Q 432 30 434 -4 Q 388 -2 338 -1 Q 288 0 238 0 Q 186 0 131 -2 Q 76 -3 26 -5 L 250 503 L 230 503 Q 193 503 156 486 Q 120 469 94 428 Q 69 386 63 312 L 43 312 Q 43 392 42 440 Q 41 488 39 522 Q 86 520 136 519 Q 186 518 235 518 Q 288 518 342 520 Q 397 521 447 523"],"{":[353,"M 342 782 L 342 763 Q 321 762 307 755 Q 293 748 286 727 Q 278 706 275 664 Q 272 622 272 551 Q 272 484 252 439 Q 233 394 200 366 Q 168 338 126 322 Q 84 307 39 299 Q 84 291 126 276 Q 168 260 200 232 Q 233 204 252 159 Q 272 114 272 47 Q 272 -27 275 -70 Q 278 -113 286 -134 Q 293 -156 307 -162 Q 321 -169 342 -169 L 342 -188 Q 251 -188 196 -168 Q 141 -147 116 -96 Q 92 -45 92 47 Q 92 141 86 192 Q 79 244 63 266 Q 47 288 16 290 L 11 290 L 11 308 L 16 308 Q 47 310 63 332 Q 79 353 86 405 Q 92 457 92 551 Q 92 639 116 690 Q 141 740 196 761 Q 251 782 342 782"],"|":[274,"M 197 858 L 197 -195 L 77 -195 L 77 858"],"}":[353,"M 11 782 Q 103 782 158 761 Q 212 740 236 690 Q 261 639 261 551 Q 261 457 268 405 Q 274 353 290 332 Q 307 310 337 308 L 342 308 L 342 290 L 337 290 Q 307 288 290 266 Q 274 244 268 192 Q 261 141 261 47 Q 261 -45 236 -96 Q 212 -147 158 -168 Q 103 -188 11 -188 L 11 -169 Q 32 -169 46 -162 Q 60 -156 68 -134 Q 75 -113 78 -70 Q 81 -27 81 47 Q 81 114 100 159 Q 120 204 152 232 Q 185 260 227 276 Q 269 291 314 299 Q 269 307 227 322 Q 185 338 152 366 Q 120 394 100 439 Q 81 484 81 551 Q 81 622 78 664 Q 75 706 68 727 Q 60 748 46 755 Q 32 762 11 763"],"~":[681,"M 212 405 Q 255 405 291 390 Q 327 376 361 356 Q 395 337 430 322 Q 466 308 506 308 Q 542 308 571 326 Q 600 343 616 386 L 634 383 Q 629 326 606 284 Q 583 241 548 218 Q 513 195 472 195 Q 429 195 393 210 Q 357 224 323 244 Q 289 263 254 278 Q 219 292 178 292 Q 142 292 114 274 Q 85 257 68 214 L 50 217 Q 55 274 78 316 Q 101 359 136 382 Q 172 405 212 405"],"\u2019":[258,"M 120 722 Q 146 722 166 712 Q 187 703 199 685 Q 210 671 217 646 Q 224 621 224 590 Q 224 540 198 496 Q 172 451 118 426 L 109 444 Q 135 456 156 478 Q 177 501 184 526 Q 193 554 187 581 Q 161 550 114 550 Q 74 550 50 572 Q 26 595 26 636 Q 26 675 52 698 Q 78 722 120 722"],"\u2018":[265,"M 141 435 Q 115 435 94 444 Q 74 454 62 472 Q 52 486 44 511 Q 37 536 37 567 Q 37 617 63 662 Q 89 706 143 731 L 152 713 Q 126 701 106 678 Q 85 656 77 631 Q 68 603 74 576 Q 100 607 147 607 Q 187 607 211 584 Q 235 562 235 521 Q 235 482 209 458 Q 183 435 141 435"],"\u201C":[495,"M 141 434 Q 115 434 94 444 Q 74 453 62 471 Q 52 485 44 510 Q 37 535 37 566 Q 37 616 63 660 Q 89 705 143 730 L 152 712 Q 126 700 106 678 Q 85 655 77 630 Q 68 602 74 575 Q 100 606 147 606 Q 187 606 211 584 Q 235 561 235 520 Q 235 481 209 458 Q 183 434 141 434 M 371 434 Q 345 434 324 444 Q 304 453 292 471 Q 282 485 274 510 Q 267 535 267 566 Q 267 616 293 660 Q 319 705 373 730 L 382 712 Q 356 700 336 678 Q 315 655 307 630 Q 298 602 304 575 Q 330 606 377 606 Q 417 606 441 584 Q 465 561 465 520 Q 465 481 439 458 Q 413 434 371 434"],"\u201D":[488,"M 350 722 Q 376 722 396 712 Q 417 703 429 685 Q 440 671 447 646 Q 454 621 454 590 Q 454 540 428 496 Q 402 451 348 426 L 339 444 Q 365 456 386 478 Q 407 501 414 526 Q 423 554 417 581 Q 391 550 344 550 Q 304 550 280 572 Q 256 595 256 636 Q 256 675 282 698 Q 308 722 350 722 M 120 722 Q 146 722 166 712 Q 187 703 199 685 Q 210 671 217 646 Q 224 621 224 590 Q 224 540 198 496 Q 172 451 118 426 L 109 444 Q 135 456 156 478 Q 177 501 184 526 Q 193 554 187 581 Q 161 550 114 550 Q 74 550 50 572 Q 26 595 26 636 Q 26 675 52 698 Q 78 722 120 722"],"\u2013":[623,"M 569 341 L 569 202 L 54 202 L 54 341"],"\u2014":[917,"M 863 341 L 863 202 L 54 202 L 54 341"],"\u2026":[842,"M 141 158 Q 188 158 214 136 Q 240 115 240 72 Q 240 29 214 8 Q 188 -14 141 -14 Q 93 -14 68 8 Q 42 29 42 72 Q 42 115 68 136 Q 93 158 141 158 M 422 158 Q 469 158 495 136 Q 521 115 521 72 Q 521 29 495 8 Q 469 -14 422 -14 Q 374 -14 348 8 Q 323 29 323 72 Q 323 115 348 136 Q 374 158 422 158 M 702 158 Q 749 158 775 136 Q 801 115 801 72 Q 801 29 775 8 Q 749 -14 702 -14 Q 654 -14 628 8 Q 603 29 603 72 Q 603 115 628 136 Q 654 158 702 158"],\u00E9:[503,"M 288 533 Q 376 533 426 482 Q 477 430 477 309 L 164 309 L 162 328 L 331 328 Q 332 377 327 418 Q 322 460 311 485 Q 300 510 281 510 Q 254 510 237 468 Q 220 425 215 322 L 219 314 Q 218 304 218 294 Q 218 284 218 273 Q 218 203 236 164 Q 253 125 280 110 Q 306 95 333 95 Q 347 95 366 99 Q 386 103 409 118 Q 432 132 454 162 L 471 156 Q 459 116 432 76 Q 406 37 364 12 Q 322 -14 262 -14 Q 198 -14 146 12 Q 93 38 62 98 Q 31 158 31 259 Q 31 355 65 416 Q 99 476 158 504 Q 216 533 288 533 M 390 820 Q 410 804 410 777 Q 411 750 394 729 Q 378 709 354 694 Q 331 680 298 660 Q 265 639 218 599 L 207 608 Q 236 665 247 702 Q 258 740 266 766 Q 274 792 292 812 Q 308 831 338 836 Q 367 840 390 820"],\u00E8:[503,"M 288 533 Q 376 533 426 482 Q 477 430 477 309 L 164 309 L 162 328 L 331 328 Q 332 377 327 418 Q 322 460 311 485 Q 300 510 281 510 Q 254 510 237 468 Q 220 425 215 322 L 219 314 Q 218 304 218 294 Q 218 284 218 273 Q 218 203 236 164 Q 253 125 280 110 Q 306 95 333 95 Q 347 95 366 99 Q 386 103 409 118 Q 432 132 454 162 L 471 156 Q 459 116 432 76 Q 406 37 364 12 Q 322 -14 262 -14 Q 198 -14 146 12 Q 93 38 62 98 Q 31 158 31 259 Q 31 355 65 416 Q 99 476 158 504 Q 216 533 288 533 M 152 820 Q 175 841 204 836 Q 234 830 250 812 Q 268 792 276 766 Q 284 740 296 702 Q 307 665 335 608 L 324 599 Q 277 639 244 660 Q 211 680 188 694 Q 165 709 148 729 Q 131 750 132 776 Q 132 803 152 820"],\u00EA:[503,"M 288 533 Q 376 533 426 482 Q 477 430 477 309 L 164 309 L 162 328 L 331 328 Q 332 377 327 418 Q 322 460 311 485 Q 300 510 281 510 Q 254 510 237 468 Q 220 425 215 322 L 219 314 Q 218 304 218 294 Q 218 284 218 273 Q 218 203 236 164 Q 253 125 280 110 Q 306 95 333 95 Q 347 95 366 99 Q 386 103 409 118 Q 432 132 454 162 L 471 156 Q 459 116 432 76 Q 406 37 364 12 Q 322 -14 262 -14 Q 198 -14 146 12 Q 93 38 62 98 Q 31 158 31 259 Q 31 355 65 416 Q 99 476 158 504 Q 216 533 288 533 M 288 832 Q 319 773 368 716 Q 418 658 475 620 L 467 606 Q 407 617 350 634 Q 294 650 259 666 Q 231 650 185 634 Q 139 617 91 606 L 83 620 Q 139 657 188 714 Q 238 772 270 832"],\u00EB:[503,"M 288 533 Q 376 533 426 482 Q 477 430 477 309 L 164 309 L 162 328 L 331 328 Q 332 377 327 418 Q 322 460 311 485 Q 300 510 281 510 Q 254 510 237 468 Q 220 425 215 322 L 219 314 Q 218 304 218 294 Q 218 284 218 273 Q 218 203 236 164 Q 253 125 280 110 Q 306 95 333 95 Q 347 95 366 99 Q 386 103 409 118 Q 432 132 454 162 L 471 156 Q 459 116 432 76 Q 406 37 364 12 Q 322 -14 262 -14 Q 198 -14 146 12 Q 93 38 62 98 Q 31 158 31 259 Q 31 355 65 416 Q 99 476 158 504 Q 216 533 288 533 M 399 772 Q 434 772 460 746 Q 486 720 486 685 Q 486 649 460 624 Q 434 598 399 598 Q 363 598 338 624 Q 312 649 312 685 Q 312 720 338 746 Q 363 772 399 772 M 161 772 Q 196 772 222 746 Q 248 720 248 685 Q 248 649 222 624 Q 196 598 161 598 Q 125 598 100 624 Q 74 649 74 685 Q 74 720 100 746 Q 125 772 161 772"],\u00E0:[531,"M 156 -7 Q 109 -7 79 11 Q 49 29 36 58 Q 22 87 22 119 Q 22 161 41 188 Q 60 214 90 230 Q 121 247 155 258 Q 189 269 220 280 Q 250 290 269 304 Q 288 319 288 342 L 288 431 Q 288 447 282 466 Q 277 485 262 499 Q 247 513 217 513 Q 201 513 186 508 Q 172 504 161 496 Q 196 483 212 460 Q 228 436 228 408 Q 228 368 200 345 Q 172 322 134 322 Q 94 322 72 347 Q 50 372 50 409 Q 50 440 66 462 Q 81 483 112 501 Q 142 518 184 526 Q 226 533 272 533 Q 321 533 363 524 Q 405 514 435 483 Q 456 461 462 428 Q 468 395 468 343 L 468 75 Q 468 50 472 41 Q 475 32 484 32 Q 492 32 500 37 Q 507 42 514 47 L 524 30 Q 502 11 470 2 Q 437 -7 401 -7 Q 358 -7 334 4 Q 311 14 302 32 Q 292 49 291 69 Q 270 36 238 14 Q 207 -7 156 -7 M 251 73 Q 262 73 270 76 Q 279 80 288 90 L 288 301 Q 281 288 270 276 Q 258 263 246 250 Q 234 237 224 222 Q 213 207 206 188 Q 200 168 200 142 Q 200 104 214 88 Q 229 73 251 73 M 142 820 Q 165 841 194 836 Q 224 830 240 812 Q 258 792 266 766 Q 274 740 286 702 Q 297 665 325 608 L 314 599 Q 267 639 234 660 Q 201 680 178 694 Q 155 709 138 729 Q 121 750 122 776 Q 122 803 142 820"],\u00E1:[531,"M 156 -7 Q 109 -7 79 11 Q 49 29 36 58 Q 22 87 22 119 Q 22 161 41 188 Q 60 214 90 230 Q 121 247 155 258 Q 189 269 220 280 Q 250 290 269 304 Q 288 319 288 342 L 288 431 Q 288 447 282 466 Q 277 485 262 499 Q 247 513 217 513 Q 201 513 186 508 Q 172 504 161 496 Q 196 483 212 460 Q 228 436 228 408 Q 228 368 200 345 Q 172 322 134 322 Q 94 322 72 347 Q 50 372 50 409 Q 50 440 66 462 Q 81 483 112 501 Q 142 518 184 526 Q 226 533 272 533 Q 321 533 363 524 Q 405 514 435 483 Q 456 461 462 428 Q 468 395 468 343 L 468 75 Q 468 50 472 41 Q 475 32 484 32 Q 492 32 500 37 Q 507 42 514 47 L 524 30 Q 502 11 470 2 Q 437 -7 401 -7 Q 358 -7 334 4 Q 311 14 302 32 Q 292 49 291 69 Q 270 36 238 14 Q 207 -7 156 -7 M 251 73 Q 262 73 270 76 Q 279 80 288 90 L 288 301 Q 281 288 270 276 Q 258 263 246 250 Q 234 237 224 222 Q 213 207 206 188 Q 200 168 200 142 Q 200 104 214 88 Q 229 73 251 73 M 380 820 Q 400 804 400 777 Q 401 750 384 729 Q 368 709 344 694 Q 321 680 288 660 Q 255 639 208 599 L 197 608 Q 226 665 237 702 Q 248 740 256 766 Q 264 792 282 812 Q 298 831 328 836 Q 357 840 380 820"],\u00E2:[531,"M 156 -7 Q 109 -7 79 11 Q 49 29 36 58 Q 22 87 22 119 Q 22 161 41 188 Q 60 214 90 230 Q 121 247 155 258 Q 189 269 220 280 Q 250 290 269 304 Q 288 319 288 342 L 288 431 Q 288 447 282 466 Q 277 485 262 499 Q 247 513 217 513 Q 201 513 186 508 Q 172 504 161 496 Q 196 483 212 460 Q 228 436 228 408 Q 228 368 200 345 Q 172 322 134 322 Q 94 322 72 347 Q 50 372 50 409 Q 50 440 66 462 Q 81 483 112 501 Q 142 518 184 526 Q 226 533 272 533 Q 321 533 363 524 Q 405 514 435 483 Q 456 461 462 428 Q 468 395 468 343 L 468 75 Q 468 50 472 41 Q 475 32 484 32 Q 492 32 500 37 Q 507 42 514 47 L 524 30 Q 502 11 470 2 Q 437 -7 401 -7 Q 358 -7 334 4 Q 311 14 302 32 Q 292 49 291 69 Q 270 36 238 14 Q 207 -7 156 -7 M 251 73 Q 262 73 270 76 Q 279 80 288 90 L 288 301 Q 281 288 270 276 Q 258 263 246 250 Q 234 237 224 222 Q 213 207 206 188 Q 200 168 200 142 Q 200 104 214 88 Q 229 73 251 73 M 278 832 Q 309 773 358 716 Q 408 658 465 620 L 457 606 Q 397 617 340 634 Q 284 650 249 666 Q 221 650 175 634 Q 129 617 81 606 L 73 620 Q 129 657 178 714 Q 228 772 260 832"],\u00E4:[531,"M 156 -7 Q 109 -7 79 11 Q 49 29 36 58 Q 22 87 22 119 Q 22 161 41 188 Q 60 214 90 230 Q 121 247 155 258 Q 189 269 220 280 Q 250 290 269 304 Q 288 319 288 342 L 288 431 Q 288 447 282 466 Q 277 485 262 499 Q 247 513 217 513 Q 201 513 186 508 Q 172 504 161 496 Q 196 483 212 460 Q 228 436 228 408 Q 228 368 200 345 Q 172 322 134 322 Q 94 322 72 347 Q 50 372 50 409 Q 50 440 66 462 Q 81 483 112 501 Q 142 518 184 526 Q 226 533 272 533 Q 321 533 363 524 Q 405 514 435 483 Q 456 461 462 428 Q 468 395 468 343 L 468 75 Q 468 50 472 41 Q 475 32 484 32 Q 492 32 500 37 Q 507 42 514 47 L 524 30 Q 502 11 470 2 Q 437 -7 401 -7 Q 358 -7 334 4 Q 311 14 302 32 Q 292 49 291 69 Q 270 36 238 14 Q 207 -7 156 -7 M 251 73 Q 262 73 270 76 Q 279 80 288 90 L 288 301 Q 281 288 270 276 Q 258 263 246 250 Q 234 237 224 222 Q 213 207 206 188 Q 200 168 200 142 Q 200 104 214 88 Q 229 73 251 73 M 389 772 Q 424 772 450 746 Q 476 720 476 685 Q 476 649 450 624 Q 424 598 389 598 Q 353 598 328 624 Q 302 649 302 685 Q 302 720 328 746 Q 353 772 389 772 M 151 772 Q 186 772 212 746 Q 238 720 238 685 Q 238 649 212 624 Q 186 598 151 598 Q 115 598 90 624 Q 64 649 64 685 Q 64 720 90 746 Q 115 772 151 772"],\u00E7:[503,"M 287 533 Q 331 533 365 524 Q 399 515 419 503 Q 446 487 462 460 Q 479 434 479 399 Q 479 358 452 330 Q 425 302 383 302 Q 339 302 315 327 Q 291 352 291 392 Q 291 430 316 456 Q 340 483 373 492 Q 366 497 356 500 Q 347 504 333 504 Q 297 504 274 482 Q 252 461 240 426 Q 227 391 222 351 Q 217 311 217 273 Q 217 203 236 164 Q 255 125 284 110 Q 313 95 342 95 Q 356 95 376 99 Q 395 103 418 118 Q 441 132 463 162 L 480 156 Q 468 116 442 76 Q 415 37 373 12 Q 331 -14 271 -14 Q 204 -14 150 12 Q 95 38 62 98 Q 30 158 30 259 Q 30 355 64 416 Q 98 476 156 504 Q 215 533 287 533 M 260 0 L 243 -60 Q 261 -52 280 -48 Q 300 -45 322 -45 Q 360 -45 378 -62 Q 396 -78 396 -103 Q 396 -132 376 -151 Q 355 -170 320 -179 Q 284 -188 238 -188 Q 211 -188 188 -184 Q 165 -181 148 -175 L 154 -157 Q 161 -158 174 -160 Q 187 -162 202 -162 Q 217 -162 231 -158 Q 245 -154 254 -146 Q 264 -137 264 -124 Q 264 -99 236 -99 Q 228 -99 219 -100 Q 210 -102 203 -106 L 233 0"],\u00EE:[330,"M 257 530 L 257 93 Q 257 51 270 36 Q 282 21 313 21 L 313 0 Q 293 1 253 2 Q 213 4 171 4 Q 129 4 86 2 Q 43 1 21 0 L 21 21 Q 52 21 64 36 Q 77 51 77 93 L 77 410 Q 77 455 65 476 Q 53 498 21 498 L 21 519 Q 53 516 83 516 Q 133 516 176 520 Q 220 523 257 530 M 177 832 Q 208 773 258 716 Q 307 658 364 620 L 356 606 Q 296 617 240 634 Q 183 650 148 666 Q 120 650 74 634 Q 28 617 -20 606 L -28 620 Q 28 657 78 714 Q 127 772 159 832"],\u00EF:[330,"M 257 530 L 257 93 Q 257 51 270 36 Q 282 21 313 21 L 313 0 Q 293 1 253 2 Q 213 4 171 4 Q 129 4 86 2 Q 43 1 21 0 L 21 21 Q 52 21 64 36 Q 77 51 77 93 L 77 410 Q 77 455 65 476 Q 53 498 21 498 L 21 519 Q 53 516 83 516 Q 133 516 176 520 Q 220 523 257 530 M 288 772 Q 323 772 349 746 Q 375 720 375 685 Q 375 649 349 624 Q 323 598 288 598 Q 252 598 226 624 Q 201 649 201 685 Q 201 720 226 746 Q 252 772 288 772 M 50 772 Q 85 772 111 746 Q 137 720 137 685 Q 137 649 111 624 Q 85 598 50 598 Q 14 598 -12 624 Q -37 649 -37 685 Q -37 720 -12 746 Q 14 772 50 772"],\u00ED:[330,"M 257 530 L 257 93 Q 257 51 270 36 Q 282 21 313 21 L 313 0 Q 293 1 253 2 Q 213 4 171 4 Q 129 4 86 2 Q 43 1 21 0 L 21 21 Q 52 21 64 36 Q 77 51 77 93 L 77 410 Q 77 455 65 476 Q 53 498 21 498 L 21 519 Q 53 516 83 516 Q 133 516 176 520 Q 220 523 257 530 M 279 820 Q 299 804 300 777 Q 300 750 283 729 Q 267 709 244 694 Q 220 680 187 660 Q 154 639 107 599 L 96 608 Q 125 665 136 702 Q 147 740 155 766 Q 163 792 181 812 Q 197 831 226 836 Q 256 840 279 820"],\u00F3:[576,"M 288 533 Q 366 533 424 506 Q 481 480 513 420 Q 545 360 545 259 Q 545 158 513 98 Q 481 38 424 12 Q 366 -14 288 -14 Q 211 -14 153 12 Q 95 38 63 98 Q 31 158 31 259 Q 31 360 63 420 Q 95 480 153 506 Q 211 533 288 533 M 288 513 Q 258 513 238 453 Q 218 393 218 259 Q 218 125 238 66 Q 258 6 288 6 Q 318 6 338 66 Q 358 125 358 259 Q 358 393 338 453 Q 318 513 288 513 M 399 820 Q 419 804 420 777 Q 420 750 403 729 Q 387 709 364 694 Q 340 680 307 660 Q 274 639 227 599 L 216 608 Q 245 665 256 702 Q 267 740 275 766 Q 283 792 301 812 Q 317 831 346 836 Q 376 840 399 820"],\u00F4:[576,"M 288 533 Q 366 533 424 506 Q 481 480 513 420 Q 545 360 545 259 Q 545 158 513 98 Q 481 38 424 12 Q 366 -14 288 -14 Q 211 -14 153 12 Q 95 38 63 98 Q 31 158 31 259 Q 31 360 63 420 Q 95 480 153 506 Q 211 533 288 533 M 288 513 Q 258 513 238 453 Q 218 393 218 259 Q 218 125 238 66 Q 258 6 288 6 Q 318 6 338 66 Q 358 125 358 259 Q 358 393 338 453 Q 318 513 288 513 M 297 832 Q 328 773 378 716 Q 427 658 484 620 L 476 606 Q 416 617 360 634 Q 303 650 268 666 Q 240 650 194 634 Q 148 617 100 606 L 92 620 Q 148 657 198 714 Q 247 772 279 832"],\u00F6:[576,"M 288 533 Q 366 533 424 506 Q 481 480 513 420 Q 545 360 545 259 Q 545 158 513 98 Q 481 38 424 12 Q 366 -14 288 -14 Q 211 -14 153 12 Q 95 38 63 98 Q 31 158 31 259 Q 31 360 63 420 Q 95 480 153 506 Q 211 533 288 533 M 288 513 Q 258 513 238 453 Q 218 393 218 259 Q 218 125 238 66 Q 258 6 288 6 Q 318 6 338 66 Q 358 125 358 259 Q 358 393 338 453 Q 318 513 288 513 M 408 772 Q 443 772 469 746 Q 495 720 495 685 Q 495 649 469 624 Q 443 598 408 598 Q 372 598 346 624 Q 321 649 321 685 Q 321 720 346 746 Q 372 772 408 772 M 170 772 Q 205 772 231 746 Q 257 720 257 685 Q 257 649 231 624 Q 205 598 170 598 Q 134 598 108 624 Q 83 649 83 685 Q 83 720 108 746 Q 134 772 170 772"],\u00FA:[622,"M 548 530 L 548 109 Q 548 64 560 42 Q 573 21 604 21 L 604 0 Q 573 3 542 3 Q 492 3 449 0 Q 406 -3 368 -11 L 368 61 Q 344 21 304 4 Q 263 -14 209 -14 Q 163 -14 136 -2 Q 110 9 96 26 Q 81 44 74 74 Q 67 104 67 155 L 67 410 Q 67 455 55 476 Q 43 498 11 498 L 11 519 Q 43 516 73 516 Q 123 516 166 520 Q 210 523 247 530 L 247 101 Q 247 80 252 66 Q 257 52 268 45 Q 279 38 296 38 Q 315 38 331 47 Q 347 56 358 72 Q 368 89 368 110 L 368 410 Q 368 455 356 476 Q 344 498 312 498 L 312 519 Q 344 516 374 516 Q 424 516 468 520 Q 511 523 548 530 M 406 820 Q 426 804 426 777 Q 427 750 410 729 Q 394 709 370 694 Q 347 680 314 660 Q 281 639 234 599 L 223 608 Q 252 665 263 702 Q 274 740 282 766 Q 290 792 308 812 Q 324 831 354 836 Q 383 840 406 820"],\u00F9:[622,"M 548 530 L 548 109 Q 548 64 560 42 Q 573 21 604 21 L 604 0 Q 573 3 542 3 Q 492 3 449 0 Q 406 -3 368 -11 L 368 61 Q 344 21 304 4 Q 263 -14 209 -14 Q 163 -14 136 -2 Q 110 9 96 26 Q 81 44 74 74 Q 67 104 67 155 L 67 410 Q 67 455 55 476 Q 43 498 11 498 L 11 519 Q 43 516 73 516 Q 123 516 166 520 Q 210 523 247 530 L 247 101 Q 247 80 252 66 Q 257 52 268 45 Q 279 38 296 38 Q 315 38 331 47 Q 347 56 358 72 Q 368 89 368 110 L 368 410 Q 368 455 356 476 Q 344 498 312 498 L 312 519 Q 344 516 374 516 Q 424 516 468 520 Q 511 523 548 530 M 168 820 Q 191 841 220 836 Q 250 830 266 812 Q 284 792 292 766 Q 300 740 312 702 Q 323 665 351 608 L 340 599 Q 293 639 260 660 Q 227 680 204 694 Q 181 709 164 729 Q 147 750 148 776 Q 148 803 168 820"],\u00FB:[622,"M 548 530 L 548 109 Q 548 64 560 42 Q 573 21 604 21 L 604 0 Q 573 3 542 3 Q 492 3 449 0 Q 406 -3 368 -11 L 368 61 Q 344 21 304 4 Q 263 -14 209 -14 Q 163 -14 136 -2 Q 110 9 96 26 Q 81 44 74 74 Q 67 104 67 155 L 67 410 Q 67 455 55 476 Q 43 498 11 498 L 11 519 Q 43 516 73 516 Q 123 516 166 520 Q 210 523 247 530 L 247 101 Q 247 80 252 66 Q 257 52 268 45 Q 279 38 296 38 Q 315 38 331 47 Q 347 56 358 72 Q 368 89 368 110 L 368 410 Q 368 455 356 476 Q 344 498 312 498 L 312 519 Q 344 516 374 516 Q 424 516 468 520 Q 511 523 548 530 M 304 832 Q 335 773 384 716 Q 434 658 491 620 L 483 606 Q 423 617 366 634 Q 310 650 275 666 Q 247 650 201 634 Q 155 617 107 606 L 99 620 Q 155 657 204 714 Q 254 772 286 832"],\u00FC:[622,"M 548 530 L 548 109 Q 548 64 560 42 Q 573 21 604 21 L 604 0 Q 573 3 542 3 Q 492 3 449 0 Q 406 -3 368 -11 L 368 61 Q 344 21 304 4 Q 263 -14 209 -14 Q 163 -14 136 -2 Q 110 9 96 26 Q 81 44 74 74 Q 67 104 67 155 L 67 410 Q 67 455 55 476 Q 43 498 11 498 L 11 519 Q 43 516 73 516 Q 123 516 166 520 Q 210 523 247 530 L 247 101 Q 247 80 252 66 Q 257 52 268 45 Q 279 38 296 38 Q 315 38 331 47 Q 347 56 358 72 Q 368 89 368 110 L 368 410 Q 368 455 356 476 Q 344 498 312 498 L 312 519 Q 344 516 374 516 Q 424 516 468 520 Q 511 523 548 530 M 415 772 Q 450 772 476 746 Q 502 720 502 685 Q 502 649 476 624 Q 450 598 415 598 Q 379 598 354 624 Q 328 649 328 685 Q 328 720 354 746 Q 379 772 415 772 M 177 772 Q 212 772 238 746 Q 264 720 264 685 Q 264 649 238 624 Q 212 598 177 598 Q 141 598 116 624 Q 90 649 90 685 Q 90 720 116 746 Q 141 772 177 772"],\u00F1:[625,"M 416 533 Q 462 533 488 522 Q 515 510 529 493 Q 544 475 551 445 Q 558 415 558 364 L 558 93 Q 558 51 570 36 Q 583 21 614 21 L 614 0 Q 594 1 554 2 Q 513 4 474 4 Q 432 4 392 2 Q 352 1 332 0 L 332 21 Q 358 21 368 36 Q 378 51 378 93 L 378 418 Q 378 439 373 453 Q 368 467 358 474 Q 347 481 329 481 Q 311 481 294 472 Q 278 463 268 446 Q 257 430 257 409 L 257 93 Q 257 51 268 36 Q 278 21 303 21 L 303 0 Q 284 1 247 2 Q 210 4 171 4 Q 129 4 86 2 Q 43 1 21 0 L 21 21 Q 52 21 64 36 Q 77 51 77 93 L 77 410 Q 77 455 65 476 Q 53 498 21 498 L 21 519 Q 53 516 83 516 Q 133 516 176 520 Q 220 523 257 530 L 257 458 Q 281 498 322 516 Q 362 533 416 533 M 243 798 Q 276 798 298 788 Q 321 778 340 765 Q 359 752 378 742 Q 398 732 424 732 Q 445 732 464 744 Q 484 757 501 785 L 515 778 Q 498 691 463 653 Q 428 615 387 615 Q 354 615 331 625 Q 308 635 290 648 Q 271 662 251 672 Q 231 682 205 682 Q 184 682 164 670 Q 145 657 128 628 L 114 635 Q 131 722 166 760 Q 202 798 243 798"]}}};var yi={pesta:{f:"titan",lh:1.1,kap:.72,W:15.2,H:7.7,maks:3.6,ex:{depth:.06,bevelThickness:.15,bevelSize:.075,bevelOffset:-.05,bevelSegments:7,curveSegments:7}},studio:{f:"mont",lh:1.02,kap:.7,besar:1,W:15,H:7.2,maks:3.2,ex:{depth:.34,bevelThickness:.022,bevelSize:.016,bevelOffset:-.008,bevelSegments:3,curveSegments:7}},emas:{f:"play",lh:1.16,kap:.71,W:14.6,H:7.3,maks:3,ex:{depth:.16,bevelThickness:.045,bevelSize:.022,bevelOffset:-.008,bevelSegments:4,curveSegments:8}}},_u=["#ffc928","#ff5c93","#2fc8e4","#7fdc52","#ff8a3c"],hr={};function Nf(i,t){let e=i+t;if(e in hr)return hr[e];let n=cr[yi[i].f].g[t];if(!n||!n[1])return hr[e]=null;let s=new Zs,r=n[1].split(" "),a=0,o=()=>+r[a++]/1e3;for(;a<r.length;){let d=r[a++];d==="M"?s.moveTo(o(),o()):d==="L"?s.lineTo(o(),o()):d==="Q"?s.quadraticCurveTo(o(),o(),o(),o()):d==="C"&&s.bezierCurveTo(o(),o(),o(),o(),o(),o())}let l=new Bs(s.toShapes(),Object.assign({bevelEnabled:!0},yi[i].ex));l.computeBoundingBox();let c=l.boundingBox,h=(c.min.x+c.max.x)/2;return l.translate(-h,-.35,-(c.min.z+c.max.z)/2),l.userData.cx=h,hr[e]=l}var Uf=(i,t)=>{let e=cr[yi[i].f];return[...t].reduce((n,s)=>n+(e.g[s]?e.g[s][0]:e.s)/1e3,0)};function Ff(i,t){let e=yi[i],n=cr[e.f].s/1e3,s=t.map(o=>(e.besar?o.toUpperCase():o).split(/\s+/).filter(Boolean).map(l=>({t:l,w:Uf(i,l)}))).filter(o=>o.length),r=new Set;s.forEach(o=>{for(let l=0;l<o.length;l++){let c=-n;for(let h=l;h<o.length;h++)c+=o[h].w+n,r.add(c)}});let a=null;return[...r].forEach(o=>{let l=[];for(let d of s){let u=[],f=-n;for(let g of d){if(g.w>o+1e-6)return;f+n+g.w>o+1e-6&&(l.push({k:u,w:f}),u=[],f=-n),u.push(g),f+=n+g.w}l.push({k:u,w:f})}let c=Math.min(e.W/o,e.H/(l.length*e.lh),e.maks),h=c-l.length*.002;(!a||h>a.skor)&&(a={skor:h,f:c,r:l})}),a&&Object.assign(a,{sp:n,lh:e.lh})}var Of=i=>i<=0?0:1-Math.exp(-6*i)*Math.cos(9.5*i),xu=i=>(i=Math.min(1,Math.max(0,i)),1-Math.pow(1-i,3)),zn=i=>{let t=Math.sin(i*127.1+11.7)*43758.5453;return t-Math.floor(t)},Mu={kata:[0,-1.2,0,0,0,0,0],ketuk:[0,0,3,0,0,0,0],kabut:[0,0,-4,0,.5,0,0],miring:[0,-1.5,0,-1.4,0,0,0],jatuh:[0,7,0,.7,0,.5,1],pantul:[0,-6,0,0,0,0,1],balik:[0,0,0,0,-2.6,0,.3],putar:[0,0,-2,0,0,4.6,0],terbang:[0,0,11,.4,.4,0,.4]},ur=class{constructor(t,e,n){this.r=t,this.j=yi[e]?e:"pesta",this.p=n,this.s=new li,this.c=new Pe(30,16/9,.1,80),this.jarak=5/Math.tan(Math.PI/12),this.grup=[],this.t=0,this.bpm=90;let s=new ts(t);this.s.environment=s.fromScene(new yo,.04).texture,s.dispose(),this.siapkan()}siapkan(){let t=this.s,e=this.j,n=this.p[0];this.bahan={},this.latar=[],this.warnai(this.p,!0);let s=new me(new Fn(34,20),new zs({opacity:e==="emas"?.5:.34}));s.position.z=-1.5,s.receiveShadow=!0,t.add(s);let r=new Ys("#fff6e6",e==="emas"?2.6:3);r.position.set(-7,9,9),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-11,right:11,top:8,bottom:-8,near:1,far:30}),r.shadow.radius=5,r.shadow.bias=-6e-4,r.shadow.normalBias=.03,t.add(r),this.k=r,t.add(new Vs("#ffffff",n,e==="emas"?.25:.55)),t.environmentIntensity=e==="emas"?2.1:e==="pesta"?.42:.34,e==="pesta"&&this.konfeti(),e==="emas"&&this.debu()}gambarLatar(t){let e=this.j,n=new Dt(t),s=document.createElement("canvas");s.width=512,s.height=288;let r=s.getContext("2d"),a={};n.getHSL(a);let o=(h,d=0)=>"#"+new Dt().setHSL(a.h,Math.min(1,a.s+d),Math.min(.97,Math.max(0,a.l+h))).getHexString(),l=r.createRadialGradient(256,e==="emas"?60:120,10,256,150,340);if(e==="emas")l.addColorStop(0,o(.06)),l.addColorStop(.55,o(-a.l*.55)),l.addColorStop(1,o(-a.l*.85));else{let h=a.l>.8;l.addColorStop(0,o(h?.04:.13)),l.addColorStop(.6,o(.01)),l.addColorStop(1,o(-a.l*(h?.1:.38)))}r.fillStyle=l,r.fillRect(0,0,512,288);let c=new ui(s);return c.colorSpace=Ue,c}warnai(t,e){if(!e&&t[0]===this.p[0])return;this.p=t;let n=this.j,[s,,r,a]=t,o=new me(new Fn(34,19.2),new ci({map:this.gambarLatar(s),toneMapped:!1,transparent:!0,opacity:e?1:0,depthWrite:!1}));o.position.z=-3,o.renderOrder=-100+(this.no=(this.no||0)+1)%50,o.mulai=this.t,this.s.add(o),this.latar.push(o);let l=n==="studio"?s:"s";if(!this.bahan[l])if(n==="pesta")this.bahan[l]=_u.map(c=>{let h=new pi({color:c,roughness:.38,clearcoat:1,clearcoatRoughness:.08,emissive:c,emissiveIntensity:.1});return[h,h]});else if(n==="studio"){let c=(h,d)=>[new ln({color:h,roughness:.55,emissive:h,emissiveIntensity:.1}),new ln({color:d,roughness:.5,emissive:d,emissiveIntensity:.08})];this.bahan[l]=[c(r,new Dt(a).multiplyScalar(.82).getStyle()),c(a,new Dt(a).lerp(new Dt(s),.55).multiplyScalar(.75).getStyle())]}else this.bahan[l]=[[new pi({color:"#ffdc8c",metalness:1,roughness:.24,clearcoat:.5,emissive:"#a5650c",emissiveIntensity:.42}),new pi({color:"#c98a2b",metalness:1,roughness:.32})]];this.mt=this.bahan[l]}konfeti(){let e=new hi(new vn(.16,.24,.02),new ln({roughness:.5}),80),n=new Dt;for(let s=0;s<80;s++)e.setColorAt(s,n.set(_u[s%5]));this.s.add(e),this.kf=e,this.o=new Le}debu(){let e=new Float32Array(660);for(let c=0;c<220;c++)e[c*3]=(zn(c)-.5)*24,e[c*3+1]=(zn(c+500)-.5)*14,e[c*3+2]=-1.4+zn(c+900)*4;let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,"rgba(255,240,200,1)"),r.addColorStop(.25,"rgba(255,214,130,.55)"),r.addColorStop(1,"rgba(255,200,90,0)"),s.fillStyle=r,s.fillRect(0,0,64,64);let a=new $e;a.setAttribute("position",new Ve(e,3)),this.db=new As(a,new Vi({map:new ui(n),size:.17,transparent:!0,depthWrite:!1,blending:Ji,opacity:.8})),this.s.add(this.db);let o=document.createElement("canvas");o.width=64,o.height=256;let l=o.getContext("2d");for(let c=0;c<64;c++){let h=Math.pow(Math.sin(c/63*Math.PI),2),d=l.createLinearGradient(0,0,0,256);d.addColorStop(0,`rgba(255,220,150,${h*.5})`),d.addColorStop(1,"rgba(255,220,150,0)"),l.fillStyle=d,l.fillRect(c,0,1,256)}this.sr=[0,1,2,3,4].map(c=>{let h=new me(new Fn(2.6,17),new ci({map:new ui(o),transparent:!0,blending:Ji,depthWrite:!1,opacity:.4}));return h.geometry.translate(0,-8.5,0),h.position.set((c-2)*3.4,7.5,-2.4+c*.05),this.s.add(h),h})}tulis(t,e={}){e.pal&&this.warnai(e.pal),this.bpm=e.bpm||90;let n=Math.min(3,Math.max(.3,+e.kec||1));this.grup.forEach(M=>{M.keluar||(M.keluar=this.t)});let s=Ff(this.j,t);if(!s)return;let r=new Pn,a=[],o=cr[yi[this.j].f],l=s.r.length,c=s.r.reduce((M,p)=>M+p.k.length,0),h=0,d=0;s.r.forEach((M,p)=>{let Q=-M.w/2*s.f,b=((l-1)/2-p)*s.lh*s.f;M.k.forEach(T=>{let S=h++;[...T.t].forEach((E,L)=>{let m=(o.g[E]?o.g[E][0]:o.s)/1e3*s.f,v=Nf(this.j,E);if(v){let I=new me(v,this.mt[(this.j==="studio"?l>1?p%2:S%2:S)%this.mt.length]);I.castShadow=!0,I.receiveShadow=this.j!=="emas";let w={m:I,x:Q+v.userData.cx*s.f,y:b,f:s.f,no:S,q:L,b:p,i:d++};a.push(w),r.add(I)}Q+=m}),Q+=s.sp*s.f})});let u=M=>e.urut==="semua"?0:e.urut==="baris"?M.b*3:e.urut==="acak"?Math.floor(zn(M.no+3)*c):M.no,f=Math.max(...a.map(u),1),g=Math.min(.13,.85/f);a.forEach(M=>{M.tn=(.1+u(M)*g+M.q*.022)*n}),r.H=a,r.mulai=this.t,r.dari=Mu[e.animasi]||Mu.kata,r.kec=n,this.s.add(r),this.grup.push(r)}gambar(t){this.t=t;let e=this.j,n=60/this.bpm,s=t/n;this.grup=this.grup.filter(l=>{let c=l.keluar?(t-l.keluar)/(.55*l.kec):0;if(c>=1.25)return this.s.remove(l),!1;for(let h of l.H){let d=t-l.mulai-h.tn,u=Of(d/l.kec),f=1-u,g=l.dari,M=h.m,p=h.i%2?1:-1,Q=Math.max(1e-4,xu(d/(.28*l.kec)))*(1+f*.25*(d>0)),b=h.x+g[0]*f,T=h.y+g[1]*f*(g[6]===1?.55+zn(h.i)*.6:1),S=g[2]*f,E=g[3]*f,L=g[4]*f,m=g[5]*f*(g[6]?p:1);if(d>.6){let v=Math.min(1,(d-.6)/1.2);if(e==="pesta"){let I=Math.pow(Math.max(0,Math.sin((s/2-h.i*.045)*Math.PI)),6);T+=I*.2*h.f*v*.7,m+=Math.sin(t*1.7+h.i*.8)*.035*v,L+=Math.sin(t*1.1+h.no)*.1*v}else if(e==="studio"){L+=Math.sin(s*Math.PI/4-h.x*.16)*.2*v;let I=Math.pow(1-s%1,4)*(Math.floor(s)%2===h.b%2?1:0);S+=I*.35*v}else L+=Math.sin(t*.5+h.x*.1)*.09*v}if(c>0){let v=Math.max(0,c-zn(h.i+40)*.25),I=v*v;e==="emas"?(S-=I*5,T+=I*.8,Q*=Math.max(1e-4,1-v)):e==="studio"?(T-=I*13,E-=I*2,m+=I*p):(T+=v*2.4-I*10,b+=h.x*.12*v,m+=p*v*2.6,Q*=Math.max(1e-4,1-I*.75))}M.position.set(b,T,S),M.rotation.set(E,L,m),M.scale.setScalar(h.f*Q),M.visible=d>0}return!0});let r=e==="emas"?Math.sin(t*.17)*.11:Math.sin(t*.33)*.1,a=e==="studio"?.07+Math.sin(t*.21)*.05:Math.sin(t*.27)*.04,o=this.jarak*(e==="emas"?1.02+Math.sin(t*.13)*.025:1.02);this.c.position.set(Math.sin(r)*o,Math.sin(a)*o,Math.cos(r)*Math.cos(a)*o),this.c.lookAt(0,0,0);for(let l of this.latar)l.quaternion.copy(this.c.quaternion),l.material.opacity=Math.max(l.material.opacity,xu((t-l.mulai)/.7));for(;this.latar.length>1&&this.latar[1].material.opacity>=.999;){let l=this.latar.shift();this.s.remove(l),l.material.map.dispose(),l.material.dispose(),l.geometry.dispose()}if(this.kf){let l=this.o;for(let c=0;c<this.kf.count;c++){let h=zn(c),d=zn(c+77),u=.5+h*.7;l.position.set((d-.5)*22+Math.sin(t*.8+c)*.4,6.5-(t*u+h*13)%13,-1.2+zn(c+200)*.7),l.rotation.set(t*(1+h*2)+c,t*(1+d*2),c),l.updateMatrix(),this.kf.setMatrixAt(c,l.matrix)}this.kf.instanceMatrix.needsUpdate=!0}e==="emas"&&(this.s.environmentRotation.set(0,t*.22,Math.sin(t*.2)*.3),this.db.rotation.y=Math.sin(t*.07)*.15,this.db.position.y=Math.sin(t*.12)*.6,this.sr.forEach((l,c)=>{l.rotation.z=(c-2)*-.13+Math.sin(t*.16+c*1.7)*.16,l.material.opacity=.24+Math.sin(t*.3+c*2.1)*.14})),this.r.render(this.s,this.c)}buang(){this.s.traverse(t=>{t.geometry&&!Object.values(hr).includes(t.geometry)&&t.geometry.dispose(),t.material&&[].concat(t.material).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.s.environment&&this.s.environment.dispose()}};function tc(i,t,e,n){let s=new xo({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!n});return s.setPixelRatio(1),s.setSize(t,e,!1),s.shadowMap.enabled=!0,s.shadowMap.type=mi,s.toneMapping=Js,s}var So=!1,vi=null,Ke=null,ss={},Bf=Object.keys(yi);function zf(i,t,e){if(So)return!1;let n=document.createElement("canvas");n.className="c3";let s,r=Math.min(1920,Math.round(i.clientWidth||innerWidth)),a=(i.clientHeight||innerHeight)/(i.clientWidth||innerWidth);try{s=tc(n,r,Math.round(r*a))}catch{return So=!0,!1}i.append(n);let o=new ur(s,t,e),l=vi={p:o,kotak:i};o.c.aspect=1/a,o.c.updateProjectionMatrix();let h=performance.now(),d=h,u=0,f=h,g=M=>{if(!n.isConnected&&M-h>1500){o.buang(),s.dispose(),s.forceContextLoss(),vi===l&&(vi=null);return}if(o.gambar(o.t+Math.min(.05,(M-d)/1e3)),d=M,u++,M-f>1200){let p=u*1e3/(M-f);u=0,f=M,p<34&&r>720&&M-h>2500&&(r=Math.max(720,Math.round(r*.75)),s.setSize(r,Math.round(r*a),!1))}requestAnimationFrame(g)};return requestAnimationFrame(g),!0}var kf=i=>{vi&&(vi.p.bpm=i)},Gf=(i,t)=>{vi&&vi.p.tulis(i,t)};function Vf(i,t,e,n=480){let s=[i,t[0],e.join("|"),n].join("~");if(ss[s])return ss[s];if(So)return"";try{Ke=Ke||{r:tc(document.createElement("canvas"),480,270,!0),p:{}},Ke.r.setSize(n,Math.round(n*9/16),!1);let r=i+t[0],a=Object.keys(Ke.p);!Ke.p[r]&&a.length>3&&(Ke.p[a[0]].buang(),delete Ke.p[a[0]]);let o=Ke.p[r]=Ke.p[r]||new ur(Ke.r,i,t);return o.grup.forEach(l=>o.s.remove(l)),o.grup=[],o.t=0,o.tulis(e,{bpm:60}),o.gambar(8.2),Object.keys(ss).length>160&&Object.keys(ss).slice(0,80).forEach(l=>delete ss[l]),ss[s]=Ke.r.domElement.toDataURL("image/jpeg",.86)}catch{return Ke||(So=!0),""}}return Cu(Hf);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
