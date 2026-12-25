(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xf="172",Vm=0,ad=1,Gm=2,e0=1,t0=2,Vs=3,_s=0,li=1,Ti=2,mr=0,Co=1,Ha=2,cd=3,ld=4,Wm=5,Cr=100,Xm=101,qm=102,Ym=103,jm=104,$m=200,Km=201,Zm=202,Jm=203,Wu=204,Xu=205,Qm=206,eg=207,tg=208,ng=209,ig=210,sg=211,rg=212,og=213,ag=214,qu=0,Yu=1,ju=2,Uo=3,$u=4,Ku=5,Zu=6,Ju=7,n0=0,cg=1,lg=2,gr=0,ug=1,fg=2,hg=3,dg=4,pg=5,mg=6,gg=7,Qu="attached",xg="detached",i0=300,Fo=301,ko=302,ef=303,tf=304,xl=306,bs=1e3,dr=1001,hl=1002,ui=1003,s0=1004,Ia=1005,vi=1006,il=1007,Ws=1008,Ms=1009,r0=1010,o0=1011,Va=1012,qf=1013,Nr=1014,es=1015,qo=1016,Yf=1017,jf=1018,zo=1020,a0=35902,c0=1021,l0=1022,Bi=1023,u0=1024,f0=1025,Po=1026,Oo=1027,vl=1028,$f=1029,h0=1030,Kf=1031,Zf=1033,sl=33776,rl=33777,ol=33778,al=33779,nf=35840,sf=35841,rf=35842,of=35843,af=36196,cf=37492,lf=37496,uf=37808,ff=37809,hf=37810,df=37811,pf=37812,mf=37813,gf=37814,xf=37815,vf=37816,yf=37817,_f=37818,bf=37819,Mf=37820,wf=37821,cl=36492,Sf=36494,Ef=36495,d0=36283,Tf=36284,Af=36285,Rf=36286,Ga=2300,Wa=2301,Zl=2302,ud=2400,fd=2401,hd=2402,vg=2500,yg=0,p0=1,Cf=2,_g=3200,bg=3201,m0=0,Mg=1,hr="",En="srgb",fi="srgb-linear",dl="linear",dn="srgb",Qr=7680,dd=519,wg=512,Sg=513,Eg=514,g0=515,Tg=516,Ag=517,Rg=518,Cg=519,Pf=35044,Pg=35048,pd="300 es",Xs=2e3,pl=2001;class Yo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let md=1234567;const Ua=Math.PI/180,Bo=180/Math.PI;function Hi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[s&255]+Jn[s>>8&255]+Jn[s>>16&255]+Jn[s>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function kt(s,e,t){return Math.max(e,Math.min(t,s))}function Jf(s,e){return(s%e+e)%e}function Lg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ig(s,e,t){return s!==e?(t-s)/(e-s):0}function Fa(s,e,t){return(1-t)*s+t*e}function Dg(s,e,t,n){return Fa(s,e,1-Math.exp(-t*n))}function Ng(s,e=1){return e-Math.abs(Jf(s,e*2)-e)}function Ug(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Fg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function kg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function zg(s,e){return s+Math.random()*(e-s)}function Og(s){return s*(.5-Math.random())}function Bg(s){s!==void 0&&(md=s);let e=md+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hg(s){return s*Ua}function Vg(s){return s*Bo}function Gg(s){return(s&s-1)===0&&s!==0}function Wg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qg(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),h=o((e-n)/2),m=r((n-e)/2),x=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*f,c*h,a*l);break;case"YZY":s.set(c*h,a*u,c*f,a*l);break;case"ZXZ":s.set(c*f,c*h,a*u,a*l);break;case"XZX":s.set(a*u,c*x,c*m,a*l);break;case"YXY":s.set(c*m,a*u,c*x,a*l);break;case"ZYZ":s.set(c*x,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ti={DEG2RAD:Ua,RAD2DEG:Bo,generateUUID:Hi,clamp:kt,euclideanModulo:Jf,mapLinear:Lg,inverseLerp:Ig,lerp:Fa,damp:Dg,pingpong:Ng,smoothstep:Ug,smootherstep:Fg,randInt:kg,randFloat:zg,randFloatSpread:Og,seededRandom:Bg,degToRad:Hg,radToDeg:Vg,isPowerOfTwo:Gg,ceilPowerOfTwo:Wg,floorPowerOfTwo:Xg,setQuaternionFromProperEuler:qg,normalize:ln,denormalize:Qi};class et{constructor(e=0,t=0){et.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Dt{constructor(e,t,n,i,r,o,a,c,l){Dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],m=n[5],x=n[8],_=i[0],g=i[3],p=i[6],S=i[1],y=i[4],v=i[7],C=i[2],w=i[5],E=i[8];return r[0]=o*_+a*S+c*C,r[3]=o*g+a*y+c*w,r[6]=o*p+a*v+c*E,r[1]=l*_+u*S+f*C,r[4]=l*g+u*y+f*w,r[7]=l*p+u*v+f*E,r[2]=h*_+m*S+x*C,r[5]=h*g+m*y+x*w,r[8]=h*p+m*v+x*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,m=l*r-o*c,x=t*f+n*h+i*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=f*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=h*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=m*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Jl=new Dt;function x0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Yg(){const s=Xa("canvas");return s.style.display="block",s}const gd={};function So(s){s in gd||(gd[s]=!0,console.warn(s))}function jg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function $g(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Kg(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const xd=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){const s={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dn&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dn&&(i.r=Lo(i.r),i.g=Lo(i.g),i.b=Lo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hr?dl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[fi]:{primaries:e,whitePoint:n,transfer:dl,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:dn,toXYZ:xd,fromXYZ:vd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),s}const Zt=Zg();function qs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let eo;class Jg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{eo===void 0&&(eo=Xa("canvas")),eo.width=e.width,eo.height=e.height;const n=eo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=eo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=qs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qs(t[n]/255)*255):t[n]=qs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qg=0;class v0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ql(i[o].image)):r.push(Ql(i[o]))}else r=Ql(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ql(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let e1=0;class Sn extends Yo{constructor(e=Sn.DEFAULT_IMAGE,t=Sn.DEFAULT_MAPPING,n=dr,i=dr,r=vi,o=Ws,a=Bi,c=Ms,l=Sn.DEFAULT_ANISOTROPY,u=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Hi(),this.name="",this.source=new v0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==i0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bs:e.x=e.x-Math.floor(e.x);break;case dr:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bs:e.y=e.y-Math.floor(e.y);break;case dr:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=i0;Sn.DEFAULT_ANISOTROPY=1;class Yt{constructor(e=0,t=0,n=0,i=1){Yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],m=c[5],x=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,v=(m+1)/2,C=(p+1)/2,w=(u+h)/4,E=(f+_)/4,P=(x+g)/4;return y>v&&y>C?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=E/n):v>C?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=P/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=E/r,i=P/r),this.set(n,i,r,t),this}let S=Math.sqrt((g-x)*(g-x)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(f-_)/S,this.z=(h-u)/S,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this.w=kt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this.w=kt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class t1 extends Yo{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new v0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class vr extends t1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class y0 extends Sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ui,this.minFilter=ui,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class n1 extends Sn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=ui,this.minFilter=ui,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ws{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],f=n[i+3];const h=r[o+0],m=r[o+1],x=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=m,e[t+2]=x,e[t+3]=_;return}if(f!==_||c!==h||l!==m||u!==x){let g=1-a;const p=c*h+l*m+u*x+f*_,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const C=Math.sqrt(y),w=Math.atan2(C,p*S);g=Math.sin(g*w)/C,a=Math.sin(a*w)/C}const v=a*S;if(c=c*g+h*v,l=l*g+m*v,u=u*g+x*v,f=f*g+_*v,g===1-a){const C=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=C,l*=C,u*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],f=r[o],h=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*f+c*m-l*h,e[t+1]=c*x+u*h+l*f-a*m,e[t+2]=l*x+u*m+a*h-c*f,e[t+3]=u*x-a*f-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),f=a(r/2),h=c(n/2),m=c(i/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"YXZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"ZXY":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"ZYX":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"YZX":this._x=h*u*f+l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f-h*m*x;break;case"XZY":this._x=h*u*f-l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f+h*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(u-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=i*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=i+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=kt(this.x,e.x,t.x),this.y=kt(this.y,e.y,t.y),this.z=kt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=kt(this.x,e,t),this.y=kt(this.y,e,t),this.z=kt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(kt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eu=new O,yd=new ws;class Un{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bc.copy(n.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),Mc.subVectors(this.max,da),to.subVectors(e.a,da),no.subVectors(e.b,da),io.subVectors(e.c,da),tr.subVectors(no,to),nr.subVectors(io,no),_r.subVectors(to,io);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-_r.z,_r.y,tr.z,0,-tr.x,nr.z,0,-nr.x,_r.z,0,-_r.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-_r.y,_r.x,0];return!tu(t,to,no,io,Mc)||(t=[1,0,0,0,1,0,0,0,1],!tu(t,to,no,io,Mc))?!1:(wc.crossVectors(tr,nr),t=[wc.x,wc.y,wc.z],tu(t,to,no,io,Mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Fs=[new O,new O,new O,new O,new O,new O,new O,new O],ji=new O,bc=new Un,to=new O,no=new O,io=new O,tr=new O,nr=new O,_r=new O,da=new O,Mc=new O,wc=new O,br=new O;function tu(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){br.fromArray(s,r);const a=i.x*Math.abs(br.x)+i.y*Math.abs(br.y)+i.z*Math.abs(br.z),c=e.dot(br),l=t.dot(br),u=n.dot(br);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const i1=new Un,pa=new O,nu=new O;class ns{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):i1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);const t=pa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(pa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(nu)),this.expandByPoint(pa.copy(e.center).sub(nu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ks=new O,iu=new O,Sc=new O,ir=new O,su=new O,Ec=new O,ru=new O;class Ur{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ks.copy(this.origin).addScaledVector(this.direction,t),ks.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){iu.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),ir.copy(this.origin).sub(iu);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Sc),a=ir.dot(this.direction),c=-ir.dot(Sc),l=ir.lengthSq(),u=Math.abs(1-o*o);let f,h,m,x;if(u>0)if(f=o*c-a,h=o*a-c,x=r*u,f>=0)if(h>=-x)if(h<=x){const _=1/u;f*=_,h*=_,m=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(iu).addScaledVector(Sc,h),m}intersectSphere(e,t){ks.subVectors(e.center,this.origin);const n=ks.dot(this.direction),i=ks.dot(ks)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ks)!==null}intersectTriangle(e,t,n,i,r){su.subVectors(t,e),Ec.subVectors(n,e),ru.crossVectors(su,Ec);let o=this.direction.dot(ru),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ir.subVectors(this.origin,e);const c=a*this.direction.dot(Ec.crossVectors(ir,Ec));if(c<0)return null;const l=a*this.direction.dot(su.cross(ir));if(l<0||c+l>o)return null;const u=-a*ir.dot(ru);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,n,i,r,o,a,c,l,u,f,h,m,x,_,g){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,_,g)}set(e,t,n,i,r,o,a,c,l,u,f,h,m,x,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=m,p[7]=x,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/so.setFromMatrixColumn(e,0).length(),r=1/so.setFromMatrixColumn(e,1).length(),o=1/so.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=o*u,m=o*f,x=a*u,_=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+x*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){const h=c*u,m=c*f,x=l*u,_=l*f;t[0]=h+_*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){const h=c*u,m=c*f,x=l*u,_=l*f;t[0]=h-_*a,t[4]=-o*f,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const h=o*u,m=o*f,x=a*u,_=a*f;t[0]=c*u,t[4]=x*l-m,t[8]=h*l+_,t[1]=c*f,t[5]=_*l+h,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const h=o*c,m=o*l,x=a*c,_=a*l;t[0]=c*u,t[4]=_-h*f,t[8]=x*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*f+x,t[10]=h-_*f}else if(e.order==="XZY"){const h=o*c,m=o*l,x=a*c,_=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+_,t[5]=o*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=a*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s1,e,r1)}lookAt(e,t,n){const i=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),sr.crossVectors(n,wi),sr.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),sr.crossVectors(n,wi)),sr.normalize(),Tc.crossVectors(wi,sr),i[0]=sr.x,i[4]=Tc.x,i[8]=wi.x,i[1]=sr.y,i[5]=Tc.y,i[9]=wi.y,i[2]=sr.z,i[6]=Tc.z,i[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],m=n[13],x=n[2],_=n[6],g=n[10],p=n[14],S=n[3],y=n[7],v=n[11],C=n[15],w=i[0],E=i[4],P=i[8],R=i[12],A=i[1],z=i[5],N=i[9],k=i[13],H=i[2],q=i[6],X=i[10],$=i[14],Y=i[3],oe=i[7],de=i[11],pe=i[15];return r[0]=o*w+a*A+c*H+l*Y,r[4]=o*E+a*z+c*q+l*oe,r[8]=o*P+a*N+c*X+l*de,r[12]=o*R+a*k+c*$+l*pe,r[1]=u*w+f*A+h*H+m*Y,r[5]=u*E+f*z+h*q+m*oe,r[9]=u*P+f*N+h*X+m*de,r[13]=u*R+f*k+h*$+m*pe,r[2]=x*w+_*A+g*H+p*Y,r[6]=x*E+_*z+g*q+p*oe,r[10]=x*P+_*N+g*X+p*de,r[14]=x*R+_*k+g*$+p*pe,r[3]=S*w+y*A+v*H+C*Y,r[7]=S*E+y*z+v*q+C*oe,r[11]=S*P+y*N+v*X+C*de,r[15]=S*R+y*k+v*$+C*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],m=e[14],x=e[3],_=e[7],g=e[11],p=e[15];return x*(+r*c*f-i*l*f-r*a*h+n*l*h+i*a*m-n*c*m)+_*(+t*c*m-t*l*h+r*o*h-i*o*m+i*l*u-r*c*u)+g*(+t*l*f-t*a*m-r*o*f+n*o*m+r*a*u-n*l*u)+p*(-i*a*u-t*c*f+t*a*h+i*o*f-n*o*h+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],m=e[11],x=e[12],_=e[13],g=e[14],p=e[15],S=f*g*l-_*h*l+_*c*m-a*g*m-f*c*p+a*h*p,y=x*h*l-u*g*l-x*c*m+o*g*m+u*c*p-o*h*p,v=u*_*l-x*f*l+x*a*m-o*_*m-u*a*p+o*f*p,C=x*f*c-u*_*c-x*a*h+o*_*h+u*a*g-o*f*g,w=t*S+n*y+i*v+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=S*E,e[1]=(_*h*r-f*g*r-_*i*m+n*g*m+f*i*p-n*h*p)*E,e[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*p+n*c*p)*E,e[3]=(f*c*r-a*h*r-f*i*l+n*h*l+a*i*m-n*c*m)*E,e[4]=y*E,e[5]=(u*g*r-x*h*r+x*i*m-t*g*m-u*i*p+t*h*p)*E,e[6]=(x*c*r-o*g*r-x*i*l+t*g*l+o*i*p-t*c*p)*E,e[7]=(o*h*r-u*c*r+u*i*l-t*h*l-o*i*m+t*c*m)*E,e[8]=v*E,e[9]=(x*f*r-u*_*r-x*n*m+t*_*m+u*n*p-t*f*p)*E,e[10]=(o*_*r-x*a*r+x*n*l-t*_*l-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*m-t*a*m)*E,e[12]=C*E,e[13]=(u*_*i-x*f*i+x*n*h-t*_*h-u*n*g+t*f*g)*E,e[14]=(x*a*i-o*_*i-x*n*c+t*_*c+o*n*g-t*a*g)*E,e[15]=(o*f*i-u*a*i+u*n*c-t*f*c-o*n*h+t*a*h)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,m=r*u,x=r*f,_=o*u,g=o*f,p=a*f,S=c*l,y=c*u,v=c*f,C=n.x,w=n.y,E=n.z;return i[0]=(1-(_+p))*C,i[1]=(m+v)*C,i[2]=(x-y)*C,i[3]=0,i[4]=(m-v)*w,i[5]=(1-(h+p))*w,i[6]=(g+S)*w,i[7]=0,i[8]=(x+y)*E,i[9]=(g-S)*E,i[10]=(1-(h+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=so.set(i[0],i[1],i[2]).length();const o=so.set(i[4],i[5],i[6]).length(),a=so.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$i.copy(this);const l=1/r,u=1/o,f=1/a;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=u,$i.elements[5]*=u,$i.elements[6]*=u,$i.elements[8]*=f,$i.elements[9]*=f,$i.elements[10]*=f,t.setFromRotationMatrix($i),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Xs){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i);let m,x;if(a===Xs)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===pl)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Xs){const c=this.elements,l=1/(t-e),u=1/(n-i),f=1/(o-r),h=(t+e)*l,m=(n+i)*u;let x,_;if(a===Xs)x=(o+r)*f,_=-2*f;else if(a===pl)x=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const so=new O,$i=new yt,s1=new O(0,0,0),r1=new O(1,1,1),sr=new O,Tc=new O,wi=new O,_d=new yt,bd=new ws;class ts{constructor(e=0,t=0,n=0,i=ts.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],f=i[2],h=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ts.DEFAULT_ORDER="XYZ";class Qf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let o1=0;const Md=new O,ro=new ws,zs=new yt,Ac=new O,ma=new O,a1=new O,c1=new ws,wd=new O(1,0,0),Sd=new O(0,1,0),Ed=new O(0,0,1),Td={type:"added"},l1={type:"removed"},oo={type:"childadded",child:null},ou={type:"childremoved",child:null};class fn extends Yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new O,t=new ts,n=new ws,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yt},normalMatrix:{value:new Dt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.multiply(ro),this}rotateOnWorldAxis(e,t){return ro.setFromAxisAngle(e,t),this.quaternion.premultiply(ro),this}rotateX(e){return this.rotateOnAxis(wd,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(Ed,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wd,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(Ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ac.copy(e):Ac.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(ma,Ac,this.up):zs.lookAt(Ac,ma,this.up),this.quaternion.setFromRotationMatrix(zs),i&&(zs.extractRotation(i.matrixWorld),ro.setFromRotationMatrix(zs),this.quaternion.premultiply(ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l1),ou.child=e,this.dispatchEvent(ou),ou.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,a1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,c1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}fn.DEFAULT_UP=new O(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ki=new O,Os=new O,au=new O,Bs=new O,ao=new O,co=new O,Ad=new O,cu=new O,lu=new O,uu=new O,fu=new Yt,hu=new Yt,du=new Yt;class Ai{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ki.subVectors(e,t),i.cross(Ki);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ki.subVectors(i,t),Os.subVectors(n,t),au.subVectors(e,t);const o=Ki.dot(Ki),a=Ki.dot(Os),c=Ki.dot(au),l=Os.dot(Os),u=Os.dot(au),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Bs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bs.x),c.addScaledVector(o,Bs.y),c.addScaledVector(a,Bs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return fu.setScalar(0),hu.setScalar(0),du.setScalar(0),fu.fromBufferAttribute(e,t),hu.fromBufferAttribute(e,n),du.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(e,t,n,i){return Ki.subVectors(n,t),Os.subVectors(e,t),Ki.cross(Os).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Os.subVectors(this.a,this.b),Ki.cross(Os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ai.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Ai.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ao.subVectors(i,n),co.subVectors(r,n),cu.subVectors(e,n);const c=ao.dot(cu),l=co.dot(cu);if(c<=0&&l<=0)return t.copy(n);lu.subVectors(e,i);const u=ao.dot(lu),f=co.dot(lu);if(u>=0&&f<=u)return t.copy(i);const h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ao,o);uu.subVectors(e,r);const m=ao.dot(uu),x=co.dot(uu);if(x>=0&&m<=x)return t.copy(r);const _=m*l-c*x;if(_<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(co,a);const g=u*x-m*f;if(g<=0&&f-u>=0&&m-x>=0)return Ad.subVectors(r,i),a=(f-u)/(f-u+(m-x)),t.copy(i).addScaledVector(Ad,a);const p=1/(g+_+h);return o=_*p,a=h*p,t.copy(n).addScaledVector(ao,o).addScaledVector(co,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Rc={h:0,s:0,l:0};function pu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Zt.workingColorSpace){if(e=Jf(e,1),t=kt(t,0,1),n=kt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=pu(o,r,e+1/3),this.g=pu(o,r,e),this.b=pu(o,r,e-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){const n=_0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}copyLinearToSRGB(e){return this.r=Lo(e.r),this.g=Lo(e.g),this.b=Lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return Zt.fromWorkingColorSpace(Qn.copy(this),e),Math.round(kt(Qn.r*255,0,255))*65536+Math.round(kt(Qn.g*255,0,255))*256+Math.round(kt(Qn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Qn.copy(this),t);const n=Qn.r,i=Qn.g,r=Qn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=En){Zt.fromWorkingColorSpace(Qn.copy(this),e);const t=Qn.r,n=Qn.g,i=Qn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(Rc);const n=Fa(rr.h,Rc.h,t),i=Fa(rr.s,Rc.s,t),r=Fa(rr.l,Rc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qn=new xt;xt.NAMES=_0;let u1=0;class Vi extends Yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Co,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=Xu,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qr,this.stencilZFail=Qr,this.stencilZPass=Qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Co&&(n.blending=this.blending),this.side!==_s&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wu&&(n.blendSrc=this.blendSrc),this.blendDst!==Xu&&(n.blendDst=this.blendDst),this.blendEquation!==Cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Uo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tn extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=n0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nn=new O,Cc=new et;class pn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pf,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXY(t,Cc.x,Cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix3(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pf&&(e.usage=this.usage),e}}class b0 extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class M0 extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class jt extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let f1=0;const Ui=new yt,mu=new fn,lo=new O,Si=new Un,ga=new Un,Wn=new O;class sn extends Yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(x0(e)?M0:b0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,n){return Ui.makeTranslation(e,t,n),this.applyMatrix4(Ui),this}scale(e,t,n){return Ui.makeScale(e,t,n),this.applyMatrix4(Ui),this}lookAt(e){return mu.lookAt(e),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Wn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Wn),Wn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Wn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(Wn.addVectors(Si.min,ga.min),Si.expandByPoint(Wn),Wn.addVectors(Si.max,ga.max),Si.expandByPoint(Wn)):(Si.expandByPoint(ga.min),Si.expandByPoint(ga.max))}Si.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Wn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Wn.fromBufferAttribute(a,l),c&&(lo.fromBufferAttribute(e,l),Wn.add(lo)),i=Math.max(i,n.distanceToSquared(Wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new O,c[P]=new O;const l=new O,u=new O,f=new O,h=new et,m=new et,x=new et,_=new O,g=new O;function p(P,R,A){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),h.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),u.sub(l),f.sub(l),m.sub(h),x.sub(h);const z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(z),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(z),a[P].add(_),a[R].add(_),a[A].add(_),c[P].add(g),c[R].add(g),c[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,R=S.length;P<R;++P){const A=S[P],z=A.start,N=A.count;for(let k=z,H=z+N;k<H;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const y=new O,v=new O,C=new O,w=new O;function E(P){C.fromBufferAttribute(i,P),w.copy(C);const R=a[P];y.copy(R),y.sub(C.multiplyScalar(C.dot(R))).normalize(),v.crossVectors(w,R);const z=v.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,z)}for(let P=0,R=S.length;P<R;++P){const A=S[P],z=A.start,N=A.count;for(let k=z,H=z+N;k<H;k+=3)E(e.getX(k+0)),E(e.getX(k+1)),E(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);const i=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,f=new O;if(e)for(let h=0,m=e.count;h<m;h+=3){const x=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);i.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(i,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wn.fromBufferAttribute(e,t),Wn.normalize(),e.setXYZ(t,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u);let m=0,x=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let p=0;p<u;p++)h[x++]=l[m++]}return new pn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){const m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rd=new yt,Mr=new Ur,Pc=new ns,Cd=new O,Lc=new O,Ic=new O,Dc=new O,gu=new O,Nc=new O,Pd=new O,Uc=new O;class lt extends fn{constructor(e=new sn,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Nc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(gu.fromBufferAttribute(f,e),o?Nc.addScaledVector(gu,u):Nc.addScaledVector(gu.sub(t),u))}t.add(Nc)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),Mr.copy(e.ray).recast(e.near),!(Pc.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Pc,Cd)===null||Mr.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Rd.copy(r).invert(),Mr.copy(e.ray).applyMatrix4(Rd),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=h.length;x<_;x++){const g=h[x],p=o[g.materialIndex],S=Math.max(g.start,m.start),y=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let v=S,C=y;v<C;v+=3){const w=a.getX(v),E=a.getX(v+1),P=a.getX(v+2);i=Fc(this,p,e,n,l,u,f,w,E,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let g=x,p=_;g<p;g+=3){const S=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=Fc(this,o,e,n,l,u,f,S,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,_=h.length;x<_;x++){const g=h[x],p=o[g.materialIndex],S=Math.max(g.start,m.start),y=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let v=S,C=y;v<C;v+=3){const w=v,E=v+1,P=v+2;i=Fc(this,p,e,n,l,u,f,w,E,P),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const x=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=x,p=_;g<p;g+=3){const S=g,y=g+1,v=g+2;i=Fc(this,o,e,n,l,u,f,S,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function h1(s,e,t,n,i,r,o,a){let c;if(e.side===li?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===_s,a),c===null)return null;Uc.copy(a),Uc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Uc);return l<t.near||l>t.far?null:{distance:l,point:Uc.clone(),object:s}}function Fc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Lc),s.getVertexPosition(c,Ic),s.getVertexPosition(l,Dc);const u=h1(s,e,t,n,Lc,Ic,Dc,Pd);if(u){const f=new O;Ai.getBarycoord(Pd,Lc,Ic,Dc,f),i&&(u.uv=Ai.getInterpolatedAttribute(i,a,c,l,f,new et)),r&&(u.uv1=Ai.getInterpolatedAttribute(r,a,c,l,f,new et)),o&&(u.normal=Ai.getInterpolatedAttribute(o,a,c,l,f,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new O,materialIndex:0};Ai.getNormal(Lc,Ic,Dc,h.normal),u.face=h,u.barycoord=f}return u}class js extends sn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],f=[];let h=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,i,o,2),x("x","z","y",1,-1,e,n,-t,i,o,3),x("x","y","z",1,-1,e,t,n,i,r,4),x("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(f,2));function x(_,g,p,S,y,v,C,w,E,P,R){const A=v/E,z=C/P,N=v/2,k=C/2,H=w/2,q=E+1,X=P+1;let $=0,Y=0;const oe=new O;for(let de=0;de<X;de++){const pe=de*z-k;for(let Ue=0;Ue<q;Ue++){const Be=Ue*A-N;oe[_]=Be*S,oe[g]=pe*y,oe[p]=H,l.push(oe.x,oe.y,oe.z),oe[_]=0,oe[g]=0,oe[p]=w>0?1:-1,u.push(oe.x,oe.y,oe.z),f.push(Ue/E),f.push(1-de/P),$+=1}}for(let de=0;de<P;de++)for(let pe=0;pe<E;pe++){const Ue=h+pe+q*de,Be=h+pe+q*(de+1),le=h+(pe+1)+q*(de+1),Me=h+(pe+1)+q*de;c.push(Ue,Be,Me),c.push(Be,le,Me),Y+=6}a.addGroup(m,Y,R),m+=Y,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ho(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ai(s){const e={};for(let t=0;t<s.length;t++){const n=Ho(s[t]);for(const i in n)e[i]=n[i]}return e}function d1(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function w0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}const p1={clone:Ho,merge:ai};var m1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m1,this.fragmentShader=g1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ho(e.uniforms),this.uniformsGroups=d1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class S0 extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Xs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const or=new O,Ld=new et,Id=new et;class Xn extends S0{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,Ld,Id),t.subVectors(Id,Ld)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const uo=-90,fo=1;class x1 extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xn(uo,fo,e,t);i.layers=this.layers,this.add(i);const r=new Xn(uo,fo,e,t);r.layers=this.layers,this.add(r);const o=new Xn(uo,fo,e,t);o.layers=this.layers,this.add(o);const a=new Xn(uo,fo,e,t);a.layers=this.layers,this.add(a);const c=new Xn(uo,fo,e,t);c.layers=this.layers,this.add(c);const l=new Xn(uo,fo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Xs)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class E0 extends Sn{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Fo,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class v1 extends vr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new E0(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:vi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new js(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ho(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:li,blending:mr});r.uniforms.tEquirect.value=t;const o=new lt(i,r),a=t.minFilter;return t.minFilter===Ws&&(t.minFilter=vi),new x1(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class xr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(e),this.near=t,this.far=n}clone(){return new xr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class T0 extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class eh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pf,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ri=new O;class Fr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ln(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ln(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ln(t,this.array),n=ln(n,this.array),i=ln(i,this.array),r=ln(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class A0 extends Vi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ho;const xa=new O,po=new O,mo=new O,go=new et,va=new et,R0=new yt,kc=new O,ya=new O,zc=new O,Dd=new et,xu=new et,Nd=new et;class y1 extends fn{constructor(e=new A0){if(super(),this.isSprite=!0,this.type="Sprite",ho===void 0){ho=new sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new eh(t,5);ho.setIndex([0,1,2,0,2,3]),ho.setAttribute("position",new Fr(n,3,0,!1)),ho.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=ho,this.material=e,this.center=new et(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),po.setFromMatrixScale(this.matrixWorld),R0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&po.multiplyScalar(-mo.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Oc(kc.set(-.5,-.5,0),mo,o,po,i,r),Oc(ya.set(.5,-.5,0),mo,o,po,i,r),Oc(zc.set(.5,.5,0),mo,o,po,i,r),Dd.set(0,0),xu.set(1,0),Nd.set(1,1);let a=e.ray.intersectTriangle(kc,ya,zc,!1,xa);if(a===null&&(Oc(ya.set(-.5,.5,0),mo,o,po,i,r),xu.set(0,1),a=e.ray.intersectTriangle(kc,zc,ya,!1,xa),a===null))return;const c=e.ray.origin.distanceTo(xa);c<e.near||c>e.far||t.push({distance:c,point:xa.clone(),uv:Ai.getInterpolation(xa,kc,ya,zc,Dd,xu,Nd,new et),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Oc(s,e,t,n,i,r){go.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(va.x=r*go.x-i*go.y,va.y=i*go.x+r*go.y):va.copy(go),s.copy(e),s.x+=va.x,s.y+=va.y,s.applyMatrix4(R0)}const Ud=new O,Fd=new Yt,kd=new Yt,_1=new O,zd=new yt,Bc=new O,vu=new ns,Od=new yt,yu=new Ur;class Za extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qu,this.bindMatrix=new yt,this.bindMatrixInverse=new yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bc),this.boundingBox.expandByPoint(Bc)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ns),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Bc),this.boundingSphere.expandByPoint(Bc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vu.copy(this.boundingSphere),vu.applyMatrix4(i),e.ray.intersectsSphere(vu)!==!1&&(Od.copy(i).invert(),yu.copy(e.ray).applyMatrix4(Od),!(this.boundingBox!==null&&yu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Fd.fromBufferAttribute(i.attributes.skinIndex,e),kd.fromBufferAttribute(i.attributes.skinWeight,e),Ud.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=kd.getComponent(r);if(o!==0){const a=Fd.getComponent(r);zd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(_1.copy(Ud).applyMatrix4(zd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class C0 extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class th extends Sn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=ui,u=ui,f,h){super(null,o,a,c,l,u,i,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Bd=new yt,b1=new yt;class nh{constructor(e=[],t=[]){this.uuid=Hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new yt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new yt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:b1;Bd.multiplyMatrices(a,t[r]),Bd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new nh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new th(t,e,e,Bi,es);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new C0),this.bones.push(o),this.boneInverses.push(new yt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Lf extends pn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const xo=new yt,Hd=new yt,Hc=[],Vd=new Un,M1=new yt,_a=new lt,ba=new ns;class Wi extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lf(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,M1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xo),Vd.copy(e.boundingBox).applyMatrix4(xo),this.boundingBox.union(Vd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xo),ba.copy(e.boundingSphere).applyMatrix4(xo),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),e.ray.intersectsSphere(ba)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xo),Hd.multiplyMatrices(n,xo),_a.matrixWorld=Hd,_a.raycast(e,Hc);for(let o=0,a=Hc.length;o<a;o++){const c=Hc[o];c.instanceId=r,c.object=this,t.push(c)}Hc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new th(new Float32Array(i*this.count),i,this.count,vl,es));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const _u=new O,w1=new O,S1=new Dt;class lr{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=_u.subVectors(n,t).cross(w1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(_u),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||S1.getNormalMatrix(e),i=this.coplanarPoint(_u).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wr=new ns,Vc=new O;class yl{constructor(e=new lr,t=new lr,n=new lr,i=new lr,r=new lr,o=new lr){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xs){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],f=i[6],h=i[7],m=i[8],x=i[9],_=i[10],g=i[11],p=i[12],S=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-r,h-l,g-m,v-p).normalize(),n[1].setComponents(c+r,h+l,g+m,v+p).normalize(),n[2].setComponents(c+o,h+u,g+x,v+S).normalize(),n[3].setComponents(c-o,h-u,g-x,v-S).normalize(),n[4].setComponents(c-a,h-f,g-_,v-y).normalize(),t===Xs)n[5].setComponents(c+a,h+f,g+_,v+y).normalize();else if(t===pl)n[5].setComponents(a,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){return wr.center.set(0,0,0),wr.radius=.7071067811865476,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Vc.x=i.normal.x>0?e.max.x:e.min.x,Vc.y=i.normal.y>0?e.max.y:e.min.y,Vc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _l extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ml=new O,gl=new O,Gd=new yt,Ma=new Ur,Gc=new ns,bu=new O,Wd=new O;class ih extends fn{constructor(e=new sn,t=new _l){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ml.fromBufferAttribute(t,i-1),gl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(i),Gc.radius+=r,e.ray.intersectsSphere(Gc)===!1)return;Gd.copy(i).invert(),Ma.copy(e.ray).applyMatrix4(Gd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=m,g=x-1;_<g;_+=l){const p=u.getX(_),S=u.getX(_+1),y=Wc(this,e,Ma,c,p,S);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(x-1),g=u.getX(m),p=Wc(this,e,Ma,c,_,g);p&&t.push(p)}}else{const m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let _=m,g=x-1;_<g;_+=l){const p=Wc(this,e,Ma,c,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=Wc(this,e,Ma,c,x-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wc(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(ml.fromBufferAttribute(o,i),gl.fromBufferAttribute(o,r),t.distanceSqToSegment(ml,gl,bu,Wd)>n)return;bu.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(bu);if(!(c<e.near||c>e.far))return{distance:c,point:Wd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Xd=new O,qd=new O;class sh extends ih{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Xd.fromBufferAttribute(t,i),qd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xd.distanceTo(qd);e.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class E1 extends ih{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class P0 extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yd=new yt,If=new Ur,Xc=new ns,qc=new O;class rh extends fn{constructor(e=new sn,t=new P0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(i),Xc.radius+=r,e.ray.intersectsSphere(Xc)===!1)return;Yd.copy(i).invert(),If.copy(e.ray).applyMatrix4(Yd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=h,_=m;x<_;x++){const g=l.getX(x);qc.fromBufferAttribute(f,g),jd(qc,g,c,i,e,t,this)}}else{const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=h,_=m;x<_;x++)qc.fromBufferAttribute(f,x),jd(qc,x,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function jd(s,e,t,n,i,r,o){const a=If.distanceSqToPoint(s);if(a<t){const c=new O;If.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class tt extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Df extends Sn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class L0 extends Sn{constructor(e,t,n,i,r,o,a,c,l,u=Po){if(u!==Po&&u!==Oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Po&&(n=Nr),n===void 0&&u===Oo&&(n=zo),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:ui,this.minFilter=c!==void 0?c:ui,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ss{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],h=n[i+1]-u,m=(o-u)/h;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new et:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new O,i=[],r=[],o=[],a=new O,c=new yt;for(let m=0;m<=e;m++){const x=m/e;i[m]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(kt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(kt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],m*x)),o[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class oh extends Ss{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new et){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,m=l-this.aY;c=h*u-m*f+this.aX,l=h*f+m*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class T1 extends oh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ah(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,m*=u,i(o,a,h,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Yc=new O,Mu=new ah,wu=new ah,Su=new ah;class A1 extends Ss{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Yc.subVectors(i[0],i[1]).add(i[0]),l=Yc);const f=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Yc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Yc),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(u),m);_<1e-4&&(_=1),x<1e-4&&(x=_),g<1e-4&&(g=_),Mu.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,_,g),wu.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,_,g),Su.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,_,g)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),wu.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Su.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Mu.calc(c),wu.calc(c),Su.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $d(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function R1(s,e){const t=1-s;return t*t*e}function C1(s,e){return 2*(1-s)*s*e}function P1(s,e){return s*s*e}function ka(s,e,t,n){return R1(s,e)+C1(s,t)+P1(s,n)}function L1(s,e){const t=1-s;return t*t*t*e}function I1(s,e){const t=1-s;return 3*t*t*s*e}function D1(s,e){return 3*(1-s)*s*s*e}function N1(s,e){return s*s*s*e}function za(s,e,t,n,i){return L1(s,e)+I1(s,t)+D1(s,n)+N1(s,i)}class I0 extends Ss{constructor(e=new et,t=new et,n=new et,i=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new et){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(za(e,i.x,r.x,o.x,a.x),za(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class U1 extends Ss{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(za(e,i.x,r.x,o.x,a.x),za(e,i.y,r.y,o.y,a.y),za(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class D0 extends Ss{constructor(e=new et,t=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new et){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new et){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class F1 extends Ss{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class N0 extends Ss{constructor(e=new et,t=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new et){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ka(e,i.x,r.x,o.x),ka(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class k1 extends Ss{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ka(e,i.x,r.x,o.x),ka(e,i.y,r.y,o.y),ka(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class U0 extends Ss{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new et){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set($d(a,c.x,l.x,u.x,f.x),$d(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new et().fromArray(i))}return this}}var Nf=Object.freeze({__proto__:null,ArcCurve:T1,CatmullRomCurve3:A1,CubicBezierCurve:I0,CubicBezierCurve3:U1,EllipseCurve:oh,LineCurve:D0,LineCurve3:F1,QuadraticBezierCurve:N0,QuadraticBezierCurve3:k1,SplineCurve:U0});class z1 extends Ss{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nf[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Nf[i.type]().fromJSON(i))}return this}}class Kd extends z1{constructor(e){super(),this.type="Path",this.currentPoint=new et,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new D0(this.currentPoint.clone(),new et(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new N0(this.currentPoint.clone(),new et(e,t),new et(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new I0(this.currentPoint.clone(),new et(e,t),new et(n,i),new et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new U0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new oh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ch extends sn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new O,u=new et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ch(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Gi extends sn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],f=[],h=[],m=[];let x=0;const _=[],g=n/2;let p=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(m,2));function S(){const v=new O,C=new O;let w=0;const E=(t-e)/n;for(let P=0;P<=r;P++){const R=[],A=P/r,z=A*(t-e)+e;for(let N=0;N<=i;N++){const k=N/i,H=k*c+a,q=Math.sin(H),X=Math.cos(H);C.x=z*q,C.y=-A*n+g,C.z=z*X,f.push(C.x,C.y,C.z),v.set(q,E,X).normalize(),h.push(v.x,v.y,v.z),m.push(k,1-A),R.push(x++)}_.push(R)}for(let P=0;P<i;P++)for(let R=0;R<r;R++){const A=_[R][P],z=_[R+1][P],N=_[R+1][P+1],k=_[R][P+1];(e>0||R!==0)&&(u.push(A,z,k),w+=3),(t>0||R!==r-1)&&(u.push(z,N,k),w+=3)}l.addGroup(p,w,0),p+=w}function y(v){const C=x,w=new et,E=new O;let P=0;const R=v===!0?e:t,A=v===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,g*A,0),h.push(0,A,0),m.push(.5,.5),x++;const z=x;for(let N=0;N<=i;N++){const H=N/i*c+a,q=Math.cos(H),X=Math.sin(H);E.x=R*X,E.y=g*A,E.z=R*q,f.push(E.x,E.y,E.z),h.push(0,A,0),w.x=q*.5+.5,w.y=X*.5*A+.5,m.push(w.x,w.y),x++}for(let N=0;N<i;N++){const k=C+N,H=z+N;v===!0?u.push(H,H+1,k):u.push(H+1,H,k),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bl extends Gi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new bl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ml extends sn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new O,v=new O,C=new O;for(let w=0;w<t.length;w+=3)m(t[w+0],y),m(t[w+1],v),m(t[w+2],C),c(y,v,C,S)}function c(S,y,v,C){const w=C+1,E=[];for(let P=0;P<=w;P++){E[P]=[];const R=S.clone().lerp(v,P/w),A=y.clone().lerp(v,P/w),z=w-P;for(let N=0;N<=z;N++)N===0&&P===w?E[P][N]=R:E[P][N]=R.clone().lerp(A,N/z)}for(let P=0;P<w;P++)for(let R=0;R<2*(w-P)-1;R++){const A=Math.floor(R/2);R%2===0?(h(E[P][A+1]),h(E[P+1][A]),h(E[P][A])):(h(E[P][A+1]),h(E[P+1][A+1]),h(E[P+1][A]))}}function l(S){const y=new O;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(S),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){const S=new O;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const v=g(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;o.push(v,1-C)}x(),f()}function f(){for(let S=0;S<o.length;S+=6){const y=o[S+0],v=o[S+2],C=o[S+4],w=Math.max(y,v,C),E=Math.min(y,v,C);w>.9&&E<.1&&(y<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function m(S,y){const v=S*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function x(){const S=new O,y=new O,v=new O,C=new O,w=new et,E=new et,P=new et;for(let R=0,A=0;R<r.length;R+=9,A+=6){S.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),w.set(o[A+0],o[A+1]),E.set(o[A+2],o[A+3]),P.set(o[A+4],o[A+5]),C.copy(S).add(y).add(v).divideScalar(3);const z=g(C);_(w,A+0,S,z),_(E,A+2,y,z),_(P,A+4,v,z)}}function _(S,y,v,C){C<0&&S.x===1&&(o[y]=S.x-1),v.x===0&&v.z===0&&(o[y]=C/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.vertices,e.indices,e.radius,e.details)}}class wl extends Kd{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Kd().fromJSON(i))}return this}}const O1={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=F0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,f,h,m;if(n&&(r=W1(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let x=t;x<i;x+=t)f=s[x],h=s[x+1],f<a&&(a=f),h<c&&(c=h),f>l&&(l=f),h>u&&(u=h);m=Math.max(l-a,u-c),m=m!==0?32767/m:0}return qa(r,o,t,a,c,m,0),o}};function F0(s,e,t,n,i){let r,o;if(i===tx(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Zd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Zd(r,s[r],s[r+1],o);return o&&Sl(o,o.next)&&(ja(o),o=o.next),o}function kr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Sl(t,t.next)||wn(t.prev,t,t.next)===0)){if(ja(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qa(s,e,t,n,i,r,o){if(!s)return;!o&&r&&$1(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?H1(s,n,i,r):B1(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),ja(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=V1(kr(s),e,t),qa(s,e,t,n,i,r,2)):o===2&&G1(s,e,t,n,i,r):qa(kr(s),e,t,n,i,r,1);break}}}function B1(s){const e=s.prev,t=s,n=s.next;if(wn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,h=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=m&&Eo(i,a,r,c,o,l,x.x,x.y)&&wn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function H1(s,e,t,n){const i=s.prev,r=s,o=s.next;if(wn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,f=r.y,h=o.y,m=a<c?a<l?a:l:c<l?c:l,x=u<f?u<h?u:h:f<h?f:h,_=a>c?a>l?a:l:c>l?c:l,g=u>f?u>h?u:h:f>h?f:h,p=Uf(m,x,e,t,n),S=Uf(_,g,e,t,n);let y=s.prevZ,v=s.nextZ;for(;y&&y.z>=p&&v&&v.z<=S;){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=g&&y!==i&&y!==o&&Eo(a,u,c,f,l,h,y.x,y.y)&&wn(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=m&&v.x<=_&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&Eo(a,u,c,f,l,h,v.x,v.y)&&wn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=m&&y.x<=_&&y.y>=x&&y.y<=g&&y!==i&&y!==o&&Eo(a,u,c,f,l,h,y.x,y.y)&&wn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=S;){if(v.x>=m&&v.x<=_&&v.y>=x&&v.y<=g&&v!==i&&v!==o&&Eo(a,u,c,f,l,h,v.x,v.y)&&wn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function V1(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Sl(i,r)&&k0(i,n,n.next,r)&&Ya(i,r)&&Ya(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ja(n),ja(n.next),n=s=r),n=n.next}while(n!==s);return kr(n)}function G1(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&J1(o,a)){let c=z0(o,a);o=kr(o,o.next),c=kr(c,c.next),qa(o,e,t,n,i,r,0),qa(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function W1(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=F0(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Z1(l));for(i.sort(X1),r=0;r<i.length;r++)t=q1(i[r],t);return t}function X1(s,e){return s.x-e.x}function q1(s,e){const t=Y1(s,e);if(!t)return e;const n=z0(t,s);return kr(n,n.next),kr(t,t.next)}function Y1(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const h=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=r&&h>n&&(n=h,i=t.x<t.next.x?t:t.next,h===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,f;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Eo(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),Ya(t,s)&&(f<u||f===u&&(t.x>i.x||t.x===i.x&&j1(i,t)))&&(i=t,u=f)),t=t.next;while(t!==a);return i}function j1(s,e){return wn(s.prev,s,e.prev)<0&&wn(e.next,s,s.next)<0}function $1(s,e,t,n){let i=s;do i.z===0&&(i.z=Uf(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,K1(i)}function K1(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Uf(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Z1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Eo(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function J1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Q1(s,e)&&(Ya(s,e)&&Ya(e,s)&&ex(s,e)&&(wn(s.prev,s,e.prev)||wn(s,e.prev,e))||Sl(s,e)&&wn(s.prev,s,s.next)>0&&wn(e.prev,e,e.next)>0)}function wn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Sl(s,e){return s.x===e.x&&s.y===e.y}function k0(s,e,t,n){const i=$c(wn(s,e,t)),r=$c(wn(s,e,n)),o=$c(wn(t,n,s)),a=$c(wn(t,n,e));return!!(i!==r&&o!==a||i===0&&jc(s,t,e)||r===0&&jc(s,n,e)||o===0&&jc(t,s,n)||a===0&&jc(t,e,n))}function jc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function $c(s){return s>0?1:s<0?-1:0}function Q1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&k0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ya(s,e){return wn(s.prev,s,s.next)<0?wn(s,e,s.next)>=0&&wn(s,s.prev,e)>=0:wn(s,e,s.prev)<0||wn(s,s.next,e)<0}function ex(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function z0(s,e){const t=new Ff(s.i,s.x,s.y),n=new Ff(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Zd(s,e,t,n){const i=new Ff(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ja(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ff(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function tx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Oa{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Oa.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Jd(e),Qd(n,e);let o=e.length;t.forEach(Jd);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Qd(n,t[c]);const a=O1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Jd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Qd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Ja extends sn{constructor(e=new wl([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new jt(i,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:nx;let y,v=!1,C,w,E,P;p&&(y=p.getSpacedPoints(u),v=!0,h=!1,C=p.computeFrenetFrames(u,!1),w=new O,E=new O,P=new O),h||(g=0,m=0,x=0,_=0);const R=a.extractPoints(l);let A=R.shape;const z=R.holes;if(!Oa.isClockWise(A)){A=A.reverse();for(let ge=0,M=z.length;ge<M;ge++){const V=z[ge];Oa.isClockWise(V)&&(z[ge]=V.reverse())}}const k=Oa.triangulateShape(A,z),H=A;for(let ge=0,M=z.length;ge<M;ge++){const V=z[ge];A=A.concat(V)}function q(ge,M,V){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(M,V)}const X=A.length,$=k.length;function Y(ge,M,V){let ve,ce,Fe;const Se=ge.x-M.x,Ke=ge.y-M.y,ae=V.x-ge.x,U=V.y-ge.y,I=Se*Se+Ke*Ke,Z=Se*U-Ke*ae;if(Math.abs(Z)>Number.EPSILON){const me=Math.sqrt(I),Re=Math.sqrt(ae*ae+U*U),we=M.x-Ke/me,je=M.y+Se/me,ze=V.x-U/Re,be=V.y+ae/Re,Ge=((ze-we)*U-(be-je)*ae)/(Se*U-Ke*ae);ve=we+Se*Ge-ge.x,ce=je+Ke*Ge-ge.y;const K=ve*ve+ce*ce;if(K<=2)return new et(ve,ce);Fe=Math.sqrt(K/2)}else{let me=!1;Se>Number.EPSILON?ae>Number.EPSILON&&(me=!0):Se<-Number.EPSILON?ae<-Number.EPSILON&&(me=!0):Math.sign(Ke)===Math.sign(U)&&(me=!0),me?(ve=-Ke,ce=Se,Fe=Math.sqrt(I)):(ve=Se,ce=Ke,Fe=Math.sqrt(I/2))}return new et(ve/Fe,ce/Fe)}const oe=[];for(let ge=0,M=H.length,V=M-1,ve=ge+1;ge<M;ge++,V++,ve++)V===M&&(V=0),ve===M&&(ve=0),oe[ge]=Y(H[ge],H[V],H[ve]);const de=[];let pe,Ue=oe.concat();for(let ge=0,M=z.length;ge<M;ge++){const V=z[ge];pe=[];for(let ve=0,ce=V.length,Fe=ce-1,Se=ve+1;ve<ce;ve++,Fe++,Se++)Fe===ce&&(Fe=0),Se===ce&&(Se=0),pe[ve]=Y(V[ve],V[Fe],V[Se]);de.push(pe),Ue=Ue.concat(pe)}for(let ge=0;ge<g;ge++){const M=ge/g,V=m*Math.cos(M*Math.PI/2),ve=x*Math.sin(M*Math.PI/2)+_;for(let ce=0,Fe=H.length;ce<Fe;ce++){const Se=q(H[ce],oe[ce],ve);re(Se.x,Se.y,-V)}for(let ce=0,Fe=z.length;ce<Fe;ce++){const Se=z[ce];pe=de[ce];for(let Ke=0,ae=Se.length;Ke<ae;Ke++){const U=q(Se[Ke],pe[Ke],ve);re(U.x,U.y,-V)}}}const Be=x+_;for(let ge=0;ge<X;ge++){const M=h?q(A[ge],Ue[ge],Be):A[ge];v?(E.copy(C.normals[0]).multiplyScalar(M.x),w.copy(C.binormals[0]).multiplyScalar(M.y),P.copy(y[0]).add(E).add(w),re(P.x,P.y,P.z)):re(M.x,M.y,0)}for(let ge=1;ge<=u;ge++)for(let M=0;M<X;M++){const V=h?q(A[M],Ue[M],Be):A[M];v?(E.copy(C.normals[ge]).multiplyScalar(V.x),w.copy(C.binormals[ge]).multiplyScalar(V.y),P.copy(y[ge]).add(E).add(w),re(P.x,P.y,P.z)):re(V.x,V.y,f/u*ge)}for(let ge=g-1;ge>=0;ge--){const M=ge/g,V=m*Math.cos(M*Math.PI/2),ve=x*Math.sin(M*Math.PI/2)+_;for(let ce=0,Fe=H.length;ce<Fe;ce++){const Se=q(H[ce],oe[ce],ve);re(Se.x,Se.y,f+V)}for(let ce=0,Fe=z.length;ce<Fe;ce++){const Se=z[ce];pe=de[ce];for(let Ke=0,ae=Se.length;Ke<ae;Ke++){const U=q(Se[Ke],pe[Ke],ve);v?re(U.x,U.y+y[u-1].y,y[u-1].x+V):re(U.x,U.y,f+V)}}}le(),Me();function le(){const ge=i.length/3;if(h){let M=0,V=X*M;for(let ve=0;ve<$;ve++){const ce=k[ve];b(ce[2]+V,ce[1]+V,ce[0]+V)}M=u+g*2,V=X*M;for(let ve=0;ve<$;ve++){const ce=k[ve];b(ce[0]+V,ce[1]+V,ce[2]+V)}}else{for(let M=0;M<$;M++){const V=k[M];b(V[2],V[1],V[0])}for(let M=0;M<$;M++){const V=k[M];b(V[0]+X*u,V[1]+X*u,V[2]+X*u)}}n.addGroup(ge,i.length/3-ge,0)}function Me(){const ge=i.length/3;let M=0;ee(H,M),M+=H.length;for(let V=0,ve=z.length;V<ve;V++){const ce=z[V];ee(ce,M),M+=ce.length}n.addGroup(ge,i.length/3-ge,1)}function ee(ge,M){let V=ge.length;for(;--V>=0;){const ve=V;let ce=V-1;ce<0&&(ce=ge.length-1);for(let Fe=0,Se=u+g*2;Fe<Se;Fe++){const Ke=X*Fe,ae=X*(Fe+1),U=M+ve+Ke,I=M+ce+Ke,Z=M+ce+ae,me=M+ve+ae;Oe(U,I,Z,me)}}}function re(ge,M,V){c.push(ge),c.push(M),c.push(V)}function b(ge,M,V){D(ge),D(M),D(V);const ve=i.length/3,ce=S.generateTopUV(n,i,ve-3,ve-2,ve-1);Xe(ce[0]),Xe(ce[1]),Xe(ce[2])}function Oe(ge,M,V,ve){D(ge),D(M),D(ve),D(M),D(V),D(ve);const ce=i.length/3,Fe=S.generateSideWallUV(n,i,ce-6,ce-3,ce-2,ce-1);Xe(Fe[0]),Xe(Fe[1]),Xe(Fe[3]),Xe(Fe[1]),Xe(Fe[2]),Xe(Fe[3])}function D(ge){i.push(c[ge*3+0]),i.push(c[ge*3+1]),i.push(c[ge*3+2])}function Xe(ge){r.push(ge.x),r.push(ge.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ix(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Nf[i.type]().fromJSON(i)),new Ja(n,e.options)}}const nx={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new et(r,o),new et(a,c),new et(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[i*3],m=e[i*3+1],x=e[i*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new et(o,1-c),new et(l,1-f),new et(h,1-x),new et(_,1-p)]:[new et(a,1-c),new et(u,1-f),new et(m,1-x),new et(g,1-p)]}};function ix(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class lh extends Ml{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new lh(e.radius,e.detail)}}class Qa extends Ml{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qa(e.radius,e.detail)}}class Ys extends sn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,f=e/a,h=t/c,m=[],x=[],_=[],g=[];for(let p=0;p<u;p++){const S=p*h-o;for(let y=0;y<l;y++){const v=y*f-r;x.push(v,-S,0),_.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const y=S+l*p,v=S+l*(p+1),C=S+1+l*(p+1),w=S+1+l*p;m.push(y,v,w),m.push(v,C,w)}this.setIndex(m),this.setAttribute("position",new jt(x,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.width,e.height,e.widthSegments,e.heightSegments)}}class ec extends sn{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let f=e;const h=(t-e)/i,m=new O,x=new et;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=f*Math.cos(p),m.y=f*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let _=0;_<i;_++){const g=_*(n+1);for(let p=0;p<n;p++){const S=p+g,y=S,v=S+n+1,C=S+n+2,w=S+1;a.push(y,v,w),a.push(v,C,w)}}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ec(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class jo extends sn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],f=new O,h=new O,m=[],x=[],_=[],g=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){const w=C/t;f.x=-e*Math.cos(i+w*r)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(i+w*r)*Math.sin(o+y*a),x.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),g.push(w+v,1-y),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){const y=u[p][S+1],v=u[p][S],C=u[p+1][S],w=u[p+1][S+1];(p!==0||o>0)&&m.push(y,v,w),(p!==n-1||c<Math.PI)&&m.push(v,C,w)}this.setIndex(m),this.setAttribute("position",new jt(x,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Io extends sn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new O,f=new O,h=new O;for(let m=0;m<=n;m++)for(let x=0;x<=i;x++){const _=x/i*r,g=m/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(x/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){const _=(i+1)*m+x-1,g=(i+1)*(m-1)+x-1,p=(i+1)*(m-1)+x,S=(i+1)*m+x;o.push(_,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class On extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=m0,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Es extends On{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class sx extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rx extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Kc(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ox(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ax(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ep(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function O0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class tc{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class cx extends tc{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case fd:r=e,a=2*t-n;break;case hd:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fd:o=e,c=2*n-t;break;case hd:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(i-t),_=x*x,g=_*x,p=-h*g+2*h*_-h*x,S=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*x+1,y=(-1-m)*g+(1.5+m)*_+.5*x,v=m*g-m*_;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+S*o[l+C]+y*o[c+C]+v*o[f+C];return r}}class lx extends tc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}}class ux extends tc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ts{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kc(t,this.TimeBufferType),this.values=Kc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kc(e.times,Array),values:Kc(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ux(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ga:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&ox(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const f=a*n,h=f-n,m=f+n;for(let x=0;x!==n;++x){const _=t[f+x];if(_!==t[h+x]||_!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const f=a*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Ts.prototype.TimeBufferType=Float32Array;Ts.prototype.ValueBufferType=Float32Array;Ts.prototype.DefaultInterpolation=Wa;class $o extends Ts{constructor(e,t,n){super(e,t,n)}}$o.prototype.ValueTypeName="bool";$o.prototype.ValueBufferType=Array;$o.prototype.DefaultInterpolation=Ga;$o.prototype.InterpolantFactoryMethodLinear=void 0;$o.prototype.InterpolantFactoryMethodSmooth=void 0;class B0 extends Ts{}B0.prototype.ValueTypeName="color";class Vo extends Ts{}Vo.prototype.ValueTypeName="number";class fx extends tc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)ws.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Go extends Ts{InterpolantFactoryMethodLinear(e){return new fx(this.times,this.values,this.getValueSize(),e)}}Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;class Ko extends Ts{constructor(e,t,n){super(e,t,n)}}Ko.prototype.ValueTypeName="string";Ko.prototype.ValueBufferType=Array;Ko.prototype.DefaultInterpolation=Ga;Ko.prototype.InterpolantFactoryMethodLinear=void 0;Ko.prototype.InterpolantFactoryMethodSmooth=void 0;class Wo extends Ts{}Wo.prototype.ValueTypeName="vector";class hx{constructor(e="",t=-1,n=[],i=vg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Hi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(px(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ts.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=ax(c);c=ep(c,1,u),l=ep(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Vo(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const f=u[1];let h=i[f];h||(i[f]=h=[]),h.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,h,m,x,_){if(m.length!==0){const g=[],p=[];O0(m,g,p,x),g.length!==0&&_.push(new f(h,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let f=0;f<l.length;f++){const h=l[f].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const m={};let x;for(x=0;x<h.length;x++)if(h[x].morphTargets)for(let _=0;_<h[x].morphTargets.length;_++)m[h[x].morphTargets[_]]=-1;for(const _ in m){const g=[],p=[];for(let S=0;S!==h[x].morphTargets.length;++S){const y=h[x];g.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new Vo(".morphTargetInfluence["+_+"]",g,p))}c=m.length*o}else{const m=".bones["+t[f].name+"]";n(Wo,m+".position",h,"pos",i),n(Go,m+".quaternion",h,"rot",i),n(Wo,m+".scale",h,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function dx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vo;case"vector":case"vector2":case"vector3":case"vector4":return Wo;case"color":return B0;case"quaternion":return Go;case"bool":case"boolean":return $o;case"string":return Ko}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function px(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=dx(s.type);if(s.times===void 0){const t=[],n=[];O0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const pr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class mx{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){const f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){const m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const gx=new mx;class Zo{constructor(e){this.manager=e!==void 0?e:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hs={};class xx extends Error{constructor(e,t){super(e),this.response=t}}class H0 extends Zo{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=pr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hs[e]!==void 0){Hs[e].push({onLoad:t,onProgress:n,onError:i});return}Hs[e]=[],Hs[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Hs[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=h?parseInt(h):0,x=m!==0;let _=0;const g=new ReadableStream({start(p){S();function S(){f.read().then(({done:y,value:v})=>{if(y)p.close();else{_+=v.byteLength;const C=new ProgressEvent("progress",{lengthComputable:x,loaded:_,total:m});for(let w=0,E=u.length;w<E;w++){const P=u[w];P.onProgress&&P.onProgress(C)}p.enqueue(v),S()}},y=>{p.error(y)})}}});return new Response(g)}else throw new xx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),h=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(h);return l.arrayBuffer().then(x=>m.decode(x))}}}).then(l=>{pr.add(e,l);const u=Hs[e];delete Hs[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onLoad&&m.onLoad(l)}}).catch(l=>{const u=Hs[e];if(u===void 0)throw this.manager.itemError(e),l;delete Hs[e];for(let f=0,h=u.length;f<h;f++){const m=u[f];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class vx extends Zo{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=pr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Xa("img");function c(){u(),pr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(f){u(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class uh extends Zo{constructor(e){super(e)}load(e,t,n,i){const r=new Sn,o=new vx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class nc extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $a extends nc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Eu=new yt,tp=new O,np=new O;class fh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yl,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class yx extends fh{constructor(){super(new Xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Bo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class _x extends nc{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new yx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ip=new yt,wa=new O,Tu=new O;class bx extends fh{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),n.position.copy(wa),Tu.copy(n.position),Tu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tu),n.updateMatrixWorld(),i.makeTranslation(-wa.x,-wa.y,-wa.z),ip.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ip)}}class V0 extends nc{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class hh extends S0{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mx extends fh{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zr extends nc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Mx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ba{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class wx extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Sx extends Zo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=pr.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return pr.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),pr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});pr.add(e,c),r.manager.itemStart(e)}}class Ex extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const dh="\\[\\]\\.:\\/",Tx=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Ax="[^"+dh.replace("\\.","")+"]",Rx=/((?:WC+[\/:])*)/.source.replace("WC",ph),Cx=/(WCOD+)?/.source.replace("WCOD",Ax),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Ix=new RegExp("^"+Rx+Cx+Px+Lx+"$"),Dx=["material","materials","bones","map"];class Nx{constructor(e,t,n){const i=n||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class un{constructor(e,t,n){this.path=t,this.parsedPath=n||un.parseTrackName(t),this.node=un.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new un.Composite(e,t,n):new un(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tx,"")}static parseTrackName(e){const t=Ix.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=un.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}un.Composite=Nx;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Ux extends eh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const sp=new yt;class Fx{constructor(e,t,n=0,i=1/0){this.ray=new Ur(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Qf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sp),this}intersectObject(e,t=!0,n=[]){return kf(e,this,n,t),n.sort(rp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)kf(e[i],this,n,t);return n.sort(rp),n}}function rp(s,e){return s.distance-e.distance}function kf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)kf(r[o],e,t,!0)}}function op(s,e,t,n){const i=kx(n);switch(t){case c0:return s*e;case u0:return s*e;case f0:return s*e*2;case vl:return s*e/i.components*i.byteLength;case $f:return s*e/i.components*i.byteLength;case h0:return s*e*2/i.components*i.byteLength;case Kf:return s*e*2/i.components*i.byteLength;case l0:return s*e*3/i.components*i.byteLength;case Bi:return s*e*4/i.components*i.byteLength;case Zf:return s*e*4/i.components*i.byteLength;case sl:case rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ol:case al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sf:case of:return Math.max(s,16)*Math.max(e,8)/4;case nf:case rf:return Math.max(s,8)*Math.max(e,8)/2;case af:case cf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case lf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ff:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case hf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case df:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case pf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case mf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case gf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case vf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case yf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case _f:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case bf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Mf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case wf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case cl:case Sf:case Ef:return Math.ceil(s/4)*Math.ceil(e/4)*16;case d0:case Tf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Af:case Rf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kx(s){switch(s){case Ms:case r0:return{byteLength:1,components:1};case Va:case o0:case qo:return{byteLength:2,components:1};case Yf:case jf:return{byteLength:2,components:4};case Nr:case qf:case es:return{byteLength:4,components:1};case a0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xf);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function G0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function zx(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const u=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,u);else{f.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<f.length;m++){const x=f[h],_=f[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++h,f[h]=_)}f.length=h+1;for(let m=0,x=f.length;m<x;m++){const _=f[m];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jx=`#ifdef USE_IRIDESCENCE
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
#endif`,Qx=`#ifdef USE_BUMPMAP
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,cv=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,lv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,uv=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",gv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Lv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,kv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jv=`#if defined( USE_POINTS_UV )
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
#endif`,$v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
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
#endif`,cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,My=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,wy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Oy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`#include <common>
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
}`,Xy=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qy=`#define DISTANCE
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
}`,Yy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,o_=`#define PHONG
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
}`,a_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,c_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,u_=`#define TOON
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
}`,f_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,h_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,g_=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:Hx,alphamap_pars_fragment:Vx,alphatest_fragment:Gx,alphatest_pars_fragment:Wx,aomap_fragment:Xx,aomap_pars_fragment:qx,batching_pars_vertex:Yx,batching_vertex:jx,begin_vertex:$x,beginnormal_vertex:Kx,bsdfs:Zx,iridescence_fragment:Jx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:ev,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:nv,clipping_planes_vertex:iv,color_fragment:sv,color_pars_fragment:rv,color_pars_vertex:ov,color_vertex:av,common:cv,cube_uv_reflection_fragment:lv,defaultnormal_vertex:uv,displacementmap_pars_vertex:fv,displacementmap_vertex:hv,emissivemap_fragment:dv,emissivemap_pars_fragment:pv,colorspace_fragment:mv,colorspace_pars_fragment:gv,envmap_fragment:xv,envmap_common_pars_fragment:vv,envmap_pars_fragment:yv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Lv,envmap_vertex:bv,fog_vertex:Mv,fog_pars_vertex:wv,fog_fragment:Sv,fog_pars_fragment:Ev,gradientmap_pars_fragment:Tv,lightmap_pars_fragment:Av,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Cv,lights_pars_begin:Pv,lights_toon_fragment:Iv,lights_toon_pars_fragment:Dv,lights_phong_fragment:Nv,lights_phong_pars_fragment:Uv,lights_physical_fragment:Fv,lights_physical_pars_fragment:kv,lights_fragment_begin:zv,lights_fragment_maps:Ov,lights_fragment_end:Bv,logdepthbuf_fragment:Hv,logdepthbuf_pars_fragment:Vv,logdepthbuf_pars_vertex:Gv,logdepthbuf_vertex:Wv,map_fragment:Xv,map_pars_fragment:qv,map_particle_fragment:Yv,map_particle_pars_fragment:jv,metalnessmap_fragment:$v,metalnessmap_pars_fragment:Kv,morphinstance_vertex:Zv,morphcolor_vertex:Jv,morphnormal_vertex:Qv,morphtarget_pars_vertex:ey,morphtarget_vertex:ty,normal_fragment_begin:ny,normal_fragment_maps:iy,normal_pars_fragment:sy,normal_pars_vertex:ry,normal_vertex:oy,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:cy,clearcoat_normal_fragment_maps:ly,clearcoat_pars_fragment:uy,iridescence_pars_fragment:fy,opaque_fragment:hy,packing:dy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:xy,roughnessmap_fragment:vy,roughnessmap_pars_fragment:yy,shadowmap_pars_fragment:_y,shadowmap_pars_vertex:by,shadowmap_vertex:My,shadowmask_pars_fragment:wy,skinbase_vertex:Sy,skinning_pars_vertex:Ey,skinning_vertex:Ty,skinnormal_vertex:Ay,specularmap_fragment:Ry,specularmap_pars_fragment:Cy,tonemapping_fragment:Py,tonemapping_pars_fragment:Ly,transmission_fragment:Iy,transmission_pars_fragment:Dy,uv_pars_fragment:Ny,uv_pars_vertex:Uy,uv_vertex:Fy,worldpos_vertex:ky,background_vert:zy,background_frag:Oy,backgroundCube_vert:By,backgroundCube_frag:Hy,cube_vert:Vy,cube_frag:Gy,depth_vert:Wy,depth_frag:Xy,distanceRGBA_vert:qy,distanceRGBA_frag:Yy,equirect_vert:jy,equirect_frag:$y,linedashed_vert:Ky,linedashed_frag:Zy,meshbasic_vert:Jy,meshbasic_frag:Qy,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:o_,meshphong_frag:a_,meshphysical_vert:c_,meshphysical_frag:l_,meshtoon_vert:u_,meshtoon_frag:f_,points_vert:h_,points_frag:d_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:x_},at={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},ys={basic:{uniforms:ai([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:ai([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new xt(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:ai([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:ai([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:ai([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new xt(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:ai([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:ai([at.points,at.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:ai([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:ai([at.common,at.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:ai([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:ai([at.sprite,at.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:ai([at.common,at.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:ai([at.lights,at.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};ys.physical={uniforms:ai([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const Zc={r:0,b:0,g:0},Sr=new ts,v_=new yt;function y_(s,e,t,n,i,r,o){const a=new xt(0);let c=r===!0?0:1,l,u,f=null,h=0,m=null;function x(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1;const C=x(y);C===null?p(a,c):C&&C.isColor&&(p(C,1),v=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,v){const C=x(v);C&&(C.isCubeTexture||C.mapping===xl)?(u===void 0&&(u=new lt(new js(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ho(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Sr.copy(v.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(v_.makeRotationFromEuler(Sr)),u.material.toneMapped=Zt.getTransfer(C.colorSpace)!==dn,(f!==C||h!==C.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,f=C,h=C.version,m=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new lt(new Ys(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ho(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(C.colorSpace)!==dn,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(f!==C||h!==C.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=C,h=C.version,m=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Zc,w0(s)),n.buffers.color.setClear(Zc.r,Zc.g,Zc.b,v,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:g,dispose:S}}function __(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,o=!1;function a(A,z,N,k,H){let q=!1;const X=f(k,N,z);r!==X&&(r=X,l(r.object)),q=m(A,k,N,H),q&&x(A,k,N,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(A,z,N,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function f(A,z,N){const k=N.wireframe===!0;let H=n[A.id];H===void 0&&(H={},n[A.id]=H);let q=H[z.id];q===void 0&&(q={},H[z.id]=q);let X=q[k];return X===void 0&&(X=h(c()),q[k]=X),X}function h(A){const z=[],N=[],k=[];for(let H=0;H<t;H++)z[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:k,object:A,attributes:{},index:null}}function m(A,z,N,k){const H=r.attributes,q=z.attributes;let X=0;const $=N.getAttributes();for(const Y in $)if($[Y].location>=0){const de=H[Y];let pe=q[Y];if(pe===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(pe=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(pe=A.instanceColor)),de===void 0||de.attribute!==pe||pe&&de.data!==pe.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function x(A,z,N,k){const H={},q=z.attributes;let X=0;const $=N.getAttributes();for(const Y in $)if($[Y].location>=0){let de=q[Y];de===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(de=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(de=A.instanceColor));const pe={};pe.attribute=de,de&&de.data&&(pe.data=de.data),H[Y]=pe,X++}r.attributes=H,r.attributesNum=X,r.index=k}function _(){const A=r.newAttributes;for(let z=0,N=A.length;z<N;z++)A[z]=0}function g(A){p(A,0)}function p(A,z){const N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[A]=1,k[A]===0&&(s.enableVertexAttribArray(A),k[A]=1),H[A]!==z&&(s.vertexAttribDivisor(A,z),H[A]=z)}function S(){const A=r.newAttributes,z=r.enabledAttributes;for(let N=0,k=z.length;N<k;N++)z[N]!==A[N]&&(s.disableVertexAttribArray(N),z[N]=0)}function y(A,z,N,k,H,q,X){X===!0?s.vertexAttribIPointer(A,z,N,H,q):s.vertexAttribPointer(A,z,N,k,H,q)}function v(A,z,N,k){_();const H=k.attributes,q=N.getAttributes(),X=z.defaultAttributeValues;for(const $ in q){const Y=q[$];if(Y.location>=0){let oe=H[$];if(oe===void 0&&($==="instanceMatrix"&&A.instanceMatrix&&(oe=A.instanceMatrix),$==="instanceColor"&&A.instanceColor&&(oe=A.instanceColor)),oe!==void 0){const de=oe.normalized,pe=oe.itemSize,Ue=e.get(oe);if(Ue===void 0)continue;const Be=Ue.buffer,le=Ue.type,Me=Ue.bytesPerElement,ee=le===s.INT||le===s.UNSIGNED_INT||oe.gpuType===qf;if(oe.isInterleavedBufferAttribute){const re=oe.data,b=re.stride,Oe=oe.offset;if(re.isInstancedInterleavedBuffer){for(let D=0;D<Y.locationSize;D++)p(Y.location+D,re.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let D=0;D<Y.locationSize;D++)g(Y.location+D);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let D=0;D<Y.locationSize;D++)y(Y.location+D,pe/Y.locationSize,le,de,b*Me,(Oe+pe/Y.locationSize*D)*Me,ee)}else{if(oe.isInstancedBufferAttribute){for(let re=0;re<Y.locationSize;re++)p(Y.location+re,oe.meshPerAttribute);A.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let re=0;re<Y.locationSize;re++)g(Y.location+re);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let re=0;re<Y.locationSize;re++)y(Y.location+re,pe/Y.locationSize,le,de,pe*Me,pe/Y.locationSize*re*Me,ee)}}else if(X!==void 0){const de=X[$];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(Y.location,de);break;case 3:s.vertexAttrib3fv(Y.location,de);break;case 4:s.vertexAttrib4fv(Y.location,de);break;default:s.vertexAttrib1fv(Y.location,de)}}}}S()}function C(){P();for(const A in n){const z=n[A];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[A]}}function w(A){if(n[A.id]===void 0)return;const z=n[A.id];for(const N in z){const k=z[N];for(const H in k)u(k[H].object),delete k[H];delete z[N]}delete n[A.id]}function E(A){for(const z in n){const N=n[z];if(N[A.id]===void 0)continue;const k=N[A.id];for(const H in k)u(k[H].object),delete k[H];delete N[A.id]}}function P(){R(),o=!0,r!==i&&(r=i,l(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function b_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(s.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=u[x];t.update(m,n,1)}function c(l,u,f,h){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],u[x],h[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_]*h[_];t.update(x,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function M_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Bi&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const P=E===qo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ms&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==es&&!P)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:C,maxSamples:w}}function w_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new lr,a=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||n!==0||i;return i=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){const x=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=s.get(f);if(!i||x===null||x.length===0||r&&!g)r?u(null):l();else{const S=r?0:n,y=S*4;let v=p.clippingState||null;c.value=v,v=u(x,h,y,m);for(let C=0;C!==y;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,m,x){const _=f!==null?f.length:0;let g=null;if(_!==0){if(g=c.value,x!==!0||g===null){const p=m+_*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=m;y!==_;++y,v+=4)o.copy(f[y]).applyMatrix4(S,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function S_(s){let e=new WeakMap;function t(o,a){return a===ef?o.mapping=Fo:a===tf&&(o.mapping=ko),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ef||a===tf)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new v1(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const To=4,ap=[.125,.215,.35,.446,.526,.582],Pr=20,Au=new hh,cp=new xt;let Ru=null,Cu=0,Pu=0,Lu=!1;const Rr=(1+Math.sqrt(5))/2,vo=1/Rr,lp=[new O(-Rr,vo,0),new O(Rr,vo,0),new O(-vo,0,Rr),new O(vo,0,Rr),new O(0,Rr,-vo),new O(0,Rr,vo),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)];class up{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ru,Cu,Pu),this._renderer.xr.enabled=Lu,e.scissorTest=!1,Jc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fo||e.mapping===ko?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ru=this._renderer.getRenderTarget(),Cu=this._renderer.getActiveCubeFace(),Pu=this._renderer.getActiveMipmapLevel(),Lu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:qo,format:Bi,colorSpace:fi,depthBuffer:!1},i=fp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=E_(r)),this._blurMaterial=T_(r,e,t)}return i}_compileMaterial(e){const t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Au)}_sceneToCubeUV(e,t,n,i){const a=new Xn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(cp),u.toneMapping=gr,u.autoClear=!1;const m=new Tn({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),x=new lt(new js,m);let _=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,_=!0):(m.color.copy(cp),_=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const y=this._cubeSize;Jc(i,S*y,p>2?y:0,y,y),u.setRenderTarget(i),_&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=h,u.autoClear=f,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Fo||e.mapping===ko;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hp());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Jc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Au)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lp[(i-r-1)%lp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new lt(this._lodPlanes[i],l),h=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Pr-1),_=r/x,g=isFinite(r)?1+Math.floor(u*_):Pr;g>Pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Pr}`);const p=[];let S=0;for(let E=0;E<Pr;++E){const P=E/_,R=Math.exp(-P*P/2);p.push(R),E===0?S+=R:E<g&&(S+=2*R)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=x,h.mipInt.value=y-n;const v=this._sizeLods[i],C=3*v*(i>y-To?i-y+To:0),w=4*(this._cubeSize-v);Jc(t,C,w,3*v,2*v),c.setRenderTarget(t),c.render(f,Au)}}function E_(s){const e=[],t=[],n=[];let i=s;const r=s-To+1+ap.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-To?c=ap[o-s+To-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,x=6,_=3,g=2,p=1,S=new Float32Array(_*x*m),y=new Float32Array(g*x*m),v=new Float32Array(p*x*m);for(let w=0;w<m;w++){const E=w%3*2/3-1,P=w>2?0:-1,R=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];S.set(R,_*x*w),y.set(h,g*x*w);const A=[w,w,w,w,w,w];v.set(A,p*x*w)}const C=new sn;C.setAttribute("position",new pn(S,_)),C.setAttribute("uv",new pn(y,g)),C.setAttribute("faceIndex",new pn(v,p)),e.push(C),i>To&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fp(s,e,t){const n=new vr(s,e,t);return n.texture.mapping=xl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jc(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function T_(s,e,t){const n=new Float32Array(Pr),i=new O(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function hp(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function dp(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function mh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function A_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ef||c===tf,u=c===Fo||c===ko;if(l||u){let f=e.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new up(s)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&i(m)?(t===null&&(t=new up(s)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function R_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&So("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function C_(s,e,t,n){const i={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",o),delete i[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return i[h.id]===!0||(h.addEventListener("dispose",o),i[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const m in h)e.update(h[m],s.ARRAY_BUFFER)}function l(f){const h=[],m=f.index,x=f.attributes.position;let _=0;if(m!==null){const S=m.array;_=m.version;for(let y=0,v=S.length;y<v;y+=3){const C=S[y+0],w=S[y+1],E=S[y+2];h.push(C,w,w,E,E,C)}}else if(x!==void 0){const S=x.array;_=x.version;for(let y=0,v=S.length/3-1;y<v;y+=3){const C=y+0,w=y+1,E=y+2;h.push(C,w,w,E,E,C)}}else return;const g=new(x0(h)?M0:b0)(h,1);g.version=_;const p=r.get(f);p&&e.remove(p),r.set(f,g)}function u(f){const h=r.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function P_(s,e,t){let n;function i(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,m){s.drawElements(n,m,r,h*o),t.update(m,n,1)}function l(h,m,x){x!==0&&(s.drawElementsInstanced(n,m,r,h*o,x),t.update(m,n,x))}function u(h,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,n,1)}function f(h,m,x,_){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/o,m[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,h,0,_,0,x);let p=0;for(let S=0;S<x;S++)p+=m[S]*_[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function L_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function I_(s,e,t){const n=new WeakMap,i=new Yt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let A=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",A)};var m=A;h!==void 0&&h.texture.dispose();const x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;x===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let C=a.attributes.position.count*v,w=1;C>e.maxTextureSize&&(w=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);const E=new Float32Array(C*w*4*f),P=new y0(E,C,w,f);P.type=es,P.needsUpdate=!0;const R=v*4;for(let z=0;z<f;z++){const N=p[z],k=S[z],H=y[z],q=C*w*4*z;for(let X=0;X<N.count;X++){const $=X*R;x===!0&&(i.fromBufferAttribute(N,X),E[q+$+0]=i.x,E[q+$+1]=i.y,E[q+$+2]=i.z,E[q+$+3]=0),_===!0&&(i.fromBufferAttribute(k,X),E[q+$+4]=i.x,E[q+$+5]=i.y,E[q+$+6]=i.z,E[q+$+7]=0),g===!0&&(i.fromBufferAttribute(H,X),E[q+$+8]=i.x,E[q+$+9]=i.y,E[q+$+10]=i.z,E[q+$+11]=H.itemSize===4?i.w:1)}}h={count:f,texture:P,size:new et(C,w)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let x=0;for(let g=0;g<l.length;g++)x+=l[g];const _=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function D_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,f=e.get(c,u);if(i.get(f)!==l&&(e.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const W0=new Sn,pp=new L0(1,1),X0=new y0,q0=new n1,Y0=new E0,mp=[],gp=[],xp=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function Jo(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=mp[i];if(r===void 0&&(r=new Float32Array(i),mp[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Bn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Hn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function El(s,e){let t=gp[e];t===void 0&&(t=new Int32Array(e),gp[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function N_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function U_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;s.uniform2fv(this.addr,e),Hn(t,e)}}function F_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bn(t,e))return;s.uniform3fv(this.addr,e),Hn(t,e)}}function k_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;s.uniform4fv(this.addr,e),Hn(t,e)}}function z_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Hn(t,e)}else{if(Bn(t,n))return;yp.set(n),s.uniformMatrix2fv(this.addr,!1,yp),Hn(t,n)}}function O_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Hn(t,e)}else{if(Bn(t,n))return;vp.set(n),s.uniformMatrix3fv(this.addr,!1,vp),Hn(t,n)}}function B_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Hn(t,e)}else{if(Bn(t,n))return;xp.set(n),s.uniformMatrix4fv(this.addr,!1,xp),Hn(t,n)}}function H_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function V_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;s.uniform2iv(this.addr,e),Hn(t,e)}}function G_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;s.uniform3iv(this.addr,e),Hn(t,e)}}function W_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;s.uniform4iv(this.addr,e),Hn(t,e)}}function X_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function q_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bn(t,e))return;s.uniform2uiv(this.addr,e),Hn(t,e)}}function Y_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bn(t,e))return;s.uniform3uiv(this.addr,e),Hn(t,e)}}function j_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bn(t,e))return;s.uniform4uiv(this.addr,e),Hn(t,e)}}function $_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(pp.compareFunction=g0,r=pp):r=W0,t.setTexture2D(e||r,i)}function K_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||q0,i)}function Z_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Y0,i)}function J_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||X0,i)}function Q_(s){switch(s){case 5126:return N_;case 35664:return U_;case 35665:return F_;case 35666:return k_;case 35674:return z_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return H_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}function e2(s,e){s.uniform1fv(this.addr,e)}function t2(s,e){const t=Jo(e,this.size,2);s.uniform2fv(this.addr,t)}function n2(s,e){const t=Jo(e,this.size,3);s.uniform3fv(this.addr,t)}function i2(s,e){const t=Jo(e,this.size,4);s.uniform4fv(this.addr,t)}function s2(s,e){const t=Jo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function r2(s,e){const t=Jo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function o2(s,e){const t=Jo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function a2(s,e){s.uniform1iv(this.addr,e)}function c2(s,e){s.uniform2iv(this.addr,e)}function l2(s,e){s.uniform3iv(this.addr,e)}function u2(s,e){s.uniform4iv(this.addr,e)}function f2(s,e){s.uniform1uiv(this.addr,e)}function h2(s,e){s.uniform2uiv(this.addr,e)}function d2(s,e){s.uniform3uiv(this.addr,e)}function p2(s,e){s.uniform4uiv(this.addr,e)}function m2(s,e,t){const n=this.cache,i=e.length,r=El(t,i);Bn(n,r)||(s.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||W0,r[o])}function g2(s,e,t){const n=this.cache,i=e.length,r=El(t,i);Bn(n,r)||(s.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||q0,r[o])}function x2(s,e,t){const n=this.cache,i=e.length,r=El(t,i);Bn(n,r)||(s.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Y0,r[o])}function v2(s,e,t){const n=this.cache,i=e.length,r=El(t,i);Bn(n,r)||(s.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||X0,r[o])}function y2(s){switch(s){case 5126:return e2;case 35664:return t2;case 35665:return n2;case 35666:return i2;case 35674:return s2;case 35675:return r2;case 35676:return o2;case 5124:case 35670:return a2;case 35667:case 35671:return c2;case 35668:case 35672:return l2;case 35669:case 35673:return u2;case 5125:return f2;case 36294:return h2;case 36295:return d2;case 36296:return p2;case 35678:case 36198:case 36298:case 36306:case 35682:return m2;case 35679:case 36299:case 36307:return g2;case 35680:case 36300:case 36308:case 36293:return x2;case 36289:case 36303:case 36311:case 36292:return v2}}class _2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Q_(t.type)}}class b2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y2(t.type)}}class M2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Iu=/(\w+)(\])?(\[|\.)?/g;function _p(s,e){s.seq.push(e),s.map[e.id]=e}function w2(s,e,t){const n=s.name,i=n.length;for(Iu.lastIndex=0;;){const r=Iu.exec(n),o=Iu.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){_p(t,l===void 0?new _2(a,s,e):new b2(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new M2(a),_p(t,f)),t=f}}}class ll{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);w2(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function bp(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const S2=37297;let E2=0;function T2(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Mp=new Dt;function A2(s){Zt._getMatrix(Mp,Zt.workingColorSpace,s);const e=`mat3( ${Mp.elements.map(t=>t.toFixed(4))} )`;switch(Zt.getTransfer(s)){case dl:return[e,"LinearTransferOETF"];case dn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wp(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+T2(s.getShaderSource(e),o)}else return i}function R2(s,e){const t=A2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C2(s,e){let t;switch(e){case ug:t="Linear";break;case fg:t="Reinhard";break;case hg:t="Cineon";break;case dg:t="ACESFilmic";break;case mg:t="AgX";break;case gg:t="Neutral";break;case pg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Qc=new O;function P2(){Zt.getLuminanceCoefficients(Qc);const s=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function I2(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D2(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Da(s){return s!==""}function Sp(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ep(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const N2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(s){return s.replace(N2,F2)}const U2=new Map;function F2(s,e){let t=It[e];if(t===void 0){const n=U2.get(e);if(n!==void 0)t=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zf(t)}const k2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(s){return s.replace(k2,z2)}function z2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ap(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===e0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===t0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vs&&(e="SHADOWMAP_TYPE_VSM"),e}function B2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fo:case ko:e="ENVMAP_TYPE_CUBE";break;case xl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function H2(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ko:e="ENVMAP_MODE_REFRACTION";break}return e}function V2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case n0:e="ENVMAP_BLENDING_MULTIPLY";break;case cg:e="ENVMAP_BLENDING_MIX";break;case lg:e="ENVMAP_BLENDING_ADD";break}return e}function G2(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function W2(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=O2(t),l=B2(t),u=H2(t),f=V2(t),h=G2(t),m=L2(t),x=I2(r),_=i.createProgram();let g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Da).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Da).join(`
`),p.length>0&&(p+=`
`)):(g=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),p=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?It.tonemapping_pars_fragment:"",t.toneMapping!==gr?C2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,R2("linearToOutputTexel",t.outputColorSpace),P2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),o=zf(o),o=Sp(o,t),o=Ep(o,t),a=zf(a),a=Sp(a,t),a=Ep(a,t),o=Tp(o),a=Tp(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+g+o,v=S+p+a,C=bp(i,i.VERTEX_SHADER,y),w=bp(i,i.FRAGMENT_SHADER,v);i.attachShader(_,C),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(z){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(_).trim(),k=i.getShaderInfoLog(C).trim(),H=i.getShaderInfoLog(w).trim();let q=!0,X=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,C,w);else{const $=wp(i,C,"vertex"),Y=wp(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+N+`
`+$+`
`+Y)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(X=!1);X&&(z.diagnostics={runnable:q,programLog:N,vertexShader:{log:k,prefix:g},fragmentShader:{log:H,prefix:p}})}i.deleteShader(C),i.deleteShader(w),P=new ll(i,_),R=D2(i,_)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(_,S2)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=E2++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=w,this}let X2=0;class q2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Y2(e),t.set(e,n)),n}}class Y2{constructor(e){this.id=X2++,this.code=e,this.usedTimes=0}}function j2(s,e,t,n,i,r,o){const a=new Qf,c=new q2,l=new Set,u=[],f=i.logarithmicDepthBuffer,h=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(R){return l.add(R),R===0?"uv":`uv${R}`}function g(R,A,z,N,k){const H=N.fog,q=k.geometry,X=R.isMeshStandardMaterial?N.environment:null,$=(R.isMeshStandardMaterial?t:e).get(R.envMap||X),Y=$&&$.mapping===xl?$.image.height:null,oe=x[R.type];R.precision!==null&&(m=i.getMaxPrecision(R.precision),m!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",m,"instead."));const de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pe=de!==void 0?de.length:0;let Ue=0;q.morphAttributes.position!==void 0&&(Ue=1),q.morphAttributes.normal!==void 0&&(Ue=2),q.morphAttributes.color!==void 0&&(Ue=3);let Be,le,Me,ee;if(oe){const Pt=ys[oe];Be=Pt.vertexShader,le=Pt.fragmentShader}else Be=R.vertexShader,le=R.fragmentShader,c.update(R),Me=c.getVertexShaderID(R),ee=c.getFragmentShaderID(R);const re=s.getRenderTarget(),b=s.state.buffers.depth.getReversed(),Oe=k.isInstancedMesh===!0,D=k.isBatchedMesh===!0,Xe=!!R.map,ge=!!R.matcap,M=!!$,V=!!R.aoMap,ve=!!R.lightMap,ce=!!R.bumpMap,Fe=!!R.normalMap,Se=!!R.displacementMap,Ke=!!R.emissiveMap,ae=!!R.metalnessMap,U=!!R.roughnessMap,I=R.anisotropy>0,Z=R.clearcoat>0,me=R.dispersion>0,Re=R.iridescence>0,we=R.sheen>0,je=R.transmission>0,ze=I&&!!R.anisotropyMap,be=Z&&!!R.clearcoatMap,Ge=Z&&!!R.clearcoatNormalMap,K=Z&&!!R.clearcoatRoughnessMap,_e=Re&&!!R.iridescenceMap,W=Re&&!!R.iridescenceThicknessMap,Q=we&&!!R.sheenColorMap,he=we&&!!R.sheenRoughnessMap,Ne=!!R.specularMap,He=!!R.specularColorMap,Ze=!!R.specularIntensityMap,j=je&&!!R.transmissionMap,De=je&&!!R.thicknessMap,fe=!!R.gradientMap,Pe=!!R.alphaMap,Qe=R.alphaTest>0,$e=!!R.alphaHash,ut=!!R.extensions;let At=gr;R.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(At=s.toneMapping);const $t={shaderID:oe,shaderType:R.type,shaderName:R.name,vertexShader:Be,fragmentShader:le,defines:R.defines,customVertexShaderID:Me,customFragmentShaderID:ee,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:m,batching:D,batchingColor:D&&k._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&k.instanceColor!==null,instancingMorph:Oe&&k.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:fi,alphaToCoverage:!!R.alphaToCoverage,map:Xe,matcap:ge,envMap:M,envMapMode:M&&$.mapping,envMapCubeUVHeight:Y,aoMap:V,lightMap:ve,bumpMap:ce,normalMap:Fe,displacementMap:h&&Se,emissiveMap:Ke,normalMapObjectSpace:Fe&&R.normalMapType===Mg,normalMapTangentSpace:Fe&&R.normalMapType===m0,metalnessMap:ae,roughnessMap:U,anisotropy:I,anisotropyMap:ze,clearcoat:Z,clearcoatMap:be,clearcoatNormalMap:Ge,clearcoatRoughnessMap:K,dispersion:me,iridescence:Re,iridescenceMap:_e,iridescenceThicknessMap:W,sheen:we,sheenColorMap:Q,sheenRoughnessMap:he,specularMap:Ne,specularColorMap:He,specularIntensityMap:Ze,transmission:je,transmissionMap:j,thicknessMap:De,gradientMap:fe,opaque:R.transparent===!1&&R.blending===Co&&R.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Qe,alphaHash:$e,combine:R.combine,mapUv:Xe&&_(R.map.channel),aoMapUv:V&&_(R.aoMap.channel),lightMapUv:ve&&_(R.lightMap.channel),bumpMapUv:ce&&_(R.bumpMap.channel),normalMapUv:Fe&&_(R.normalMap.channel),displacementMapUv:Se&&_(R.displacementMap.channel),emissiveMapUv:Ke&&_(R.emissiveMap.channel),metalnessMapUv:ae&&_(R.metalnessMap.channel),roughnessMapUv:U&&_(R.roughnessMap.channel),anisotropyMapUv:ze&&_(R.anisotropyMap.channel),clearcoatMapUv:be&&_(R.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&_(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(R.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(R.iridescenceMap.channel),iridescenceThicknessMapUv:W&&_(R.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&_(R.sheenColorMap.channel),sheenRoughnessMapUv:he&&_(R.sheenRoughnessMap.channel),specularMapUv:Ne&&_(R.specularMap.channel),specularColorMapUv:He&&_(R.specularColorMap.channel),specularIntensityMapUv:Ze&&_(R.specularIntensityMap.channel),transmissionMapUv:j&&_(R.transmissionMap.channel),thicknessMapUv:De&&_(R.thicknessMap.channel),alphaMapUv:Pe&&_(R.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Fe||I),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Xe||Pe),fog:!!H,useFog:R.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:b,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ue,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:At,decodeVideoTexture:Xe&&R.map.isVideoTexture===!0&&Zt.getTransfer(R.map.colorSpace)===dn,decodeVideoTextureEmissive:Ke&&R.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(R.emissiveMap.colorSpace)===dn,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===Ti,flipSided:R.side===li,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ut&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&R.extensions.multiDraw===!0||D)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function p(R){const A=[];if(R.shaderID?A.push(R.shaderID):(A.push(R.customVertexShaderID),A.push(R.customFragmentShaderID)),R.defines!==void 0)for(const z in R.defines)A.push(z),A.push(R.defines[z]);return R.isRawShaderMaterial===!1&&(S(A,R),y(A,R),A.push(s.outputColorSpace)),A.push(R.customProgramCacheKey),A.join()}function S(R,A){R.push(A.precision),R.push(A.outputColorSpace),R.push(A.envMapMode),R.push(A.envMapCubeUVHeight),R.push(A.mapUv),R.push(A.alphaMapUv),R.push(A.lightMapUv),R.push(A.aoMapUv),R.push(A.bumpMapUv),R.push(A.normalMapUv),R.push(A.displacementMapUv),R.push(A.emissiveMapUv),R.push(A.metalnessMapUv),R.push(A.roughnessMapUv),R.push(A.anisotropyMapUv),R.push(A.clearcoatMapUv),R.push(A.clearcoatNormalMapUv),R.push(A.clearcoatRoughnessMapUv),R.push(A.iridescenceMapUv),R.push(A.iridescenceThicknessMapUv),R.push(A.sheenColorMapUv),R.push(A.sheenRoughnessMapUv),R.push(A.specularMapUv),R.push(A.specularColorMapUv),R.push(A.specularIntensityMapUv),R.push(A.transmissionMapUv),R.push(A.thicknessMapUv),R.push(A.combine),R.push(A.fogExp2),R.push(A.sizeAttenuation),R.push(A.morphTargetsCount),R.push(A.morphAttributeCount),R.push(A.numDirLights),R.push(A.numPointLights),R.push(A.numSpotLights),R.push(A.numSpotLightMaps),R.push(A.numHemiLights),R.push(A.numRectAreaLights),R.push(A.numDirLightShadows),R.push(A.numPointLightShadows),R.push(A.numSpotLightShadows),R.push(A.numSpotLightShadowsWithMaps),R.push(A.numLightProbes),R.push(A.shadowMapType),R.push(A.toneMapping),R.push(A.numClippingPlanes),R.push(A.numClipIntersection),R.push(A.depthPacking)}function y(R,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),R.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),R.push(a.mask)}function v(R){const A=x[R.type];let z;if(A){const N=ys[A];z=p1.clone(N.uniforms)}else z=R.uniforms;return z}function C(R,A){let z;for(let N=0,k=u.length;N<k;N++){const H=u[N];if(H.cacheKey===A){z=H,++z.usedTimes;break}}return z===void 0&&(z=new W2(s,A,R,r),u.push(z)),z}function w(R){if(--R.usedTimes===0){const A=u.indexOf(R);u[A]=u[u.length-1],u.pop(),R.destroy()}}function E(R){c.remove(R)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:P}}function $2(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function K2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Rp(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Cp(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,h,m,x,_,g){let p=s[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:m,groupOrder:x,renderOrder:f.renderOrder,z:_,group:g},s[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=m,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=_,p.group=g),e++,p}function a(f,h,m,x,_,g){const p=o(f,h,m,x,_,g);m.transmission>0?n.push(p):m.transparent===!0?i.push(p):t.push(p)}function c(f,h,m,x,_,g){const p=o(f,h,m,x,_,g);m.transmission>0?n.unshift(p):m.transparent===!0?i.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||K2),n.length>1&&n.sort(h||Rp),i.length>1&&i.sort(h||Rp)}function u(){for(let f=e,h=s.length;f<h;f++){const m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function Z2(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Cp,s.set(n,[o])):i>=r.length?(o=new Cp,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function J2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new xt};break;case"SpotLight":t={position:new O,direction:new O,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function Q2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let eb=0;function tb(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function nb(s){const e=new J2,t=Q2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const i=new O,r=new yt,o=new yt;function a(l){let u=0,f=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let m=0,x=0,_=0,g=0,p=0,S=0,y=0,v=0,C=0,w=0,E=0;l.sort(tb);for(let R=0,A=l.length;R<A;R++){const z=l[R],N=z.color,k=z.intensity,H=z.distance,q=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=N.r*k,f+=N.g*k,h+=N.b*k;else if(z.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(z.sh.coefficients[X],k);E++}else if(z.isDirectionalLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const $=z.shadow,Y=t.get(z);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=z.shadow.matrix,S++}n.directional[m]=X,m++}else if(z.isSpotLight){const X=e.get(z);X.position.setFromMatrixPosition(z.matrixWorld),X.color.copy(N).multiplyScalar(k),X.distance=H,X.coneCos=Math.cos(z.angle),X.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),X.decay=z.decay,n.spot[_]=X;const $=z.shadow;if(z.map&&(n.spotLightMap[C]=z.map,C++,$.updateMatrices(z),z.castShadow&&w++),n.spotLightMatrix[_]=$.matrix,z.castShadow){const Y=t.get(z);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=q,v++}_++}else if(z.isRectAreaLight){const X=e.get(z);X.color.copy(N).multiplyScalar(k),X.halfWidth.set(z.width*.5,0,0),X.halfHeight.set(0,z.height*.5,0),n.rectArea[g]=X,g++}else if(z.isPointLight){const X=e.get(z);if(X.color.copy(z.color).multiplyScalar(z.intensity),X.distance=z.distance,X.decay=z.decay,z.castShadow){const $=z.shadow,Y=t.get(z);Y.shadowIntensity=$.intensity,Y.shadowBias=$.bias,Y.shadowNormalBias=$.normalBias,Y.shadowRadius=$.radius,Y.shadowMapSize=$.mapSize,Y.shadowCameraNear=$.camera.near,Y.shadowCameraFar=$.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=z.shadow.matrix,y++}n.point[x]=X,x++}else if(z.isHemisphereLight){const X=e.get(z);X.skyColor.copy(z.color).multiplyScalar(k),X.groundColor.copy(z.groundColor).multiplyScalar(k),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=at.LTC_FLOAT_1,n.rectAreaLTC2=at.LTC_FLOAT_2):(n.rectAreaLTC1=at.LTC_HALF_1,n.rectAreaLTC2=at.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const P=n.hash;(P.directionalLength!==m||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==S||P.numPointShadows!==y||P.numSpotShadows!==v||P.numSpotMaps!==C||P.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,P.directionalLength=m,P.pointLength=x,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=S,P.numPointShadows=y,P.numSpotShadows=v,P.numSpotMaps=C,P.numLightProbes=E,n.version=eb++)}function c(l,u){let f=0,h=0,m=0,x=0,_=0;const g=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isSpotLight){const v=n.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const v=n.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){const v=n.point[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Pp(s){const e=new nb(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ib(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Pp(s),e.set(i,[a])):r>=o.length?(a=new Pp(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ob(s,e,t){let n=new yl;const i=new et,r=new et,o=new Yt,a=new sx({depthPacking:bg}),c=new rx,l={},u=t.maxTextureSize,f={[_s]:li,[li]:_s,[Ti]:Ti},h=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:sb,fragmentShader:rb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const x=new sn;x.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new lt(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=e0;let p=this.type;this.render=function(w,E,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const R=s.getRenderTarget(),A=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),N=s.state;N.setBlending(mr),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=p!==Vs&&this.type===Vs,H=p===Vs&&this.type!==Vs;for(let q=0,X=w.length;q<X;q++){const $=w[q],Y=$.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);const oe=Y.getFrameExtents();if(i.multiply(oe),r.copy(Y.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/oe.x),i.x=r.x*oe.x,Y.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/oe.y),i.y=r.y*oe.y,Y.mapSize.y=r.y)),Y.map===null||k===!0||H===!0){const pe=this.type!==Vs?{minFilter:ui,magFilter:ui}:{};Y.map!==null&&Y.map.dispose(),Y.map=new vr(i.x,i.y,pe),Y.map.texture.name=$.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();const de=Y.getViewportCount();for(let pe=0;pe<de;pe++){const Ue=Y.getViewport(pe);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),N.viewport(o),Y.updateMatrices($,pe),n=Y.getFrustum(),v(E,P,Y.camera,$,this.type)}Y.isPointLightShadow!==!0&&this.type===Vs&&S(Y,P),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(R,A,z)};function S(w,E){const P=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new vr(i.x,i.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,P,h,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,P,m,_,null)}function y(w,E,P,R){let A=null;const z=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)A=z;else if(A=P.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=A.uuid,k=E.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let q=H[k];q===void 0&&(q=A.clone(),H[k]=q,E.addEventListener("dispose",C)),A=q}if(A.visible=E.visible,A.wireframe=E.wireframe,R===Vs?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:f[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,P.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=s.properties.get(A);N.light=P}return A}function v(w,E,P,R,A){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Vs)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const k=e.update(w),H=w.material;if(Array.isArray(H)){const q=k.groups;for(let X=0,$=q.length;X<$;X++){const Y=q[X],oe=H[Y.materialIndex];if(oe&&oe.visible){const de=y(w,oe,R,A);w.onBeforeShadow(s,w,E,P,k,de,Y),s.renderBufferDirect(P,null,k,de,w,Y),w.onAfterShadow(s,w,E,P,k,de,Y)}}}else if(H.visible){const q=y(w,H,R,A);w.onBeforeShadow(s,w,E,P,k,q,null),s.renderBufferDirect(P,null,k,q,w,null),w.onAfterShadow(s,w,E,P,k,q,null)}}const N=w.children;for(let k=0,H=N.length;k<H;k++)v(N[k],E,P,R,A)}function C(w){w.target.removeEventListener("dispose",C);for(const P in l){const R=l[P],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}const ab={[qu]:Yu,[ju]:Zu,[$u]:Ju,[Uo]:Ku,[Yu]:qu,[Zu]:ju,[Ju]:$u,[Ku]:Uo};function cb(s,e){function t(){let j=!1;const De=new Yt;let fe=null;const Pe=new Yt(0,0,0,0);return{setMask:function(Qe){fe!==Qe&&!j&&(s.colorMask(Qe,Qe,Qe,Qe),fe=Qe)},setLocked:function(Qe){j=Qe},setClear:function(Qe,$e,ut,At,$t){$t===!0&&(Qe*=At,$e*=At,ut*=At),De.set(Qe,$e,ut,At),Pe.equals(De)===!1&&(s.clearColor(Qe,$e,ut,At),Pe.copy(De))},reset:function(){j=!1,fe=null,Pe.set(-1,0,0,0)}}}function n(){let j=!1,De=!1,fe=null,Pe=null,Qe=null;return{setReversed:function($e){if(De!==$e){const ut=e.get("EXT_clip_control");De?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);const At=Qe;Qe=null,this.setClear(At)}De=$e},getReversed:function(){return De},setTest:function($e){$e?re(s.DEPTH_TEST):b(s.DEPTH_TEST)},setMask:function($e){fe!==$e&&!j&&(s.depthMask($e),fe=$e)},setFunc:function($e){if(De&&($e=ab[$e]),Pe!==$e){switch($e){case qu:s.depthFunc(s.NEVER);break;case Yu:s.depthFunc(s.ALWAYS);break;case ju:s.depthFunc(s.LESS);break;case Uo:s.depthFunc(s.LEQUAL);break;case $u:s.depthFunc(s.EQUAL);break;case Ku:s.depthFunc(s.GEQUAL);break;case Zu:s.depthFunc(s.GREATER);break;case Ju:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=$e}},setLocked:function($e){j=$e},setClear:function($e){Qe!==$e&&(De&&($e=1-$e),s.clearDepth($e),Qe=$e)},reset:function(){j=!1,fe=null,Pe=null,Qe=null,De=!1}}}function i(){let j=!1,De=null,fe=null,Pe=null,Qe=null,$e=null,ut=null,At=null,$t=null;return{setTest:function(Pt){j||(Pt?re(s.STENCIL_TEST):b(s.STENCIL_TEST))},setMask:function(Pt){De!==Pt&&!j&&(s.stencilMask(Pt),De=Pt)},setFunc:function(Pt,Et,Nt){(fe!==Pt||Pe!==Et||Qe!==Nt)&&(s.stencilFunc(Pt,Et,Nt),fe=Pt,Pe=Et,Qe=Nt)},setOp:function(Pt,Et,Nt){($e!==Pt||ut!==Et||At!==Nt)&&(s.stencilOp(Pt,Et,Nt),$e=Pt,ut=Et,At=Nt)},setLocked:function(Pt){j=Pt},setClear:function(Pt){$t!==Pt&&(s.clearStencil(Pt),$t=Pt)},reset:function(){j=!1,De=null,fe=null,Pe=null,Qe=null,$e=null,ut=null,At=null,$t=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},f={},h=new WeakMap,m=[],x=null,_=!1,g=null,p=null,S=null,y=null,v=null,C=null,w=null,E=new xt(0,0,0),P=0,R=!1,A=null,z=null,N=null,k=null,H=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,$=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=$>=2);let oe=null,de={};const pe=s.getParameter(s.SCISSOR_BOX),Ue=s.getParameter(s.VIEWPORT),Be=new Yt().fromArray(pe),le=new Yt().fromArray(Ue);function Me(j,De,fe,Pe){const Qe=new Uint8Array(4),$e=s.createTexture();s.bindTexture(j,$e),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ut=0;ut<fe;ut++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(De,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,Qe):s.texImage2D(De+ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Qe);return $e}const ee={};ee[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(s.DEPTH_TEST),o.setFunc(Uo),ce(!1),Fe(ad),re(s.CULL_FACE),V(mr);function re(j){u[j]!==!0&&(s.enable(j),u[j]=!0)}function b(j){u[j]!==!1&&(s.disable(j),u[j]=!1)}function Oe(j,De){return f[j]!==De?(s.bindFramebuffer(j,De),f[j]=De,j===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=De),j===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=De),!0):!1}function D(j,De){let fe=m,Pe=!1;if(j){fe=h.get(De),fe===void 0&&(fe=[],h.set(De,fe));const Qe=j.textures;if(fe.length!==Qe.length||fe[0]!==s.COLOR_ATTACHMENT0){for(let $e=0,ut=Qe.length;$e<ut;$e++)fe[$e]=s.COLOR_ATTACHMENT0+$e;fe.length=Qe.length,Pe=!0}}else fe[0]!==s.BACK&&(fe[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(fe)}function Xe(j){return x!==j?(s.useProgram(j),x=j,!0):!1}const ge={[Cr]:s.FUNC_ADD,[Xm]:s.FUNC_SUBTRACT,[qm]:s.FUNC_REVERSE_SUBTRACT};ge[Ym]=s.MIN,ge[jm]=s.MAX;const M={[$m]:s.ZERO,[Km]:s.ONE,[Zm]:s.SRC_COLOR,[Wu]:s.SRC_ALPHA,[ig]:s.SRC_ALPHA_SATURATE,[tg]:s.DST_COLOR,[Qm]:s.DST_ALPHA,[Jm]:s.ONE_MINUS_SRC_COLOR,[Xu]:s.ONE_MINUS_SRC_ALPHA,[ng]:s.ONE_MINUS_DST_COLOR,[eg]:s.ONE_MINUS_DST_ALPHA,[sg]:s.CONSTANT_COLOR,[rg]:s.ONE_MINUS_CONSTANT_COLOR,[og]:s.CONSTANT_ALPHA,[ag]:s.ONE_MINUS_CONSTANT_ALPHA};function V(j,De,fe,Pe,Qe,$e,ut,At,$t,Pt){if(j===mr){_===!0&&(b(s.BLEND),_=!1);return}if(_===!1&&(re(s.BLEND),_=!0),j!==Wm){if(j!==g||Pt!==R){if((p!==Cr||v!==Cr)&&(s.blendEquation(s.FUNC_ADD),p=Cr,v=Cr),Pt)switch(j){case Co:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ha:s.blendFunc(s.ONE,s.ONE);break;case cd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ld:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Co:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ha:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case cd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ld:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}S=null,y=null,C=null,w=null,E.set(0,0,0),P=0,g=j,R=Pt}return}Qe=Qe||De,$e=$e||fe,ut=ut||Pe,(De!==p||Qe!==v)&&(s.blendEquationSeparate(ge[De],ge[Qe]),p=De,v=Qe),(fe!==S||Pe!==y||$e!==C||ut!==w)&&(s.blendFuncSeparate(M[fe],M[Pe],M[$e],M[ut]),S=fe,y=Pe,C=$e,w=ut),(At.equals(E)===!1||$t!==P)&&(s.blendColor(At.r,At.g,At.b,$t),E.copy(At),P=$t),g=j,R=!1}function ve(j,De){j.side===Ti?b(s.CULL_FACE):re(s.CULL_FACE);let fe=j.side===li;De&&(fe=!fe),ce(fe),j.blending===Co&&j.transparent===!1?V(mr):V(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);const Pe=j.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Ke(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):b(s.SAMPLE_ALPHA_TO_COVERAGE)}function ce(j){A!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),A=j)}function Fe(j){j!==Vm?(re(s.CULL_FACE),j!==z&&(j===ad?s.cullFace(s.BACK):j===Gm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):b(s.CULL_FACE),z=j}function Se(j){j!==N&&(X&&s.lineWidth(j),N=j)}function Ke(j,De,fe){j?(re(s.POLYGON_OFFSET_FILL),(k!==De||H!==fe)&&(s.polygonOffset(De,fe),k=De,H=fe)):b(s.POLYGON_OFFSET_FILL)}function ae(j){j?re(s.SCISSOR_TEST):b(s.SCISSOR_TEST)}function U(j){j===void 0&&(j=s.TEXTURE0+q-1),oe!==j&&(s.activeTexture(j),oe=j)}function I(j,De,fe){fe===void 0&&(oe===null?fe=s.TEXTURE0+q-1:fe=oe);let Pe=de[fe];Pe===void 0&&(Pe={type:void 0,texture:void 0},de[fe]=Pe),(Pe.type!==j||Pe.texture!==De)&&(oe!==fe&&(s.activeTexture(fe),oe=fe),s.bindTexture(j,De||ee[j]),Pe.type=j,Pe.texture=De)}function Z(){const j=de[oe];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function we(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function je(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ze(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ge(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function K(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function W(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(j){Be.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),Be.copy(j))}function he(j){le.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),le.copy(j))}function Ne(j,De){let fe=l.get(De);fe===void 0&&(fe=new WeakMap,l.set(De,fe));let Pe=fe.get(j);Pe===void 0&&(Pe=s.getUniformBlockIndex(De,j.name),fe.set(j,Pe))}function He(j,De){const Pe=l.get(De).get(j);c.get(De)!==Pe&&(s.uniformBlockBinding(De,Pe,j.__bindingPointIndex),c.set(De,Pe))}function Ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},oe=null,de={},f={},h=new WeakMap,m=[],x=null,_=!1,g=null,p=null,S=null,y=null,v=null,C=null,w=null,E=new xt(0,0,0),P=0,R=!1,A=null,z=null,N=null,k=null,H=null,Be.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:b,bindFramebuffer:Oe,drawBuffers:D,useProgram:Xe,setBlending:V,setMaterial:ve,setFlipSided:ce,setCullFace:Fe,setLineWidth:Se,setPolygonOffset:Ke,setScissorTest:ae,activeTexture:U,bindTexture:I,unbindTexture:Z,compressedTexImage2D:me,compressedTexImage3D:Re,texImage2D:_e,texImage3D:W,updateUBOMapping:Ne,uniformBlockBinding:He,texStorage2D:Ge,texStorage3D:K,texSubImage2D:we,texSubImage3D:je,compressedTexSubImage2D:ze,compressedTexSubImage3D:be,scissor:Q,viewport:he,reset:Ze}}function lb(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,u=new WeakMap;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,I){return m?new OffscreenCanvas(U,I):Xa("canvas")}function _(U,I,Z){let me=1;const Re=ae(U);if((Re.width>Z||Re.height>Z)&&(me=Z/Math.max(Re.width,Re.height)),me<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const we=Math.floor(me*Re.width),je=Math.floor(me*Re.height);f===void 0&&(f=x(we,je));const ze=I?x(we,je):f;return ze.width=we,ze.height=je,ze.getContext("2d").drawImage(U,0,0,we,je),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+we+"x"+je+")."),ze}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){s.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(U,I,Z,me,Re=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let we=I;if(I===s.RED&&(Z===s.FLOAT&&(we=s.R32F),Z===s.HALF_FLOAT&&(we=s.R16F),Z===s.UNSIGNED_BYTE&&(we=s.R8)),I===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.R8UI),Z===s.UNSIGNED_SHORT&&(we=s.R16UI),Z===s.UNSIGNED_INT&&(we=s.R32UI),Z===s.BYTE&&(we=s.R8I),Z===s.SHORT&&(we=s.R16I),Z===s.INT&&(we=s.R32I)),I===s.RG&&(Z===s.FLOAT&&(we=s.RG32F),Z===s.HALF_FLOAT&&(we=s.RG16F),Z===s.UNSIGNED_BYTE&&(we=s.RG8)),I===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.RG8UI),Z===s.UNSIGNED_SHORT&&(we=s.RG16UI),Z===s.UNSIGNED_INT&&(we=s.RG32UI),Z===s.BYTE&&(we=s.RG8I),Z===s.SHORT&&(we=s.RG16I),Z===s.INT&&(we=s.RG32I)),I===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(we=s.RGB16UI),Z===s.UNSIGNED_INT&&(we=s.RGB32UI),Z===s.BYTE&&(we=s.RGB8I),Z===s.SHORT&&(we=s.RGB16I),Z===s.INT&&(we=s.RGB32I)),I===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(we=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(we=s.RGBA16UI),Z===s.UNSIGNED_INT&&(we=s.RGBA32UI),Z===s.BYTE&&(we=s.RGBA8I),Z===s.SHORT&&(we=s.RGBA16I),Z===s.INT&&(we=s.RGBA32I)),I===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(we=s.RGB9_E5),I===s.RGBA){const je=Re?dl:Zt.getTransfer(me);Z===s.FLOAT&&(we=s.RGBA32F),Z===s.HALF_FLOAT&&(we=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(we=je===dn?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(we=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(we=s.RGB5_A1)}return(we===s.R16F||we===s.R32F||we===s.RG16F||we===s.RG32F||we===s.RGBA16F||we===s.RGBA32F)&&e.get("EXT_color_buffer_float"),we}function v(U,I){let Z;return U?I===null||I===Nr||I===zo?Z=s.DEPTH24_STENCIL8:I===es?Z=s.DEPTH32F_STENCIL8:I===Va&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Nr||I===zo?Z=s.DEPTH_COMPONENT24:I===es?Z=s.DEPTH_COMPONENT32F:I===Va&&(Z=s.DEPTH_COMPONENT16),Z}function C(U,I){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==ui&&U.minFilter!==vi?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function w(U){const I=U.target;I.removeEventListener("dispose",w),P(I),I.isVideoTexture&&u.delete(I)}function E(U){const I=U.target;I.removeEventListener("dispose",E),A(I)}function P(U){const I=n.get(U);if(I.__webglInit===void 0)return;const Z=U.source,me=h.get(Z);if(me){const Re=me[I.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&R(U),Object.keys(me).length===0&&h.delete(Z)}n.remove(U)}function R(U){const I=n.get(U);s.deleteTexture(I.__webglTexture);const Z=U.source,me=h.get(Z);delete me[I.__cacheKey],o.memory.textures--}function A(U){const I=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(I.__webglFramebuffer[me]))for(let Re=0;Re<I.__webglFramebuffer[me].length;Re++)s.deleteFramebuffer(I.__webglFramebuffer[me][Re]);else s.deleteFramebuffer(I.__webglFramebuffer[me]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[me])}else{if(Array.isArray(I.__webglFramebuffer))for(let me=0;me<I.__webglFramebuffer.length;me++)s.deleteFramebuffer(I.__webglFramebuffer[me]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let me=0;me<I.__webglColorRenderbuffer.length;me++)I.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[me]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const Z=U.textures;for(let me=0,Re=Z.length;me<Re;me++){const we=n.get(Z[me]);we.__webglTexture&&(s.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(Z[me])}n.remove(U)}let z=0;function N(){z=0}function k(){const U=z;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),z+=1,U}function H(U){const I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function q(U,I){const Z=n.get(U);if(U.isVideoTexture&&Se(U),U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){const me=U.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(Z,U,I);return}}t.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+I)}function X(U,I){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){le(Z,U,I);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+I)}function $(U,I){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){le(Z,U,I);return}t.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+I)}function Y(U,I){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){Me(Z,U,I);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+I)}const oe={[bs]:s.REPEAT,[dr]:s.CLAMP_TO_EDGE,[hl]:s.MIRRORED_REPEAT},de={[ui]:s.NEAREST,[s0]:s.NEAREST_MIPMAP_NEAREST,[Ia]:s.NEAREST_MIPMAP_LINEAR,[vi]:s.LINEAR,[il]:s.LINEAR_MIPMAP_NEAREST,[Ws]:s.LINEAR_MIPMAP_LINEAR},pe={[wg]:s.NEVER,[Cg]:s.ALWAYS,[Sg]:s.LESS,[g0]:s.LEQUAL,[Eg]:s.EQUAL,[Rg]:s.GEQUAL,[Tg]:s.GREATER,[Ag]:s.NOTEQUAL};function Ue(U,I){if(I.type===es&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===vi||I.magFilter===il||I.magFilter===Ia||I.magFilter===Ws||I.minFilter===vi||I.minFilter===il||I.minFilter===Ia||I.minFilter===Ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,oe[I.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,oe[I.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,oe[I.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,de[I.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,de[I.minFilter]),I.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,pe[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===ui||I.minFilter!==Ia&&I.minFilter!==Ws||I.type===es&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,i.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Be(U,I){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",w));const me=I.source;let Re=h.get(me);Re===void 0&&(Re={},h.set(me,Re));const we=H(I);if(we!==U.__cacheKey){Re[we]===void 0&&(Re[we]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),Re[we].usedTimes++;const je=Re[U.__cacheKey];je!==void 0&&(Re[U.__cacheKey].usedTimes--,je.usedTimes===0&&R(I)),U.__cacheKey=we,U.__webglTexture=Re[we].texture}return Z}function le(U,I,Z){let me=s.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),I.isData3DTexture&&(me=s.TEXTURE_3D);const Re=Be(U,I),we=I.source;t.bindTexture(me,U.__webglTexture,s.TEXTURE0+Z);const je=n.get(we);if(we.version!==je.__version||Re===!0){t.activeTexture(s.TEXTURE0+Z);const ze=Zt.getPrimaries(Zt.workingColorSpace),be=I.colorSpace===hr?null:Zt.getPrimaries(I.colorSpace),Ge=I.colorSpace===hr||ze===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let K=_(I.image,!1,i.maxTextureSize);K=Ke(I,K);const _e=r.convert(I.format,I.colorSpace),W=r.convert(I.type);let Q=y(I.internalFormat,_e,W,I.colorSpace,I.isVideoTexture);Ue(me,I);let he;const Ne=I.mipmaps,He=I.isVideoTexture!==!0,Ze=je.__version===void 0||Re===!0,j=we.dataReady,De=C(I,K);if(I.isDepthTexture)Q=v(I.format===Oo,I.type),Ze&&(He?t.texStorage2D(s.TEXTURE_2D,1,Q,K.width,K.height):t.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,_e,W,null));else if(I.isDataTexture)if(Ne.length>0){He&&Ze&&t.texStorage2D(s.TEXTURE_2D,De,Q,Ne[0].width,Ne[0].height);for(let fe=0,Pe=Ne.length;fe<Pe;fe++)he=Ne[fe],He?j&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,he.width,he.height,_e,W,he.data):t.texImage2D(s.TEXTURE_2D,fe,Q,he.width,he.height,0,_e,W,he.data);I.generateMipmaps=!1}else He?(Ze&&t.texStorage2D(s.TEXTURE_2D,De,Q,K.width,K.height),j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,K.width,K.height,_e,W,K.data)):t.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,_e,W,K.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){He&&Ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,Q,Ne[0].width,Ne[0].height,K.depth);for(let fe=0,Pe=Ne.length;fe<Pe;fe++)if(he=Ne[fe],I.format!==Bi)if(_e!==null)if(He){if(j)if(I.layerUpdates.size>0){const Qe=op(he.width,he.height,I.format,I.type);for(const $e of I.layerUpdates){const ut=he.data.subarray($e*Qe/he.data.BYTES_PER_ELEMENT,($e+1)*Qe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,$e,he.width,he.height,1,_e,ut)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,he.width,he.height,K.depth,_e,he.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,fe,Q,he.width,he.height,K.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?j&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,fe,0,0,0,he.width,he.height,K.depth,_e,W,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,fe,Q,he.width,he.height,K.depth,0,_e,W,he.data)}else{He&&Ze&&t.texStorage2D(s.TEXTURE_2D,De,Q,Ne[0].width,Ne[0].height);for(let fe=0,Pe=Ne.length;fe<Pe;fe++)he=Ne[fe],I.format!==Bi?_e!==null?He?j&&t.compressedTexSubImage2D(s.TEXTURE_2D,fe,0,0,he.width,he.height,_e,he.data):t.compressedTexImage2D(s.TEXTURE_2D,fe,Q,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?j&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,he.width,he.height,_e,W,he.data):t.texImage2D(s.TEXTURE_2D,fe,Q,he.width,he.height,0,_e,W,he.data)}else if(I.isDataArrayTexture)if(He){if(Ze&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,Q,K.width,K.height,K.depth),j)if(I.layerUpdates.size>0){const fe=op(K.width,K.height,I.format,I.type);for(const Pe of I.layerUpdates){const Qe=K.data.subarray(Pe*fe/K.data.BYTES_PER_ELEMENT,(Pe+1)*fe/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pe,K.width,K.height,1,_e,W,Qe)}I.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,_e,W,K.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,_e,W,K.data);else if(I.isData3DTexture)He?(Ze&&t.texStorage3D(s.TEXTURE_3D,De,Q,K.width,K.height,K.depth),j&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,_e,W,K.data)):t.texImage3D(s.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,_e,W,K.data);else if(I.isFramebufferTexture){if(Ze)if(He)t.texStorage2D(s.TEXTURE_2D,De,Q,K.width,K.height);else{let fe=K.width,Pe=K.height;for(let Qe=0;Qe<De;Qe++)t.texImage2D(s.TEXTURE_2D,Qe,Q,fe,Pe,0,_e,W,null),fe>>=1,Pe>>=1}}else if(Ne.length>0){if(He&&Ze){const fe=ae(Ne[0]);t.texStorage2D(s.TEXTURE_2D,De,Q,fe.width,fe.height)}for(let fe=0,Pe=Ne.length;fe<Pe;fe++)he=Ne[fe],He?j&&t.texSubImage2D(s.TEXTURE_2D,fe,0,0,_e,W,he):t.texImage2D(s.TEXTURE_2D,fe,Q,_e,W,he);I.generateMipmaps=!1}else if(He){if(Ze){const fe=ae(K);t.texStorage2D(s.TEXTURE_2D,De,Q,fe.width,fe.height)}j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,_e,W,K)}else t.texImage2D(s.TEXTURE_2D,0,Q,_e,W,K);g(I)&&p(me),je.__version=we.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function Me(U,I,Z){if(I.image.length!==6)return;const me=Be(U,I),Re=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+Z);const we=n.get(Re);if(Re.version!==we.__version||me===!0){t.activeTexture(s.TEXTURE0+Z);const je=Zt.getPrimaries(Zt.workingColorSpace),ze=I.colorSpace===hr?null:Zt.getPrimaries(I.colorSpace),be=I.colorSpace===hr||je===ze?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ge=I.isCompressedTexture||I.image[0].isCompressedTexture,K=I.image[0]&&I.image[0].isDataTexture,_e=[];for(let Pe=0;Pe<6;Pe++)!Ge&&!K?_e[Pe]=_(I.image[Pe],!0,i.maxCubemapSize):_e[Pe]=K?I.image[Pe].image:I.image[Pe],_e[Pe]=Ke(I,_e[Pe]);const W=_e[0],Q=r.convert(I.format,I.colorSpace),he=r.convert(I.type),Ne=y(I.internalFormat,Q,he,I.colorSpace),He=I.isVideoTexture!==!0,Ze=we.__version===void 0||me===!0,j=Re.dataReady;let De=C(I,W);Ue(s.TEXTURE_CUBE_MAP,I);let fe;if(Ge){He&&Ze&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Ne,W.width,W.height);for(let Pe=0;Pe<6;Pe++){fe=_e[Pe].mipmaps;for(let Qe=0;Qe<fe.length;Qe++){const $e=fe[Qe];I.format!==Bi?Q!==null?He?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Qe,0,0,$e.width,$e.height,Q,$e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Qe,Ne,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Qe,0,0,$e.width,$e.height,Q,he,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Qe,Ne,$e.width,$e.height,0,Q,he,$e.data)}}}else{if(fe=I.mipmaps,He&&Ze){fe.length>0&&De++;const Pe=ae(_e[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Ne,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(K){He?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,_e[Pe].width,_e[Pe].height,Q,he,_e[Pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ne,_e[Pe].width,_e[Pe].height,0,Q,he,_e[Pe].data);for(let Qe=0;Qe<fe.length;Qe++){const ut=fe[Qe].image[Pe].image;He?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Qe+1,0,0,ut.width,ut.height,Q,he,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Qe+1,Ne,ut.width,ut.height,0,Q,he,ut.data)}}else{He?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Q,he,_e[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ne,Q,he,_e[Pe]);for(let Qe=0;Qe<fe.length;Qe++){const $e=fe[Qe];He?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Qe+1,0,0,Q,he,$e.image[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Qe+1,Ne,Q,he,$e.image[Pe])}}}g(I)&&p(s.TEXTURE_CUBE_MAP),we.__version=Re.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function ee(U,I,Z,me,Re,we){const je=r.convert(Z.format,Z.colorSpace),ze=r.convert(Z.type),be=y(Z.internalFormat,je,ze,Z.colorSpace),Ge=n.get(I),K=n.get(Z);if(K.__renderTarget=I,!Ge.__hasExternalTextures){const _e=Math.max(1,I.width>>we),W=Math.max(1,I.height>>we);Re===s.TEXTURE_3D||Re===s.TEXTURE_2D_ARRAY?t.texImage3D(Re,we,be,_e,W,I.depth,0,je,ze,null):t.texImage2D(Re,we,be,_e,W,0,je,ze,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),Fe(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,Re,K.__webglTexture,0,ce(I)):(Re===s.TEXTURE_2D||Re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,Re,K.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(U,I,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,U),I.depthBuffer){const me=I.depthTexture,Re=me&&me.isDepthTexture?me.type:null,we=v(I.stencilBuffer,Re),je=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ze=ce(I);Fe(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze,we,I.width,I.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze,we,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,we,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,je,s.RENDERBUFFER,U)}else{const me=I.textures;for(let Re=0;Re<me.length;Re++){const we=me[Re],je=r.convert(we.format,we.colorSpace),ze=r.convert(we.type),be=y(we.internalFormat,je,ze,we.colorSpace),Ge=ce(I);Z&&Fe(I)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,be,I.width,I.height):Fe(I)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge,be,I.width,I.height):s.renderbufferStorage(s.RENDERBUFFER,be,I.width,I.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function b(U,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=n.get(I.depthTexture);me.__renderTarget=I,(!me.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),q(I.depthTexture,0);const Re=me.__webglTexture,we=ce(I);if(I.depthTexture.format===Po)Fe(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Re,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Re,0);else if(I.depthTexture.format===Oo)Fe(I)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Re,0,we):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Re,0);else throw new Error("Unknown depthTexture format")}function Oe(U){const I=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){const me=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),me){const Re=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,me.removeEventListener("dispose",Re)};me.addEventListener("dispose",Re),I.__depthDisposeCallback=Re}I.__boundDepthTexture=me}if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");b(I.__webglFramebuffer,U)}else if(Z){I.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer[me]),I.__webglDepthbuffer[me]===void 0)I.__webglDepthbuffer[me]=s.createRenderbuffer(),re(I.__webglDepthbuffer[me],U,!1);else{const Re=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=I.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,we)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=s.createRenderbuffer(),re(I.__webglDepthbuffer,U,!1);else{const me=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=I.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,Re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function D(U,I,Z){const me=n.get(U);I!==void 0&&ee(me.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Oe(U)}function Xe(U){const I=U.texture,Z=n.get(U),me=n.get(I);U.addEventListener("dispose",E);const Re=U.textures,we=U.isWebGLCubeRenderTarget===!0,je=Re.length>1;if(je||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=I.version,o.memory.textures++),we){Z.__webglFramebuffer=[];for(let ze=0;ze<6;ze++)if(I.mipmaps&&I.mipmaps.length>0){Z.__webglFramebuffer[ze]=[];for(let be=0;be<I.mipmaps.length;be++)Z.__webglFramebuffer[ze][be]=s.createFramebuffer()}else Z.__webglFramebuffer[ze]=s.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ze=0;ze<I.mipmaps.length;ze++)Z.__webglFramebuffer[ze]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(je)for(let ze=0,be=Re.length;ze<be;ze++){const Ge=n.get(Re[ze]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&Fe(U)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ze=0;ze<Re.length;ze++){const be=Re[ze];Z.__webglColorRenderbuffer[ze]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[ze]);const Ge=r.convert(be.format,be.colorSpace),K=r.convert(be.type),_e=y(be.internalFormat,Ge,K,be.colorSpace,U.isXRRenderTarget===!0),W=ce(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,W,_e,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ze,s.RENDERBUFFER,Z.__webglColorRenderbuffer[ze])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),re(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),Ue(s.TEXTURE_CUBE_MAP,I);for(let ze=0;ze<6;ze++)if(I.mipmaps&&I.mipmaps.length>0)for(let be=0;be<I.mipmaps.length;be++)ee(Z.__webglFramebuffer[ze][be],U,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,be);else ee(Z.__webglFramebuffer[ze],U,I,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0);g(I)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(je){for(let ze=0,be=Re.length;ze<be;ze++){const Ge=Re[ze],K=n.get(Ge);t.bindTexture(s.TEXTURE_2D,K.__webglTexture),Ue(s.TEXTURE_2D,Ge),ee(Z.__webglFramebuffer,U,Ge,s.COLOR_ATTACHMENT0+ze,s.TEXTURE_2D,0),g(Ge)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ze=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ze=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ze,me.__webglTexture),Ue(ze,I),I.mipmaps&&I.mipmaps.length>0)for(let be=0;be<I.mipmaps.length;be++)ee(Z.__webglFramebuffer[be],U,I,s.COLOR_ATTACHMENT0,ze,be);else ee(Z.__webglFramebuffer,U,I,s.COLOR_ATTACHMENT0,ze,0);g(I)&&p(ze),t.unbindTexture()}U.depthBuffer&&Oe(U)}function ge(U){const I=U.textures;for(let Z=0,me=I.length;Z<me;Z++){const Re=I[Z];if(g(Re)){const we=S(U),je=n.get(Re).__webglTexture;t.bindTexture(we,je),p(we),t.unbindTexture()}}}const M=[],V=[];function ve(U){if(U.samples>0){if(Fe(U)===!1){const I=U.textures,Z=U.width,me=U.height;let Re=s.COLOR_BUFFER_BIT;const we=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,je=n.get(U),ze=I.length>1;if(ze)for(let be=0;be<I.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,je.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let be=0;be<I.length;be++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Re|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Re|=s.STENCIL_BUFFER_BIT)),ze){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,je.__webglColorRenderbuffer[be]);const Ge=n.get(I[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ge,0)}s.blitFramebuffer(0,0,Z,me,0,0,Z,me,Re,s.NEAREST),c===!0&&(M.length=0,V.length=0,M.push(s.COLOR_ATTACHMENT0+be),U.depthBuffer&&U.resolveDepthBuffer===!1&&(M.push(we),V.push(we),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,M))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ze)for(let be=0;be<I.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,je.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,je.__webglColorRenderbuffer[be]);const Ge=n.get(I[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,je.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,Ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,je.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const I=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[I])}}}function ce(U){return Math.min(i.maxSamples,U.samples)}function Fe(U){const I=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Se(U){const I=o.render.frame;u.get(U)!==I&&(u.set(U,I),U.update())}function Ke(U,I){const Z=U.colorSpace,me=U.format,Re=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==fi&&Z!==hr&&(Zt.getTransfer(Z)===dn?(me!==Bi||Re!==Ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),I}function ae(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=Y,this.rebindTextures=D,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Fe}function ub(s,e){function t(n,i=hr){let r;const o=Zt.getTransfer(i);if(n===Ms)return s.UNSIGNED_BYTE;if(n===Yf)return s.UNSIGNED_SHORT_4_4_4_4;if(n===jf)return s.UNSIGNED_SHORT_5_5_5_1;if(n===a0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===r0)return s.BYTE;if(n===o0)return s.SHORT;if(n===Va)return s.UNSIGNED_SHORT;if(n===qf)return s.INT;if(n===Nr)return s.UNSIGNED_INT;if(n===es)return s.FLOAT;if(n===qo)return s.HALF_FLOAT;if(n===c0)return s.ALPHA;if(n===l0)return s.RGB;if(n===Bi)return s.RGBA;if(n===u0)return s.LUMINANCE;if(n===f0)return s.LUMINANCE_ALPHA;if(n===Po)return s.DEPTH_COMPONENT;if(n===Oo)return s.DEPTH_STENCIL;if(n===vl)return s.RED;if(n===$f)return s.RED_INTEGER;if(n===h0)return s.RG;if(n===Kf)return s.RG_INTEGER;if(n===Zf)return s.RGBA_INTEGER;if(n===sl||n===rl||n===ol||n===al)if(o===dn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ol)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nf||n===sf||n===rf||n===of)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===of)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===af||n===cf||n===lf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===af||n===cf)return o===dn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uf||n===ff||n===hf||n===df||n===pf||n===mf||n===gf||n===xf||n===vf||n===yf||n===_f||n===bf||n===Mf||n===wf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ff)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===df)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_f)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wf)return o===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===Sf||n===Ef)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cl)return o===dn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ef)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===d0||n===Tf||n===Af||n===Rf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Af)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const fb={type:"move"};class Du{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&h>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fb)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,db=`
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

}`;class pb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Sn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Fn({vertexShader:hb,fragmentShader:db,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mb extends Yo{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,m=null,x=null;const _=new pb,g=t.getContextAttributes();let p=null,S=null;const y=[],v=[],C=new et;let w=null;const E=new Xn;E.viewport=new Yt;const P=new Xn;P.viewport=new Yt;const R=[E,P],A=new Ex;let z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Me=y[le];return Me===void 0&&(Me=new Du,y[le]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(le){let Me=y[le];return Me===void 0&&(Me=new Du,y[le]=Me),Me.getGripSpace()},this.getHand=function(le){let Me=y[le];return Me===void 0&&(Me=new Du,y[le]=Me),Me.getHandSpace()};function k(le){const Me=v.indexOf(le.inputSource);if(Me===-1)return;const ee=y[Me];ee!==void 0&&(ee.update(le.inputSource,le.frame,l||o),ee.dispatchEvent({type:le.type,data:le.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",q);for(let le=0;le<y.length;le++){const Me=v[le];Me!==null&&(v[le]=null,y[le].disconnect(Me))}z=null,N=null,_.reset(),e.setRenderTarget(p),m=null,h=null,f=null,i=null,S=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(le){l=le},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(le){if(i=le,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,re=null,b=null;g.depth&&(b=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?Oo:Po,re=g.stencil?zo:Nr);const Oe={colorFormat:t.RGBA8,depthFormat:b,scaleFactor:r};f=new XRWebGLBinding(i,t),h=f.createProjectionLayer(Oe),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new vr(h.textureWidth,h.textureHeight,{format:Bi,type:Ms,depthTexture:new L0(h.textureWidth,h.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new vr(m.framebufferWidth,m.framebufferHeight,{format:Bi,type:Ms,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(le){for(let Me=0;Me<le.removed.length;Me++){const ee=le.removed[Me],re=v.indexOf(ee);re>=0&&(v[re]=null,y[re].disconnect(ee))}for(let Me=0;Me<le.added.length;Me++){const ee=le.added[Me];let re=v.indexOf(ee);if(re===-1){for(let Oe=0;Oe<y.length;Oe++)if(Oe>=v.length){v.push(ee),re=Oe;break}else if(v[Oe]===null){v[Oe]=ee,re=Oe;break}if(re===-1)break}const b=y[re];b&&b.connect(ee)}}const X=new O,$=new O;function Y(le,Me,ee){X.setFromMatrixPosition(Me.matrixWorld),$.setFromMatrixPosition(ee.matrixWorld);const re=X.distanceTo($),b=Me.projectionMatrix.elements,Oe=ee.projectionMatrix.elements,D=b[14]/(b[10]-1),Xe=b[14]/(b[10]+1),ge=(b[9]+1)/b[5],M=(b[9]-1)/b[5],V=(b[8]-1)/b[0],ve=(Oe[8]+1)/Oe[0],ce=D*V,Fe=D*ve,Se=re/(-V+ve),Ke=Se*-V;if(Me.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(Ke),le.translateZ(Se),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),b[10]===-1)le.projectionMatrix.copy(Me.projectionMatrix),le.projectionMatrixInverse.copy(Me.projectionMatrixInverse);else{const ae=D+Se,U=Xe+Se,I=ce-Ke,Z=Fe+(re-Ke),me=ge*Xe/U*ae,Re=M*Xe/U*ae;le.projectionMatrix.makePerspective(I,Z,me,Re,ae,U),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function oe(le,Me){Me===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Me.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(i===null)return;let Me=le.near,ee=le.far;_.texture!==null&&(_.depthNear>0&&(Me=_.depthNear),_.depthFar>0&&(ee=_.depthFar)),A.near=P.near=E.near=Me,A.far=P.far=E.far=ee,(z!==A.near||N!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),z=A.near,N=A.far),E.layers.mask=le.layers.mask|2,P.layers.mask=le.layers.mask|4,A.layers.mask=E.layers.mask|P.layers.mask;const re=le.parent,b=A.cameras;oe(A,re);for(let Oe=0;Oe<b.length;Oe++)oe(b[Oe],re);b.length===2?Y(A,E,P):A.projectionMatrix.copy(E.projectionMatrix),de(le,A,re)};function de(le,Me,ee){ee===null?le.matrix.copy(Me.matrixWorld):(le.matrix.copy(ee.matrixWorld),le.matrix.invert(),le.matrix.multiply(Me.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Me.projectionMatrix),le.projectionMatrixInverse.copy(Me.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Bo*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(le){c=le,h!==null&&(h.fixedFoveation=le),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=le)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)};let pe=null;function Ue(le,Me){if(u=Me.getViewerPose(l||o),x=Me,u!==null){const ee=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let re=!1;ee.length!==A.cameras.length&&(A.cameras.length=0,re=!0);for(let Oe=0;Oe<ee.length;Oe++){const D=ee[Oe];let Xe=null;if(m!==null)Xe=m.getViewport(D);else{const M=f.getViewSubImage(h,D);Xe=M.viewport,Oe===0&&(e.setRenderTargetTextures(S,M.colorTexture,h.ignoreDepthValues?void 0:M.depthStencilTexture),e.setRenderTarget(S))}let ge=R[Oe];ge===void 0&&(ge=new Xn,ge.layers.enable(Oe),ge.viewport=new Yt,R[Oe]=ge),ge.matrix.fromArray(D.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(D.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Oe===0&&(A.matrix.copy(ge.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),re===!0&&A.cameras.push(ge)}const b=i.enabledFeatures;if(b&&b.includes("depth-sensing")){const Oe=f.getDepthInformation(ee[0]);Oe&&Oe.isValid&&Oe.texture&&_.init(e,Oe,i.renderState)}}for(let ee=0;ee<y.length;ee++){const re=v[ee],b=y[ee];re!==null&&b!==void 0&&b.update(re,Me,l||o)}pe&&pe(le,Me),Me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Me}),x=null}const Be=new G0;Be.setAnimationLoop(Ue),this.setAnimationLoop=function(le){pe=le},this.dispose=function(){}}}const Er=new ts,gb=new yt;function xb(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,w0(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,S,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&m(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,S,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===li&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===li&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=e.get(p),y=S.envMap,v=S.envMapRotation;y&&(g.envMap.value=y,Er.copy(v),Er.x*=-1,Er.y*=-1,Er.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),g.envMapRotation.value.setFromMatrix4(gb.makeRotationFromEuler(Er)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===li&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vb(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const v=y.program;n.uniformBlockBinding(S,v)}function l(S,y){let v=i[S.id];v===void 0&&(x(S),v=u(S),i[S.id]=v,S.addEventListener("dispose",g));const C=y.program;n.updateUBOMapping(S,C);const w=e.render.frame;r[S.id]!==w&&(h(S),r[S.id]=w)}function u(S){const y=f();S.__bindingPointIndex=y;const v=s.createBuffer(),C=S.__size,w=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const y=i[S.id],v=S.uniforms,C=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,E=v.length;w<E;w++){const P=Array.isArray(v[w])?v[w]:[v[w]];for(let R=0,A=P.length;R<A;R++){const z=P[R];if(m(z,w,R,C)===!0){const N=z.__offset,k=Array.isArray(z.value)?z.value:[z.value];let H=0;for(let q=0;q<k.length;q++){const X=k[q],$=_(X);typeof X=="number"||typeof X=="boolean"?(z.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,N+H,z.__data)):X.isMatrix3?(z.__data[0]=X.elements[0],z.__data[1]=X.elements[1],z.__data[2]=X.elements[2],z.__data[3]=0,z.__data[4]=X.elements[3],z.__data[5]=X.elements[4],z.__data[6]=X.elements[5],z.__data[7]=0,z.__data[8]=X.elements[6],z.__data[9]=X.elements[7],z.__data[10]=X.elements[8],z.__data[11]=0):(X.toArray(z.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(S,y,v,C){const w=S.value,E=y+"_"+v;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{const P=C[E];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return C[E]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function x(S){const y=S.uniforms;let v=0;const C=16;for(let E=0,P=y.length;E<P;E++){const R=Array.isArray(y[E])?y[E]:[y[E]];for(let A=0,z=R.length;A<z;A++){const N=R[A],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,q=k.length;H<q;H++){const X=k[H],$=_(X),Y=v%C,oe=Y%$.boundary,de=Y+oe;v+=oe,de!==0&&C-de<$.storage&&(v+=C-de),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=$.storage}}}const w=v%C;return w>0&&(v+=C-w),S.__size=v,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function g(S){const y=S.target;y.removeEventListener("dispose",g);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class yb{constructor(e={}){const{canvas:t=Yg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=En,this.toneMapping=gr,this.toneMappingExposure=1;const v=this;let C=!1,w=0,E=0,P=null,R=-1,A=null;const z=new Yt,N=new Yt;let k=null;const H=new xt(0);let q=0,X=t.width,$=t.height,Y=1,oe=null,de=null;const pe=new Yt(0,0,X,$),Ue=new Yt(0,0,X,$);let Be=!1;const le=new yl;let Me=!1,ee=!1;this.transmissionResolutionScale=1;const re=new yt,b=new yt,Oe=new O,D=new Yt,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function M(){return P===null?Y:1}let V=n;function ve(B,se){return t.getContext(B,se)}try{const B={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xf}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",$e,!1),V===null){const se="webgl2";if(V=ve(se,B),V===null)throw ve(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let ce,Fe,Se,Ke,ae,U,I,Z,me,Re,we,je,ze,be,Ge,K,_e,W,Q,he,Ne,He,Ze,j;function De(){ce=new R_(V),ce.init(),He=new ub(V,ce),Fe=new M_(V,ce,e,He),Se=new cb(V,ce),Fe.reverseDepthBuffer&&h&&Se.buffers.depth.setReversed(!0),Ke=new L_(V),ae=new $2,U=new lb(V,ce,Se,ae,Fe,He,Ke),I=new S_(v),Z=new A_(v),me=new zx(V),Ze=new __(V,me),Re=new C_(V,me,Ke,Ze),we=new D_(V,Re,me,Ke),Q=new I_(V,Fe,U),K=new w_(ae),je=new j2(v,I,Z,ce,Fe,Ze,K),ze=new xb(v,ae),be=new Z2,Ge=new ib(ce),W=new y_(v,I,Z,Se,we,m,c),_e=new ob(v,we,Fe),j=new vb(V,Ke,Fe,Se),he=new b_(V,ce,Ke),Ne=new P_(V,ce,Ke),Ke.programs=je.programs,v.capabilities=Fe,v.extensions=ce,v.properties=ae,v.renderLists=be,v.shadowMap=_e,v.state=Se,v.info=Ke}De();const fe=new mb(v,V);this.xr=fe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const B=ce.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){const B=ce.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(B){B!==void 0&&(Y=B,this.setSize(X,$,!1))},this.getSize=function(B){return B.set(X,$)},this.setSize=function(B,se,J=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=B,$=se,t.width=Math.floor(B*Y),t.height=Math.floor(se*Y),J===!0&&(t.style.width=B+"px",t.style.height=se+"px"),this.setViewport(0,0,B,se)},this.getDrawingBufferSize=function(B){return B.set(X*Y,$*Y).floor()},this.setDrawingBufferSize=function(B,se,J){X=B,$=se,Y=J,t.width=Math.floor(B*J),t.height=Math.floor(se*J),this.setViewport(0,0,B,se)},this.getCurrentViewport=function(B){return B.copy(z)},this.getViewport=function(B){return B.copy(pe)},this.setViewport=function(B,se,J,Ae){B.isVector4?pe.set(B.x,B.y,B.z,B.w):pe.set(B,se,J,Ae),Se.viewport(z.copy(pe).multiplyScalar(Y).round())},this.getScissor=function(B){return B.copy(Ue)},this.setScissor=function(B,se,J,Ae){B.isVector4?Ue.set(B.x,B.y,B.z,B.w):Ue.set(B,se,J,Ae),Se.scissor(N.copy(Ue).multiplyScalar(Y).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(B){Se.setScissorTest(Be=B)},this.setOpaqueSort=function(B){oe=B},this.setTransparentSort=function(B){de=B},this.getClearColor=function(B){return B.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor.apply(W,arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha.apply(W,arguments)},this.clear=function(B=!0,se=!0,J=!0){let Ae=0;if(B){let ue=!1;if(P!==null){const Je=P.texture.format;ue=Je===Zf||Je===Kf||Je===$f}if(ue){const Je=P.texture.type,st=Je===Ms||Je===Nr||Je===Va||Je===zo||Je===Yf||Je===jf,ct=W.getClearColor(),pt=W.getClearAlpha(),vt=ct.r,Mt=ct.g,gt=ct.b;st?(x[0]=vt,x[1]=Mt,x[2]=gt,x[3]=pt,V.clearBufferuiv(V.COLOR,0,x)):(_[0]=vt,_[1]=Mt,_[2]=gt,_[3]=pt,V.clearBufferiv(V.COLOR,0,_))}else Ae|=V.COLOR_BUFFER_BIT}se&&(Ae|=V.DEPTH_BUFFER_BIT),J&&(Ae|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),W.dispose(),be.dispose(),Ge.dispose(),ae.dispose(),I.dispose(),Z.dispose(),we.dispose(),Ze.dispose(),j.dispose(),je.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",yi),fe.removeEventListener("sessionend",rn),yn.stop()};function Pe(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Qe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const B=Ke.autoReset,se=_e.enabled,J=_e.autoUpdate,Ae=_e.needsUpdate,ue=_e.type;De(),Ke.autoReset=B,_e.enabled=se,_e.autoUpdate=J,_e.needsUpdate=Ae,_e.type=ue}function $e(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ut(B){const se=B.target;se.removeEventListener("dispose",ut),At(se)}function At(B){$t(B),ae.remove(B)}function $t(B){const se=ae.get(B).programs;se!==void 0&&(se.forEach(function(J){je.releaseProgram(J)}),B.isShaderMaterial&&je.releaseShaderCache(B))}this.renderBufferDirect=function(B,se,J,Ae,ue,Je){se===null&&(se=Xe);const st=ue.isMesh&&ue.matrixWorld.determinant()<0,ct=Vn(B,se,J,Ae,ue);Se.setMaterial(Ae,st);let pt=J.index,vt=1;if(Ae.wireframe===!0){if(pt=Re.getWireframeAttribute(J),pt===void 0)return;vt=2}const Mt=J.drawRange,gt=J.attributes.position;let Tt=Mt.start*vt,zt=(Mt.start+Mt.count)*vt;Je!==null&&(Tt=Math.max(Tt,Je.start*vt),zt=Math.min(zt,(Je.start+Je.count)*vt)),pt!==null?(Tt=Math.max(Tt,0),zt=Math.min(zt,pt.count)):gt!=null&&(Tt=Math.max(Tt,0),zt=Math.min(zt,gt.count));const on=zt-Tt;if(on<0||on===1/0)return;Ze.setup(ue,Ae,ct,J,pt);let an,Vt=he;if(pt!==null&&(an=me.get(pt),Vt=Ne,Vt.setIndex(an)),ue.isMesh)Ae.wireframe===!0?(Se.setLineWidth(Ae.wireframeLinewidth*M()),Vt.setMode(V.LINES)):Vt.setMode(V.TRIANGLES);else if(ue.isLine){let _t=Ae.linewidth;_t===void 0&&(_t=1),Se.setLineWidth(_t*M()),ue.isLineSegments?Vt.setMode(V.LINES):ue.isLineLoop?Vt.setMode(V.LINE_LOOP):Vt.setMode(V.LINE_STRIP)}else ue.isPoints?Vt.setMode(V.POINTS):ue.isSprite&&Vt.setMode(V.TRIANGLES);if(ue.isBatchedMesh)if(ue._multiDrawInstances!==null)Vt.renderMultiDrawInstances(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount,ue._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Vt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{const _t=ue._multiDrawStarts,Ln=ue._multiDrawCounts,Kt=ue._multiDrawCount,hi=pt?me.get(pt).bytesPerElement:1,ss=ae.get(Ae).currentProgram.getUniforms();for(let xe=0;xe<Kt;xe++)ss.setValue(V,"_gl_DrawID",xe),Vt.render(_t[xe]/hi,Ln[xe])}else if(ue.isInstancedMesh)Vt.renderInstances(Tt,on,ue.count);else if(J.isInstancedBufferGeometry){const _t=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ln=Math.min(J.instanceCount,_t);Vt.renderInstances(Tt,on,Ln)}else Vt.render(Tt,on)};function Pt(B,se,J){B.transparent===!0&&B.side===Ti&&B.forceSinglePass===!1?(B.side=li,B.needsUpdate=!0,qn(B,se,J),B.side=_s,B.needsUpdate=!0,qn(B,se,J),B.side=Ti):qn(B,se,J)}this.compile=function(B,se,J=null){J===null&&(J=B),p=Ge.get(J),p.init(se),y.push(p),J.traverseVisible(function(ue){ue.isLight&&ue.layers.test(se.layers)&&(p.pushLight(ue),ue.castShadow&&p.pushShadow(ue))}),B!==J&&B.traverseVisible(function(ue){ue.isLight&&ue.layers.test(se.layers)&&(p.pushLight(ue),ue.castShadow&&p.pushShadow(ue))}),p.setupLights();const Ae=new Set;return B.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;const Je=ue.material;if(Je)if(Array.isArray(Je))for(let st=0;st<Je.length;st++){const ct=Je[st];Pt(ct,J,ue),Ae.add(ct)}else Pt(Je,J,ue),Ae.add(Je)}),y.pop(),p=null,Ae},this.compileAsync=function(B,se,J=null){const Ae=this.compile(B,se,J);return new Promise(ue=>{function Je(){if(Ae.forEach(function(st){ae.get(st).currentProgram.isReady()&&Ae.delete(st)}),Ae.size===0){ue(B);return}setTimeout(Je,10)}ce.get("KHR_parallel_shader_compile")!==null?Je():setTimeout(Je,10)})};let Et=null;function Nt(B){Et&&Et(B)}function yi(){yn.stop()}function rn(){yn.start()}const yn=new G0;yn.setAnimationLoop(Nt),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(B){Et=B,fe.setAnimationLoop(B),B===null?yn.stop():yn.start()},fe.addEventListener("sessionstart",yi),fe.addEventListener("sessionend",rn),this.render=function(B,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(se),se=fe.getCamera()),B.isScene===!0&&B.onBeforeRender(v,B,se,P),p=Ge.get(B,y.length),p.init(se),y.push(p),b.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),le.setFromProjectionMatrix(b),ee=this.localClippingEnabled,Me=K.init(this.clippingPlanes,ee),g=be.get(B,S.length),g.init(),S.push(g),fe.enabled===!0&&fe.isPresenting===!0){const Je=v.xr.getDepthSensingMesh();Je!==null&&An(Je,se,-1/0,v.sortObjects)}An(B,se,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(oe,de),ge=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ge&&W.addToRenderList(g,B),this.info.render.frame++,Me===!0&&K.beginShadows();const J=p.state.shadowsArray;_e.render(J,B,se),Me===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();const Ae=g.opaque,ue=g.transmissive;if(p.setupLights(),se.isArrayCamera){const Je=se.cameras;if(ue.length>0)for(let st=0,ct=Je.length;st<ct;st++){const pt=Je[st];Ri(Ae,ue,B,pt)}ge&&W.render(B);for(let st=0,ct=Je.length;st<ct;st++){const pt=Je[st];ni(g,B,pt,pt.viewport)}}else ue.length>0&&Ri(Ae,ue,B,se),ge&&W.render(B),ni(g,B,se);P!==null&&E===0&&(U.updateMultisampleRenderTarget(P),U.updateRenderTargetMipmap(P)),B.isScene===!0&&B.onAfterRender(v,B,se),Ze.resetDefaultState(),R=-1,A=null,y.pop(),y.length>0?(p=y[y.length-1],Me===!0&&K.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function An(B,se,J,Ae){if(B.visible===!1)return;if(B.layers.test(se.layers)){if(B.isGroup)J=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(se);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||le.intersectsSprite(B)){Ae&&D.setFromMatrixPosition(B.matrixWorld).applyMatrix4(b);const st=we.update(B),ct=B.material;ct.visible&&g.push(B,st,ct,J,D.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||le.intersectsObject(B))){const st=we.update(B),ct=B.material;if(Ae&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),D.copy(B.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),D.copy(st.boundingSphere.center)),D.applyMatrix4(B.matrixWorld).applyMatrix4(b)),Array.isArray(ct)){const pt=st.groups;for(let vt=0,Mt=pt.length;vt<Mt;vt++){const gt=pt[vt],Tt=ct[gt.materialIndex];Tt&&Tt.visible&&g.push(B,st,Tt,J,D.z,gt)}}else ct.visible&&g.push(B,st,ct,J,D.z,null)}}const Je=B.children;for(let st=0,ct=Je.length;st<ct;st++)An(Je[st],se,J,Ae)}function ni(B,se,J,Ae){const ue=B.opaque,Je=B.transmissive,st=B.transparent;p.setupLightsView(J),Me===!0&&K.setGlobalState(v.clippingPlanes,J),Ae&&Se.viewport(z.copy(Ae)),ue.length>0&&Rn(ue,se,J),Je.length>0&&Rn(Je,se,J),st.length>0&&Rn(st,se,J),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ri(B,se,J,Ae){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Ae.id]===void 0&&(p.state.transmissionRenderTarget[Ae.id]=new vr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?qo:Ms,minFilter:Ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const Je=p.state.transmissionRenderTarget[Ae.id],st=Ae.viewport||z;Je.setSize(st.z*v.transmissionResolutionScale,st.w*v.transmissionResolutionScale);const ct=v.getRenderTarget();v.setRenderTarget(Je),v.getClearColor(H),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),ge&&W.render(J);const pt=v.toneMapping;v.toneMapping=gr;const vt=Ae.viewport;if(Ae.viewport!==void 0&&(Ae.viewport=void 0),p.setupLightsView(Ae),Me===!0&&K.setGlobalState(v.clippingPlanes,Ae),Rn(B,J,Ae),U.updateMultisampleRenderTarget(Je),U.updateRenderTargetMipmap(Je),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let gt=0,Tt=se.length;gt<Tt;gt++){const zt=se[gt],on=zt.object,an=zt.geometry,Vt=zt.material,_t=zt.group;if(Vt.side===Ti&&on.layers.test(Ae.layers)){const Ln=Vt.side;Vt.side=li,Vt.needsUpdate=!0,_n(on,J,Ae,an,Vt,_t),Vt.side=Ln,Vt.needsUpdate=!0,Mt=!0}}Mt===!0&&(U.updateMultisampleRenderTarget(Je),U.updateRenderTargetMipmap(Je))}v.setRenderTarget(ct),v.setClearColor(H,q),vt!==void 0&&(Ae.viewport=vt),v.toneMapping=pt}function Rn(B,se,J){const Ae=se.isScene===!0?se.overrideMaterial:null;for(let ue=0,Je=B.length;ue<Je;ue++){const st=B[ue],ct=st.object,pt=st.geometry,vt=Ae===null?st.material:Ae,Mt=st.group;ct.layers.test(J.layers)&&_n(ct,se,J,pt,vt,Mt)}}function _n(B,se,J,Ae,ue,Je){B.onBeforeRender(v,se,J,Ae,ue,Je),B.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ue.onBeforeRender(v,se,J,Ae,B,Je),ue.transparent===!0&&ue.side===Ti&&ue.forceSinglePass===!1?(ue.side=li,ue.needsUpdate=!0,v.renderBufferDirect(J,se,Ae,ue,B,Je),ue.side=_s,ue.needsUpdate=!0,v.renderBufferDirect(J,se,Ae,ue,B,Je),ue.side=Ti):v.renderBufferDirect(J,se,Ae,ue,B,Je),B.onAfterRender(v,se,J,Ae,ue,Je)}function qn(B,se,J){se.isScene!==!0&&(se=Xe);const Ae=ae.get(B),ue=p.state.lights,Je=p.state.shadowsArray,st=ue.state.version,ct=je.getParameters(B,ue.state,Je,se,J),pt=je.getProgramCacheKey(ct);let vt=Ae.programs;Ae.environment=B.isMeshStandardMaterial?se.environment:null,Ae.fog=se.fog,Ae.envMap=(B.isMeshStandardMaterial?Z:I).get(B.envMap||Ae.environment),Ae.envMapRotation=Ae.environment!==null&&B.envMap===null?se.environmentRotation:B.envMapRotation,vt===void 0&&(B.addEventListener("dispose",ut),vt=new Map,Ae.programs=vt);let Mt=vt.get(pt);if(Mt!==void 0){if(Ae.currentProgram===Mt&&Ae.lightsStateVersion===st)return Ci(B,ct),Mt}else ct.uniforms=je.getUniforms(B),B.onBeforeCompile(ct,v),Mt=je.acquireProgram(ct,pt),vt.set(pt,Mt),Ae.uniforms=ct.uniforms;const gt=Ae.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(gt.clippingPlanes=K.uniform),Ci(B,ct),Ae.needsLights=Pi(B),Ae.lightsStateVersion=st,Ae.needsLights&&(gt.ambientLightColor.value=ue.state.ambient,gt.lightProbe.value=ue.state.probe,gt.directionalLights.value=ue.state.directional,gt.directionalLightShadows.value=ue.state.directionalShadow,gt.spotLights.value=ue.state.spot,gt.spotLightShadows.value=ue.state.spotShadow,gt.rectAreaLights.value=ue.state.rectArea,gt.ltc_1.value=ue.state.rectAreaLTC1,gt.ltc_2.value=ue.state.rectAreaLTC2,gt.pointLights.value=ue.state.point,gt.pointLightShadows.value=ue.state.pointShadow,gt.hemisphereLights.value=ue.state.hemi,gt.directionalShadowMap.value=ue.state.directionalShadowMap,gt.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,gt.spotShadowMap.value=ue.state.spotShadowMap,gt.spotLightMatrix.value=ue.state.spotLightMatrix,gt.spotLightMap.value=ue.state.spotLightMap,gt.pointShadowMap.value=ue.state.pointShadowMap,gt.pointShadowMatrix.value=ue.state.pointShadowMatrix),Ae.currentProgram=Mt,Ae.uniformsList=null,Mt}function Cn(B){if(B.uniformsList===null){const se=B.currentProgram.getUniforms();B.uniformsList=ll.seqWithValue(se.seq,B.uniforms)}return B.uniformsList}function Ci(B,se){const J=ae.get(B);J.outputColorSpace=se.outputColorSpace,J.batching=se.batching,J.batchingColor=se.batchingColor,J.instancing=se.instancing,J.instancingColor=se.instancingColor,J.instancingMorph=se.instancingMorph,J.skinning=se.skinning,J.morphTargets=se.morphTargets,J.morphNormals=se.morphNormals,J.morphColors=se.morphColors,J.morphTargetsCount=se.morphTargetsCount,J.numClippingPlanes=se.numClippingPlanes,J.numIntersection=se.numClipIntersection,J.vertexAlphas=se.vertexAlphas,J.vertexTangents=se.vertexTangents,J.toneMapping=se.toneMapping}function Vn(B,se,J,Ae,ue){se.isScene!==!0&&(se=Xe),U.resetTextureUnits();const Je=se.fog,st=Ae.isMeshStandardMaterial?se.environment:null,ct=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:fi,pt=(Ae.isMeshStandardMaterial?Z:I).get(Ae.envMap||st),vt=Ae.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Mt=!!J.attributes.tangent&&(!!Ae.normalMap||Ae.anisotropy>0),gt=!!J.morphAttributes.position,Tt=!!J.morphAttributes.normal,zt=!!J.morphAttributes.color;let on=gr;Ae.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(on=v.toneMapping);const an=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Vt=an!==void 0?an.length:0,_t=ae.get(Ae),Ln=p.state.lights;if(Me===!0&&(ee===!0||B!==A)){const bt=B===A&&Ae.id===R;K.setState(Ae,B,bt)}let Kt=!1;Ae.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==Ln.state.version||_t.outputColorSpace!==ct||ue.isBatchedMesh&&_t.batching===!1||!ue.isBatchedMesh&&_t.batching===!0||ue.isBatchedMesh&&_t.batchingColor===!0&&ue.colorTexture===null||ue.isBatchedMesh&&_t.batchingColor===!1&&ue.colorTexture!==null||ue.isInstancedMesh&&_t.instancing===!1||!ue.isInstancedMesh&&_t.instancing===!0||ue.isSkinnedMesh&&_t.skinning===!1||!ue.isSkinnedMesh&&_t.skinning===!0||ue.isInstancedMesh&&_t.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&_t.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&_t.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&_t.instancingMorph===!1&&ue.morphTexture!==null||_t.envMap!==pt||Ae.fog===!0&&_t.fog!==Je||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==K.numPlanes||_t.numIntersection!==K.numIntersection)||_t.vertexAlphas!==vt||_t.vertexTangents!==Mt||_t.morphTargets!==gt||_t.morphNormals!==Tt||_t.morphColors!==zt||_t.toneMapping!==on||_t.morphTargetsCount!==Vt)&&(Kt=!0):(Kt=!0,_t.__version=Ae.version);let hi=_t.currentProgram;Kt===!0&&(hi=qn(Ae,se,ue));let ss=!1,xe=!1,Ce=!1;const it=hi.getUniforms(),rt=_t.uniforms;if(Se.useProgram(hi.program)&&(ss=!0,xe=!0,Ce=!0),Ae.id!==R&&(R=Ae.id,xe=!0),ss||A!==B){Se.buffers.depth.getReversed()?(re.copy(B.projectionMatrix),$g(re),Kg(re),it.setValue(V,"projectionMatrix",re)):it.setValue(V,"projectionMatrix",B.projectionMatrix),it.setValue(V,"viewMatrix",B.matrixWorldInverse);const dt=it.map.cameraPosition;dt!==void 0&&dt.setValue(V,Oe.setFromMatrixPosition(B.matrixWorld)),Fe.logarithmicDepthBuffer&&it.setValue(V,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(Ae.isMeshPhongMaterial||Ae.isMeshToonMaterial||Ae.isMeshLambertMaterial||Ae.isMeshBasicMaterial||Ae.isMeshStandardMaterial||Ae.isShaderMaterial)&&it.setValue(V,"isOrthographic",B.isOrthographicCamera===!0),A!==B&&(A=B,xe=!0,Ce=!0)}if(ue.isSkinnedMesh){it.setOptional(V,ue,"bindMatrix"),it.setOptional(V,ue,"bindMatrixInverse");const bt=ue.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),it.setValue(V,"boneTexture",bt.boneTexture,U))}ue.isBatchedMesh&&(it.setOptional(V,ue,"batchingTexture"),it.setValue(V,"batchingTexture",ue._matricesTexture,U),it.setOptional(V,ue,"batchingIdTexture"),it.setValue(V,"batchingIdTexture",ue._indirectTexture,U),it.setOptional(V,ue,"batchingColorTexture"),ue._colorsTexture!==null&&it.setValue(V,"batchingColorTexture",ue._colorsTexture,U));const ht=J.morphAttributes;if((ht.position!==void 0||ht.normal!==void 0||ht.color!==void 0)&&Q.update(ue,J,hi),(xe||_t.receiveShadow!==ue.receiveShadow)&&(_t.receiveShadow=ue.receiveShadow,it.setValue(V,"receiveShadow",ue.receiveShadow)),Ae.isMeshGouraudMaterial&&Ae.envMap!==null&&(rt.envMap.value=pt,rt.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),Ae.isMeshStandardMaterial&&Ae.envMap===null&&se.environment!==null&&(rt.envMapIntensity.value=se.environmentIntensity),xe&&(it.setValue(V,"toneMappingExposure",v.toneMappingExposure),_t.needsLights&&Gn(rt,Ce),Je&&Ae.fog===!0&&ze.refreshFogUniforms(rt,Je),ze.refreshMaterialUniforms(rt,Ae,Y,$,p.state.transmissionRenderTarget[B.id]),ll.upload(V,Cn(_t),rt,U)),Ae.isShaderMaterial&&Ae.uniformsNeedUpdate===!0&&(ll.upload(V,Cn(_t),rt,U),Ae.uniformsNeedUpdate=!1),Ae.isSpriteMaterial&&it.setValue(V,"center",ue.center),it.setValue(V,"modelViewMatrix",ue.modelViewMatrix),it.setValue(V,"normalMatrix",ue.normalMatrix),it.setValue(V,"modelMatrix",ue.matrixWorld),Ae.isShaderMaterial||Ae.isRawShaderMaterial){const bt=Ae.uniformsGroups;for(let dt=0,Ut=bt.length;dt<Ut;dt++){const gn=bt[dt];j.update(gn,hi),j.bind(gn,hi)}}return hi}function Gn(B,se){B.ambientLightColor.needsUpdate=se,B.lightProbe.needsUpdate=se,B.directionalLights.needsUpdate=se,B.directionalLightShadows.needsUpdate=se,B.pointLights.needsUpdate=se,B.pointLightShadows.needsUpdate=se,B.spotLights.needsUpdate=se,B.spotLightShadows.needsUpdate=se,B.rectAreaLights.needsUpdate=se,B.hemisphereLights.needsUpdate=se}function Pi(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(B,se,J){ae.get(B.texture).__webglTexture=se,ae.get(B.depthTexture).__webglTexture=J;const Ae=ae.get(B);Ae.__hasExternalTextures=!0,Ae.__autoAllocateDepthBuffer=J===void 0,Ae.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(B,se){const J=ae.get(B);J.__webglFramebuffer=se,J.__useDefaultFramebuffer=se===void 0};const mn=V.createFramebuffer();this.setRenderTarget=function(B,se=0,J=0){P=B,w=se,E=J;let Ae=!0,ue=null,Je=!1,st=!1;if(B){const pt=ae.get(B);if(pt.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(V.FRAMEBUFFER,null),Ae=!1;else if(pt.__webglFramebuffer===void 0)U.setupRenderTarget(B);else if(pt.__hasExternalTextures)U.rebindTextures(B,ae.get(B.texture).__webglTexture,ae.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){const gt=B.depthTexture;if(pt.__boundDepthTexture!==gt){if(gt!==null&&ae.has(gt)&&(B.width!==gt.image.width||B.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(B)}}const vt=B.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(st=!0);const Mt=ae.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Mt[se])?ue=Mt[se][J]:ue=Mt[se],Je=!0):B.samples>0&&U.useMultisampledRTT(B)===!1?ue=ae.get(B).__webglMultisampledFramebuffer:Array.isArray(Mt)?ue=Mt[J]:ue=Mt,z.copy(B.viewport),N.copy(B.scissor),k=B.scissorTest}else z.copy(pe).multiplyScalar(Y).floor(),N.copy(Ue).multiplyScalar(Y).floor(),k=Be;if(J!==0&&(ue=mn),Se.bindFramebuffer(V.FRAMEBUFFER,ue)&&Ae&&Se.drawBuffers(B,ue),Se.viewport(z),Se.scissor(N),Se.setScissorTest(k),Je){const pt=ae.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+se,pt.__webglTexture,J)}else if(st){const pt=ae.get(B.texture),vt=se;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.__webglTexture,J,vt)}else if(B!==null&&J!==0){const pt=ae.get(B.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pt.__webglTexture,J)}R=-1},this.readRenderTargetPixels=function(B,se,J,Ae,ue,Je,st){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=ae.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&st!==void 0&&(ct=ct[st]),ct){Se.bindFramebuffer(V.FRAMEBUFFER,ct);try{const pt=B.texture,vt=pt.format,Mt=pt.type;if(!Fe.textureFormatReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=B.width-Ae&&J>=0&&J<=B.height-ue&&V.readPixels(se,J,Ae,ue,He.convert(vt),He.convert(Mt),Je)}finally{const pt=P!==null?ae.get(P).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(B,se,J,Ae,ue,Je,st){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=ae.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&st!==void 0&&(ct=ct[st]),ct){const pt=B.texture,vt=pt.format,Mt=pt.type;if(!Fe.textureFormatReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=B.width-Ae&&J>=0&&J<=B.height-ue){Se.bindFramebuffer(V.FRAMEBUFFER,ct);const gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.bufferData(V.PIXEL_PACK_BUFFER,Je.byteLength,V.STREAM_READ),V.readPixels(se,J,Ae,ue,He.convert(vt),He.convert(Mt),0);const Tt=P!==null?ae.get(P).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,Tt);const zt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await jg(V,zt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Je),V.deleteBuffer(gt),V.deleteSync(zt),Je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(B,se=null,J=0){B.isTexture!==!0&&(So("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,B=arguments[1]);const Ae=Math.pow(2,-J),ue=Math.floor(B.image.width*Ae),Je=Math.floor(B.image.height*Ae),st=se!==null?se.x:0,ct=se!==null?se.y:0;U.setTexture2D(B,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,st,ct,ue,Je),Se.unbindTexture()};const Pn=V.createFramebuffer(),is=V.createFramebuffer();this.copyTextureToTexture=function(B,se,J=null,Ae=null,ue=0,Je=null){B.isTexture!==!0&&(So("WebGLRenderer: copyTextureToTexture function signature has changed."),Ae=arguments[0]||null,B=arguments[1],se=arguments[2],Je=arguments[3]||0,J=null),Je===null&&(ue!==0?(So("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Je=ue,ue=0):Je=0);let st,ct,pt,vt,Mt,gt,Tt,zt,on;const an=B.isCompressedTexture?B.mipmaps[Je]:B.image;if(J!==null)st=J.max.x-J.min.x,ct=J.max.y-J.min.y,pt=J.isBox3?J.max.z-J.min.z:1,vt=J.min.x,Mt=J.min.y,gt=J.isBox3?J.min.z:0;else{const ht=Math.pow(2,-ue);st=Math.floor(an.width*ht),ct=Math.floor(an.height*ht),B.isDataArrayTexture?pt=an.depth:B.isData3DTexture?pt=Math.floor(an.depth*ht):pt=1,vt=0,Mt=0,gt=0}Ae!==null?(Tt=Ae.x,zt=Ae.y,on=Ae.z):(Tt=0,zt=0,on=0);const Vt=He.convert(se.format),_t=He.convert(se.type);let Ln;se.isData3DTexture?(U.setTexture3D(se,0),Ln=V.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(U.setTexture2DArray(se,0),Ln=V.TEXTURE_2D_ARRAY):(U.setTexture2D(se,0),Ln=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,se.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,se.unpackAlignment);const Kt=V.getParameter(V.UNPACK_ROW_LENGTH),hi=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ss=V.getParameter(V.UNPACK_SKIP_PIXELS),xe=V.getParameter(V.UNPACK_SKIP_ROWS),Ce=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,an.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,an.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,vt),V.pixelStorei(V.UNPACK_SKIP_ROWS,Mt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,gt);const it=B.isDataArrayTexture||B.isData3DTexture,rt=se.isDataArrayTexture||se.isData3DTexture;if(B.isDepthTexture){const ht=ae.get(B),bt=ae.get(se),dt=ae.get(ht.__renderTarget),Ut=ae.get(bt.__renderTarget);Se.bindFramebuffer(V.READ_FRAMEBUFFER,dt.__webglFramebuffer),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let gn=0;gn<pt;gn++)it&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.get(B).__webglTexture,ue,gt+gn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.get(se).__webglTexture,Je,on+gn)),V.blitFramebuffer(vt,Mt,st,ct,Tt,zt,st,ct,V.DEPTH_BUFFER_BIT,V.NEAREST);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ue!==0||B.isRenderTargetTexture||ae.has(B)){const ht=ae.get(B),bt=ae.get(se);Se.bindFramebuffer(V.READ_FRAMEBUFFER,Pn),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,is);for(let dt=0;dt<pt;dt++)it?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ht.__webglTexture,ue,gt+dt):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ht.__webglTexture,ue),rt?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,bt.__webglTexture,Je,on+dt):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,bt.__webglTexture,Je),ue!==0?V.blitFramebuffer(vt,Mt,st,ct,Tt,zt,st,ct,V.COLOR_BUFFER_BIT,V.NEAREST):rt?V.copyTexSubImage3D(Ln,Je,Tt,zt,on+dt,vt,Mt,st,ct):V.copyTexSubImage2D(Ln,Je,Tt,zt,vt,Mt,st,ct);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else rt?B.isDataTexture||B.isData3DTexture?V.texSubImage3D(Ln,Je,Tt,zt,on,st,ct,pt,Vt,_t,an.data):se.isCompressedArrayTexture?V.compressedTexSubImage3D(Ln,Je,Tt,zt,on,st,ct,pt,Vt,an.data):V.texSubImage3D(Ln,Je,Tt,zt,on,st,ct,pt,Vt,_t,an):B.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Je,Tt,zt,st,ct,Vt,_t,an.data):B.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Je,Tt,zt,an.width,an.height,Vt,an.data):V.texSubImage2D(V.TEXTURE_2D,Je,Tt,zt,st,ct,Vt,_t,an);V.pixelStorei(V.UNPACK_ROW_LENGTH,Kt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,hi),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ss),V.pixelStorei(V.UNPACK_SKIP_ROWS,xe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ce),Je===0&&se.generateMipmaps&&V.generateMipmap(Ln),Se.unbindTexture()},this.copyTextureToTexture3D=function(B,se,J=null,Ae=null,ue=0){return B.isTexture!==!0&&(So("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Ae=arguments[1]||null,B=arguments[2],se=arguments[3],ue=arguments[4]||0),So('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(B,se,J,Ae,ue)},this.initRenderTarget=function(B){ae.get(B).__webglFramebuffer===void 0&&U.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?U.setTextureCube(B,0):B.isData3DTexture?U.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?U.setTexture2DArray(B,0):U.setTexture2D(B,0),Se.unbindTexture()},this.resetState=function(){w=0,E=0,P=null,Se.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Zt._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=g=>{let p;const S=y=>{const v=y.context;if(p||v.state==="closed"||!v.createScriptProcessor)return;const C=v.createScriptProcessor(2048,2,2);C.onaudioprocess=({inputBuffer:w})=>{const E=w.getChannelData(0),P=w.getChannelData(1),R=new Float32Array(E.length*2);for(let A=0;A<E.length;++A)R[2*A]=E[A],R[2*A+1]=P[A];g(w.sampleRate,R.buffer)},y.connect(C),c.call(C,v.destination),p=()=>{C.onaudioprocess=null,y.disconnect(C),C.disconnect()}};o=S;for(const y of r)S(y);return()=>{o===S&&(o=void 0),p?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:g,disconnect:p}=a;a.connect=function(S,...y){const v=this.context;if(S!==v.destination)return g.call(this,S,...y);let C=i.get(v);if(!C){try{C=v.createGain(),C.gain.value=n(),g.call(C,S)}catch{return g.call(this,S,...y)}i.set(v,C),r.add(C),o?.(C)}return g.call(this,C,...y),S},a.disconnect=function(...S){const y=i.get(this.context);if(!y||S[0]!==this.context.destination)return p.apply(this,S);try{p.call(this,y,...S.slice(1))}catch(v){if(v.name!=="InvalidAccessError")throw v;return p.apply(this,S)}try{return p.apply(this,S)}catch(v){if(v.name!=="InvalidAccessError")throw v}}}const l=globalThis.HTMLMediaElement?.prototype,u=new WeakMap,f=new Set;let h;if(l){let S=function(C){let w=u.get(C);return w||(w={volume:g.get.call(C),muted:p.get.call(C)},u.set(C,w),f.add(new WeakRef(C))),w},y=function(C){const w=S(C),E=n(),P=w.volume*E,R=w.muted||E===0;g.get.call(C)!==P&&g.set.call(C,P),p.get.call(C)!==R&&p.set.call(C,R)};var x=S,_=y;const g=Object.getOwnPropertyDescriptor(l,"volume"),p=Object.getOwnPropertyDescriptor(l,"muted");for(const[C,w]of[["volume",g],["muted",p]])Object.defineProperty(l,C,{...w,set(E){const P=S(this);w.set.call(this,E),P[C]=w.get.call(this),y(this)}});const v=l.play;l.play=function(...C){return y(this),v.apply(this,C)},h=()=>{for(const C of document.querySelectorAll("audio, video"))S(C);for(const C of f){const w=C.deref();w?y(w):f.delete(C)}}}const m=()=>{for(const g of r)g.context.state==="closed"?r.delete(g):g.gain.value=n();h?.()};s.__summerSetBoardSilent=g=>{t!==g&&(t=g,m())},s.__summerSetGameAudio=(g,p)=>(e.muted=!!g,e.volume=Number.isFinite(p)?Math.max(0,Math.min(1,p)):1,s.__summerGameAudioState={...e},m(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function _b(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function bb(s){return _b(s)}const Nu=.28,yo=4,Lp=(s,e)=>s+65536*e;function Mb(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function wb(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(S,y,v)=>Math.max(0,Math.min(r-1,Math.floor((S-y)*r/Math.max(v-y,1e-5)))),l=S=>c(S,n.x,i.x),u=S=>c(S,n.z,i.z),f=new Ai;function h(S){f.a.fromBufferAttribute(e,t?t.getX(S):S),f.b.fromBufferAttribute(e,t?t.getX(S+1):S+1),f.c.fromBufferAttribute(e,t?t.getX(S+2):S+2)}const{start:m,count:x}=s.drawRange,_=Math.min(t?.count??e.count,m+x);for(let S=m;S+2<_;S+=3){h(S);const{a:y,b:v,c:C}=f,w=l(Math.min(y.x,v.x,C.x)),E=l(Math.max(y.x,v.x,C.x)),P=u(Math.min(y.z,v.z,C.z)),R=u(Math.max(y.z,v.z,C.z));if((E-w+1)*(R-P+1)>64)a.push(S);else for(let A=w;A<=E;A++)for(let z=P;z<=R;z++)o[A+z*r].push(S)}const g=new Un,p=new yt;return(S,y)=>{g.copy(S).applyMatrix4(p.copy(y).invert());function v(E){return h(E),f.a.applyMatrix4(y),f.b.applyMatrix4(y),f.c.applyMatrix4(y),S.intersectsTriangle(f)}const C=l(g.max.x),w=u(g.max.z);for(let E=l(g.min.x);E<=C;E++)for(let P=u(g.min.z);P<=w;P++)if(o[E+P*r].some(v))return!0;return a.some(v)}}function j0(s,e){const t=new Map,n=[],i=[],r=new O,o=new O,a=new yt,c=new Un,l=new WeakMap;let u=0,f=-1/0;function h(g,p,S,y,v,C){g.getCenter(r).applyMatrix4(p),g.getSize(o).multiplyScalar(.5);const w=p.elements,E=Math.abs(w[1])*o.x+Math.abs(w[5])*o.y+Math.abs(w[9])*o.z;if(E<.025&&C?.userData.collision!==!0||!Number.isFinite(E+r.x+r.y+r.z))return;const P=n[u]??={};P.x=r.x,P.z=r.z,P.bottom=r.y-E,P.top=r.y+E,P.playerOnly=v;const R=Math.hypot(w[0],w[2]),A=P.u=R>1e-5?w[0]/R:1,z=P.v=R>1e-5?w[2]/R:0,N=(pe,Ue)=>Math.abs(pe*w[0]+Ue*w[2])*o.x+Math.abs(pe*w[4]+Ue*w[6])*o.y+Math.abs(pe*w[8]+Ue*w[10])*o.z;if(P.width=N(A,z),P.depth=N(-z,A),!Number.isFinite(P.width+P.depth)||Math.max(P.width,P.depth)<.035)return;P.round=y||S&&Math.abs(P.width-P.depth)<.12*Math.max(P.width,P.depth),y&&(P.width=Math.min(E*.36,Math.max(P.width,P.depth)));const k=Math.abs(w[1])+Math.abs(w[9])>1e-4,H=C&&!S&&C.geometry.type!=="BoxGeometry";C&&(k||H&&Math.max(P.width,P.depth)>.65)&&(P.geometry=C.geometry,(P.matrix??=new yt).copy(p)),u++;const q=(P.round?P.width:Math.abs(A)*P.width+Math.abs(z)*P.depth)+Nu,X=(P.round?P.width:Math.abs(z)*P.width+Math.abs(A)*P.depth)+Nu,$=Math.floor((P.x-q)/yo),Y=Math.floor((P.x+q)/yo),oe=Math.floor((P.z-X)/yo),de=Math.floor((P.z+X)/yo);if(!Number.isSafeInteger($)||!Number.isSafeInteger(oe)||!Number.isSafeInteger(Y)||!Number.isSafeInteger(de)||(Y-$+1)*(de-oe+1)>64){i.push(P);return}for(let pe=$;pe<=Y;pe++)for(let Ue=oe;Ue<=de;Ue++){const Be=Lp(pe,Ue),le=t.get(Be);le?le.push(P):t.set(Be,[P])}}function m(g,p){const S=g.geometry;if(!S.attributes.position||!S.drawRange.count)return;if(g.userData.collision!==!0){const v=C=>C.visible&&C.opacity>.05&&(!C.transparent||C.depthWrite||C.opacity>.8);if(Array.isArray(g.material)?!g.material.some(v):!v(g.material))return}if(S.boundingBox||S.computeBoundingBox(),!S.boundingBox||S.boundingBox.isEmpty())return;const y=S.type==="SphereGeometry"||S.type==="CylinderGeometry"||S.type==="CapsuleGeometry";if(g instanceof Wi)for(let v=0;v<g.count;v++)g.getMatrixAt(v,a),h(S.boundingBox,a.premultiply(g.matrixWorld),y,!1,p,g);else if(g instanceof Za){const v=g.skeleton?.bones[0],C=g.skeleton?.boneInverses[0];v&&C&&g.bindMode===Qu?(v.updateWorldMatrix(!0,!1),a.multiplyMatrices(v.matrixWorld,C).multiply(g.bindMatrix)):a.copy(g.matrixWorld),h(S.boundingBox,a,!0,!0,p)}else h(S.boundingBox,g.matrixWorld,y,!1,p,g)}function x(g,p){if(!(!g.visible||g.userData.collision===!1||g.userData.decoration===!0)){g instanceof lt&&m(g,p);for(const S of g.children)x(S,p)}}function _(g){f=g;for(const[p,S]of t)S.length?S.length=0:t.delete(p);for(let p=0;p<u;p++)n[p].geometry=void 0;i.length=u=0;for(const{node:p,playerOnly:S}of e)p.parent!==s||!p.visible||(p.updateWorldMatrix(!0,!0),x(p,S))}return(g,p,S,y,v,C)=>{if(!e.length)return!1;f!==g&&_(g);function w(E){if(!C&&E.playerOnly||y+.06>=E.top||y+v+.13<=E.bottom||Mb(E,p,S)>=Nu)return!1;if(E.geometry&&E.matrix){const R=E.geometry;let A=l.get(R);return A||(A=wb(R),l.set(R,A)),c.min.set(p-.24,y+.06,S-.24),c.max.set(p+.24,y+v+.13,S+.24),A(c,E.matrix)}return!0}return!!t.get(Lp(Math.floor(p/yo),Math.floor(S/yo)))?.some(w)||i.some(w)}}function Sb(){const s=document.querySelector("#app"),e=new yb({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new T0,i=new Xn(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>St.ground(a,c,l),collisions:(a,c,l,u)=>!1,solids:j0(n,[]),blocks(a,c,l,u){if(St.collisions(a,c,l,u))return!0;for(const[f,h]of St.parts)if(!gh.has(f)&&h.value.blocks?.(a,c,l,u))return!0;return St.solids(St.time,a,c,l??St.ground(a,c),u??1.62,l===void 0?void 0:St.player?.position)}}}const St=Sb(),gh=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),Eb=new Set(["boat","rowing","rowingChallenge"]);function Ip(s,e){return gh.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof tt||t instanceof lt))}function Dp(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===St.scene&&n.removeFromParent()}function Tb(){const s=new Map,e=[];let t=!1;const n=new Set(St.scene.children),{ground:i,collisions:r,time:o}=St,{background:a,fog:c,environment:l}=St.scene,u=St.player?.snapshot(),{enabled:f,type:h,autoUpdate:m,needsUpdate:x}=St.renderer.shadowMap,_=St.camera.clone(),g=St.canvas.parentElement,p=new Set(Array.from(g.children));queueMicrotask(()=>{if(!t){for(const[C,w]of[...s].reverse())St.parts.get(C)!==w&&Dp(w,C);Object.assign(St,{ground:i,collisions:r,time:o}),Object.assign(St.scene,{background:a,fog:c,environment:l}),Object.assign(St.renderer.shadowMap,{enabled:f,type:h,autoUpdate:m,needsUpdate:x}),u&&St.player?.restore(u),St.camera.copy(_,!1);for(const C of[...St.scene.children])n.has(C)||C.removeFromParent();for(const C of Array.from(g.children))p.has(C)||C.remove()}});function S(C,w,...E){if(s.has(C))throw new Error("Duplicate part: "+C);const P=St.parts.get(C),R=P?.create===w&&P.args.length===E.length&&E.every((N,k)=>Object.is(N,P.args[k])),A=St.scene.children.length,z=R?P:{create:w,args:E,value:w(...E),nodes:St.scene.children.slice(A)};if(!R){const N=Ip(C,z);for(const k of N)k.userData.summerPart=C;St.bridge&&e.push(...N)}return s.set(C,z),z.value}function y(C,w,E,P){for(const[k,H]of s){const q=St.parts.get(k);if(!q||q===H||k==="player")continue;const X=q.value,$=H.value;X.snapshot&&$.restore&&$.restore(X.snapshot())}C&&St.player!==C&&(u?C.restore(u):St.nativeCapture&&C.restore({...C.snapshot(),nativeCapture:!0}));const R=s.get("game"),A=R&&R!==St.parts.get("game")?1/60:0;St.bridge&&P?.(A,St.bridge.getMode()==="play");const z=[];for(const[k,H]of s){if(gh.has(k)||Eb.has(k)||H.value.blocks||H.value.collision===!1)continue;const q=H.args.includes(St.blocks);for(const X of H.nodes)z.push({node:X,playerOnly:q})}const N=j0(St.scene,z);t=!0;for(const[k,H]of[...St.parts].reverse())s.get(k)!==H&&Dp(H,k,!!C);St.player=C,St.parts=s,St.solids=N,St.build=E,St.renderer.shadowMap.needsUpdate=!0,Object.assign(St.options,w),St.bridge?St.bridge.refreshSceneTree():St.bridge=bb(St.options);for(const k of e)k.parent&&E(k);return n.size,cancelAnimationFrame(St.frame),St.bridge}function v(C){for(const w of C){const E=w.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[P,R]of St.parts){if(P.toLowerCase().replace(/s$/,"")!==E)continue;const A=Ip(P,R)[0];if(A)return A}}}return{view:St,part:S,commit:y,subject:v,current:()=>St.parts===s}}function Ab(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new sn;let l=0;for(let u=0;u<s.length;++u){const f=s[u];let h=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0;const f=[];for(let h=0;h<s.length;++h){const m=s[h].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+u);u+=s[h].attributes.position.count}c.setIndex(f)}for(const u in r){const f=Np(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){const m=[];for(let _=0;_<o[u].length;++_)m.push(o[u][_][h]);const x=Np(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}return c}function Np(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new pn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){const _=u.getComponent(h,x);a.setComponent(h+f,x,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Up(s,e){if(e===yg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Cf||e===p0){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Cf)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class $0 extends Zo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ib(t)}),this.register(function(t){return new Db(t)}),this.register(function(t){return new Vb(t)}),this.register(function(t){return new Gb(t)}),this.register(function(t){return new Wb(t)}),this.register(function(t){return new Ub(t)}),this.register(function(t){return new Fb(t)}),this.register(function(t){return new kb(t)}),this.register(function(t){return new zb(t)}),this.register(function(t){return new Lb(t)}),this.register(function(t){return new Ob(t)}),this.register(function(t){return new Nb(t)}),this.register(function(t){return new Hb(t)}),this.register(function(t){return new Bb(t)}),this.register(function(t){return new Cb(t)}),this.register(function(t){return new Xb(t)}),this.register(function(t){return new qb(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ba.extractUrlBase(e);o=Ba.resolveURL(l,this.path)}else o=Ba.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new H0(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===K0){try{o[Ht.KHR_BINARY_GLTF]=new Yb(e)}catch(f){i&&i(f);return}r=JSON.parse(o[Ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new oM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Ht.KHR_MATERIALS_UNLIT:o[f]=new Pb;break;case Ht.KHR_DRACO_MESH_COMPRESSION:o[f]=new jb(r,this.dracoLoader);break;case Ht.KHR_TEXTURE_TRANSFORM:o[f]=new $b;break;case Ht.KHR_MESH_QUANTIZATION:o[f]=new Kb;break;default:h.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Rb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Cb{constructor(e){this.parser=e,this.name=Ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new xt(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],fi);const f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new zr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new V0(u),l.distance=f;break;case"spot":l=new _x(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Gs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Pb{constructor(){this.name=Ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Tn}extendParams(e,t,n){const i=[];e.color=new xt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],fi),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,En))}return Promise.all(i)}}class Lb{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Ib{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new et(a,a)}return Promise.all(r)}}class Db{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Nb{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Ub{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new xt(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],fi)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,En)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Fb{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class kb{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new xt().setRGB(a[0],a[1],a[2],fi),Promise.all(r)}}class zb{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Ob{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new xt().setRGB(a[0],a[1],a[2],fi),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,En)),Promise.all(r)}}class Bb{constructor(e){this.parser=e,this.name=Ht.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Hb{constructor(e){this.parser=e,this.name=Ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Es}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Vb{constructor(e){this.parser=e,this.name=Ht.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Gb{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Wb{constructor(e){this.parser=e,this.name=Ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Xb{constructor(e){this.name=Ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,f=i.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,f,h,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(u*f);return o.decodeGltfBuffer(new Uint8Array(m),u,f,h,i.mode,i.filter),m})})}else return null}}class qb{constructor(e){this.name=Ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==zi.TRIANGLES&&l.mode!==zi.TRIANGLE_STRIP&&l.mode!==zi.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,m=[];for(const x of f){const _=new yt,g=new O,p=new ws,S=new O(1,1,1),y=new Wi(x.geometry,x.material,h);for(let v=0;v<h;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&S.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,_.compose(g,p,S));for(const v in c)if(v==="_COLOR_0"){const C=c[v];y.instanceColor=new Lf(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&x.geometry.setAttribute(v,c[v]);fn.prototype.copy.call(y,x),this.parser.assignFinalMaterial(y),m.push(y)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}}const K0="glTF",Sa=12,Fp={JSON:1313821514,BIN:5130562};class Yb{constructor(e){this.name=Ht.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Sa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==K0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Sa,r=new DataView(e,Sa);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Fp.JSON){const l=new Uint8Array(e,Sa+o,a);this.content=n.decode(l)}else if(c===Fp.BIN){const l=Sa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class jb{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const f=Of[u]||u.toLowerCase();a[f]=o[u]}for(const u in e.attributes){const f=Of[u]||u.toLowerCase();if(o[u]!==void 0){const h=n.accessors[e.attributes[u]],m=Do[h.componentType];l[f]=m.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){i.decodeDracoFile(u,function(m){for(const x in m.attributes){const _=m.attributes[x],g=c[x];g!==void 0&&(_.normalized=g)}f(m)},a,l,fi,h)})})}}class $b{constructor(){this.name=Ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Kb{constructor(){this.name=Ht.KHR_MESH_QUANTIZATION}}class Z0 extends tc{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,f=(n-t)/u,h=f*f,m=h*f,x=e*l,_=x-l,g=-2*m+3*h,p=m-h,S=1-g,y=p-h+f;for(let v=0;v!==a;v++){const C=o[_+v+a],w=o[_+v+c]*u,E=o[x+v+a],P=o[x+v]*u;r[v]=S*C+y*w+g*E+p*P}return r}}const Zb=new ws;class Jb extends Z0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Zb.fromArray(r).normalize().toArray(r),r}}const zi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Do={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kp={9728:ui,9729:vi,9984:s0,9985:il,9986:Ia,9987:Ws},zp={33071:dr,33648:hl,10497:bs},Uu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Qb={CUBICSPLINE:void 0,LINEAR:Wa,STEP:Ga},Fu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new On({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:_s})),s.DefaultMaterial}function Tr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function tM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const f=e[l];if(n){const h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(h)}if(i){const h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(h)}if(r){const h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],f=l[1],h=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=h),s.morphTargetsRelative=!0,s})}function nM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iM(s){let e;const t=s.extensions&&s.extensions[Ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ku(t.attributes):e=s.indices+":"+ku(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ku(s.targets[n]);return e}function ku(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Bf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const rM=new yt;class oM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Rb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new uh(this.options.manager):this.textureLoader=new Sx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new H0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Tr(r,a,i),Gs(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ht.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Ba.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Uu[i.type],a=Do[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new pn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Uu[i.type],l=Do[i.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,x=i.normalized===!0;let _,g;if(m&&m!==f){const p=Math.floor(h/m),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=t.cache.get(S);y||(_=new l(a,p*m,i.count*m/u),y=new eh(_,m/u),t.cache.add(S,y)),g=new Fr(y,c,h%m/u,x)}else a===null?_=new l(i.count*c):_=new l(a,h,i.count*c),g=new pn(_,c,x);if(i.sparse!==void 0){const p=Uu.SCALAR,S=Do[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,C=new S(o[1],y,i.sparse.count*p),w=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new pn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,P=C.length;E<P;E++){const R=C[E];if(g.setX(R,w[E*c]),c>=2&&g.setY(R,w[E*c+1]),c>=3&&g.setZ(R,w[E*c+2]),c>=4&&g.setW(R,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=x}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return u.magFilter=kp[h.magFilter]||vi,u.minFilter=kp[h.minFilter]||Ws,u.wrapS=zp[h.wrapS]||bs,u.wrapT=zp[h.wrapT]||bs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ui&&u.minFilter!==vi,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;const h=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(f){return new Promise(function(h,m){let x=h;t.isImageBitmapLoader===!0&&(x=function(_){const g=new Sn(_);g.needsUpdate=!0,h(g)}),t.load(Ba.resolveURL(f,r.path),x,void 0,m)})}).then(function(f){return l===!0&&a.revokeObjectURL(c),Gs(f,o),f.userData.mimeType=o.mimeType||sM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ht.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new P0,Vi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new _l,Vi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return On}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Ht.KHR_MATERIALS_UNLIT]){const f=i[Ht.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),l.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new xt(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const h=f.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],fi),a.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",f.baseColorTexture,En)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ti);const u=r.alphaMode||Fu.OPAQUE;if(u===Fu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Fu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Tn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new et(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Tn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Tn){const f=r.emissiveFactor;a.emissive=new xt().setRGB(f[0],f[1],f[2],fi)}return r.emissiveTexture!==void 0&&o!==Tn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,En)),Promise.all(l).then(function(){const f=new o(a);return r.name&&(f.name=r.name),Gs(f,r),t.associations.set(f,{materials:e}),r.extensions&&Tr(i,f,r),f})}createUniqueName(e){const t=un.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Op(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=iM(l),f=i[u];if(f)o.push(f.promise);else{let h;l.extensions&&l.extensions[Ht.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Op(new sn,l,t),i[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?eM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let m=0,x=u.length;m<x;m++){const _=u[m],g=o[m];let p;const S=l[m];if(g.mode===zi.TRIANGLES||g.mode===zi.TRIANGLE_STRIP||g.mode===zi.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Za(_,S):new lt(_,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===zi.TRIANGLE_STRIP?p.geometry=Up(p.geometry,p0):g.mode===zi.TRIANGLE_FAN&&(p.geometry=Up(p.geometry,Cf));else if(g.mode===zi.LINES)p=new sh(_,S);else if(g.mode===zi.LINE_STRIP)p=new ih(_,S);else if(g.mode===zi.LINE_LOOP)p=new E1(_,S);else if(g.mode===zi.POINTS)p=new rh(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&nM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Gs(p,r),g.extensions&&Tr(i,p,g),t.assignFinalMaterial(p),f.push(p)}for(let m=0,x=f.length;m<x;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return r.extensions&&Tr(i,f[0],r),f[0];const h=new tt;r.extensions&&Tr(i,h,r),t.associations.set(h,{meshes:e});for(let m=0,x=f.length;m<x;m++)h.add(f[m]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xn(ti.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gs(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const f=o[l];if(f){a.push(f);const h=new yt;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new nh(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let f=0,h=i.channels.length;f<h;f++){const m=i.channels[f],x=i.samplers[m.sampler],_=m.target,g=_.node,p=i.parameters!==void 0?i.parameters[x.input]:x.input,S=i.parameters!==void 0?i.parameters[x.output]:x.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(x),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){const h=f[0],m=f[1],x=f[2],_=f[3],g=f[4],p=[];for(let S=0,y=h.length;S<y;S++){const v=h[S],C=m[S],w=x[S],E=_[S],P=g[S];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const R=n._createAnimationTracks(v,C,w,E,P);if(R)for(let A=0;A<R.length;A++)p.push(R[A])}return new hx(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(h,rM)});for(let m=0,x=f.length;m<x;m++)u.add(f[m]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new C0:l.length>1?u=new tt:l.length===1?u=l[0]:u=new fn,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=o),Gs(u,r),r.extensions&&Tr(n,u,r),r.matrix!==void 0){const f=new yt;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new tt;n.name&&(r.name=i.createUniqueName(n.name)),Gs(r,n),n.extensions&&Tr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,f=c.length;u<f;u++)r.add(c[u]);const l=u=>{const f=new Map;for(const[h,m]of i.associations)(h instanceof Vi||h instanceof Sn)&&f.set(h,m);return u.traverse(h=>{const m=i.associations.get(h);m!=null&&f.set(h,m)}),f};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];ar[r.path]===ar.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(ar[r.path]){case ar.weights:l=Vo;break;case ar.rotation:l=Go;break;case ar.position:case ar.scale:l=Wo;break;default:switch(n.itemSize){case 1:l=Vo;break;case 2:case 3:default:l=Wo;break}break}const u=i.interpolation!==void 0?Qb[i.interpolation]:Wa,f=this._getArrayFromAccessor(n);for(let h=0,m=c.length;h<m;h++){const x=new l(c[h]+"."+ar[r.path],t.array,f,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Bf(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Go?Jb:Z0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function aM(s,e,t){const n=e.attributes,i=new Un;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){const u=Bf(Do[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){const f=r[l];if(f.POSITION!==void 0){const h=t.json.accessors[f.POSITION],m=h.min,x=h.max;if(m!==void 0&&x!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(x[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(x[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(x[2]))),h.normalized){const _=Bf(Do[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ns;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Op(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Of[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Zt.workingColorSpace!==fi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Zt.workingColorSpace}" not supported.`),Gs(s,e),aM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?tM(s,e.targets,t):s})}const Zi=Math.PI*2,Qt=(s,e,t)=>Math.min(t,Math.max(e,s)),ms=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),ft=(s,e)=>s+Math.random()*(e-s);function _o(s,e,t){let n=(e-s+Math.PI)%Zi;return n<0&&(n+=Zi),n-=Math.PI,s+n*t}function Bp(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function Ea(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const gs=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],Hp=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],cM=()=>{let s=Math.random();for(const e of Hp)if(s-=e.weight,s<=0)return e;return Hp[0]},zu="untitled-farm-save-v1",Ta=[1,2,4,8],lM=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
.farm-chip{display:flex;align-items:center;gap:8px;font-weight:800;white-space:nowrap;pointer-events:none}
.farm-leaf{width:1.05em;height:1.05em;flex:none;display:inline-block;vertical-align:-0.16em}
.farm-wallet{position:absolute;left:16px;top:14px;display:flex;flex-direction:column;align-items:flex-start;gap:7px;pointer-events:none}
.farm-coin{position:relative;display:flex;align-items:center;gap:8px;padding:5px 20px 5px 7px;border-radius:999px;background:linear-gradient(#9a6634,#74461f);border:3px solid #fbe9bd;box-shadow:0 4px 0 rgba(70,40,15,.45),0 10px 20px rgba(30,60,20,.22);color:#fff9e6;font-size:27px;font-weight:900;letter-spacing:.5px;text-shadow:0 2px 0 #4a2a10,0 3px 0 rgba(40,20,6,.35);transform-origin:35% 50%}
.farm-coin .badge{display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:radial-gradient(#fffef6,#f3e3bd);box-shadow:inset 0 -2px 0 rgba(120,85,40,.3)}
.farm-coin .v{min-width:44px;text-align:left}
.farm-lvl{padding:3px 13px;border-radius:999px;border:2.5px solid #e2b25f;background:linear-gradient(#fffdf4,#f8ecd0);box-shadow:0 3px 0 rgba(120,85,40,.25);font-size:13px;color:#7a5a36}
.farm-status{position:absolute;right:16px;top:14px;display:flex;flex-direction:column;align-items:flex-end;gap:7px;pointer-events:none}
.farm-clock{padding:5px 15px 5px 10px;border-radius:999px;border:3px solid #fbe9bd;background:linear-gradient(#8a5a2e,#6b4320);box-shadow:0 4px 0 rgba(70,40,15,.45),0 10px 20px rgba(30,60,20,.2);font-size:16px;color:#fff9e6;text-shadow:0 2px 0 #4a2a10}
.farm-pantry{display:flex;gap:11px;padding:4px 14px;border-radius:14px;border:2.5px solid #e2b25f;background:rgba(255,249,234,.9);box-shadow:0 3px 0 rgba(120,85,40,.22);font-size:13px;color:#6d4a26}
.farm-pantry span{display:flex;align-items:center;gap:3px}
.farm-pantry b{font-size:14px;color:#4f3318}
.farm-goal{position:absolute;left:50%;top:14px;transform:translateX(-50%);transform-origin:50% 50%;padding:5px 20px 5px 7px;font-size:15px;border-radius:999px;border:3px solid #fff8e2;background:linear-gradient(#ffd96e,#ffb53e);box-shadow:0 4px 0 #c97c1e,0 10px 20px rgba(40,50,20,.2);color:#5a3412;max-width:54vw}
.farm-goal .g-ico{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:radial-gradient(#fffef6,#ffe9b0);box-shadow:inset 0 -2px 0 rgba(160,100,30,.25);flex:none}
.farm-goal b{color:#b0560f}
.farm-toast{position:absolute;left:50%;top:74px;transform:translateX(-50%);background:rgba(84,52,26,.94);color:#fff8e8;padding:8px 22px;border-radius:999px;border:2.5px solid #fbe9bd;font-size:15px;font-weight:800;white-space:nowrap;opacity:0;pointer-events:none;box-shadow:0 6px 18px rgba(0,0,0,.28);transition:opacity .15s}
.farm-seeds{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:10px;padding:10px 12px 7px;border-radius:24px;background:linear-gradient(rgba(126,80,40,.9),rgba(96,57,25,.92));border:3px solid #f6e2b6;box-shadow:0 6px 0 rgba(60,35,15,.35),0 12px 24px rgba(20,40,10,.25);pointer-events:none}
.farm-seed{position:relative;width:104px;padding:9px 6px 6px;border-radius:18px;border:3px solid #fff7e2;background:linear-gradient(#fffbf2,#f2e2c2);box-shadow:0 4px 0 rgba(90,55,25,.4);font-family:inherit;color:#5a3a1c;cursor:pointer;pointer-events:auto;display:flex;flex-direction:column;align-items:center;line-height:1.12;transition:transform .14s cubic-bezier(.3,1.6,.5,1),background .14s,border-color .14s,box-shadow .14s,opacity .14s;outline:none}
.farm-seed .ico{font-size:27px;line-height:1.1;filter:drop-shadow(0 2px 0 rgba(90,55,25,.18))}
.farm-seed .nm{font-size:12.5px;font-weight:900;margin-top:2px}
.farm-seed .pr{font-size:11px;font-weight:800;color:#8a6a44;margin-top:2px}
.farm-seed .pr b{color:#2f8a3c}
.farm-seed .key{position:absolute;left:-7px;top:-8px;width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;background:radial-gradient(#7bd46a,#46a53f);color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 0 rgba(30,80,30,.5)}
.farm-seed.sel{background:linear-gradient(#fffef2,#ffeeb0);border-color:#ffd24a;box-shadow:0 5px 0 #cf8f25,0 12px 20px rgba(30,50,20,.28);transform:translateY(-9px) scale(1.04)}
.farm-seed.sel::after{content:'';position:absolute;left:50%;top:-13px;width:12px;height:12px;background:#ffd24a;border-radius:3px;transform:translateX(-50%) rotate(45deg);box-shadow:-2px -2px 0 #fffef2}
.farm-seed.off{opacity:.55;filter:saturate(.5)}
.farm-seed.off.sel{opacity:.85}
.farm-hint{position:absolute;left:16px;bottom:16px;max-width:330px;font-size:12px;font-weight:800;line-height:1.9;color:#5a3a1c;background:rgba(255,249,234,.86);border:2.5px solid #e2b25f;padding:7px 12px;border-radius:16px;box-shadow:0 3px 0 rgba(120,85,40,.2);pointer-events:none}
.farm-hint kbd{display:inline-block;background:#fff;border:2px solid #c9a36a;border-bottom-width:3px;border-radius:7px;padding:0 5px;margin:0 2px 0 0;font-family:inherit;font-size:11px;font-weight:900;color:#5a3a1c;line-height:1.35}
.farm-hint i{font-style:normal;color:#b0771c;margin:0 6px 0 1px}
.farm-prompt{position:absolute;left:0;top:0;display:none;align-items:center;background:#fffaf0;border:3px solid #8a5a2e;border-radius:999px;padding:5px 16px 5px 6px;font-size:15px;font-weight:900;color:#53351a;white-space:nowrap;box-shadow:0 4px 0 rgba(90,55,25,.35),0 10px 18px rgba(0,0,0,.2);pointer-events:none;will-change:transform}
.farm-prompt.soft{background:rgba(255,250,240,.9);border-color:#c9a36a;color:#806a4e;font-size:13.5px;padding:4px 13px}
.farm-prompt.alert{background:#fff0c2;border-color:#ff9d2e;box-shadow:0 4px 0 rgba(180,100,20,.4),0 0 0 5px rgba(255,200,80,.35),0 10px 18px rgba(0,0,0,.2)}
.farm-prompt kbd{display:inline-flex;align-items:center;justify-content:center;min-width:27px;height:27px;background:radial-gradient(#7bd46a,#43a53f);color:#fff;border:2px solid #fff;border-radius:50%;padding:0 6px;margin-right:8px;font-family:inherit;font-size:14px;font-weight:900;box-shadow:0 2px 0 #2f7a2a}
.farm-prompt .gain{color:#2f8a3c;margin-left:6px}
.farm-prompt .cost{color:#b0771c;margin-left:6px}
.farm-prompt .bar{display:inline-block;width:64px;height:8px;border-radius:99px;background:#e6d7b8;margin-left:8px;overflow:hidden;vertical-align:middle;border:1px solid #cdb487}
.farm-prompt .bar i{display:block;height:100%;background:linear-gradient(#8fe06a,#58b94a);border-radius:99px}
.farm-bubble{position:absolute;left:0;top:0;display:none;font-size:30px;line-height:1;pointer-events:none;filter:drop-shadow(0 3px 0 rgba(60,30,10,.35));will-change:transform}
.farm-float{position:absolute;left:0;top:0;font-weight:900;font-size:20px;white-space:nowrap;color:#fff;pointer-events:none;text-shadow:0 2px 0 #5a3416,0 3px 0 rgba(40,20,6,.6),0 0 10px rgba(255,255,255,.6);will-change:transform,opacity}
.farm-vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 72%,rgba(25,45,15,.16) 100%)}
.farm-tools{display:flex;gap:6px;pointer-events:auto}
.farm-tool{font-family:inherit;font-weight:900;font-size:13px;color:#5a3a1c;padding:4px 11px;border-radius:999px;border:2.5px solid #e2b25f;background:linear-gradient(#fffdf4,#f8ecd0);box-shadow:0 3px 0 rgba(120,85,40,.25);cursor:pointer;outline:none;line-height:1.35;white-space:nowrap}
.farm-tool:hover{background:linear-gradient(#fffef8,#ffefc9)}
.farm-tool:active{transform:translateY(2px);box-shadow:none}
.farm-tool.off{opacity:.55;filter:grayscale(.45)}
.farm-paused{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);padding:12px 32px;border-radius:24px;background:rgba(70,45,22,.78);border:3px solid #fbe9bd;color:#fff9e6;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.32);pointer-events:none;display:none}
.farm-paused b{display:block;font-size:30px;font-weight:900;letter-spacing:1px;text-shadow:0 2px 0 #4a2a10}
.farm-paused small{display:block;margin-top:3px;font-size:13px;font-weight:800;opacity:.85}
.farm-intro{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:auto;z-index:30;background:radial-gradient(ellipse at 50% 30%, rgba(255,253,235,.18), rgba(40,70,35,.18) 60%, rgba(20,35,15,.42));backdrop-filter:blur(1.5px);transition:opacity .45s ease, transform .45s ease}
.farm-intro.hide{opacity:0;pointer-events:none;transform:scale(1.02)}
.farm-intro-card{position:relative;text-align:center;padding:28px 42px 24px;border-radius:34px;background:linear-gradient(180deg,#fffaf0 0%,#f7ecd2 100%);border:4px solid #f6e2b6;box-shadow:0 10px 0 rgba(90,58,28,.22),0 24px 50px rgba(20,40,10,.28);max-width:min(560px,88vw);color:#5a3a1c}
.farm-intro-card::before,.farm-intro-card::after{content:'🍃';position:absolute;font-size:28px;filter:drop-shadow(0 3px 0 rgba(60,40,20,.15))}
.farm-intro-card::before{left:-10px;top:18px;transform:rotate(-18deg)}
.farm-intro-card::after{right:-10px;top:18px;transform:scaleX(-1) rotate(-18deg)}
.farm-intro-leaf{display:inline-block;width:34px;height:34px;margin-bottom:4px;animation:farm-bob 2.8s ease-in-out infinite}
.farm-intro-leaf svg{width:100%;height:100%}
.farm-intro-welcome{font-size:14px;font-weight:900;letter-spacing:2.5px;text-transform:uppercase;color:#8a6a44;margin:0 0 6px}
.farm-intro-title{margin:0;font-size:58px;line-height:.95;font-weight:900;color:#4f7a2f;text-shadow:0 3px 0 #e8f3c8,0 6px 0 rgba(90,120,50,.12);letter-spacing:.5px}
.farm-intro-title span{display:block;font-size:20px;line-height:1.2;margin-top:10px;color:#b06a2a;text-shadow:none;font-weight:900;letter-spacing:1px}
.farm-intro-sub{margin:14px 0 0;font-size:14px;font-weight:800;color:#7a5f3d}
.farm-intro-icons{margin:14px 0 4px;font-size:24px;letter-spacing:8px;filter:drop-shadow(0 2px 0 rgba(90,55,25,.12))}
.farm-intro-btn{margin-top:16px;display:inline-flex;align-items:center;gap:10px;font-family:inherit;font-size:20px;font-weight:900;color:#fffaf0;background:linear-gradient(180deg,#7bc45a 0%,#4ea63a 100%);border:3px solid #f6e8b8;padding:11px 34px;border-radius:999px;box-shadow:0 5px 0 #3a7e2c,0 12px 22px rgba(40,80,20,.25);cursor:pointer;transition:transform .08s,box-shadow .08s;outline:none}
.farm-intro-btn:hover{transform:translateY(-2px);box-shadow:0 7px 0 #3a7e2c,0 16px 26px rgba(40,80,20,.28)}
.farm-intro-btn:active{transform:translateY(3px);box-shadow:0 2px 0 #3a7e2c,0 6px 12px rgba(40,80,20,.2)}
.farm-intro-btn .dot{width:10px;height:10px;border-radius:50%;background:#ffe36e;box-shadow:0 0 0 3px rgba(255,227,110,.3)}
.farm-intro-note{margin:12px 0 0;font-size:11px;font-weight:800;color:#9a8568}
.farm-intro-cloud{position:absolute;font-size:44px;opacity:.75;pointer-events:none;animation:farm-drift 8s ease-in-out infinite}
.farm-intro-cloud.c1{left:8%;top:12%;animation-delay:-1s}
.farm-intro-cloud.c2{right:8%;top:16%;animation-delay:-3.5s;font-size:36px}
.farm-intro-cloud.c3{left:14%;bottom:14%;animation-delay:-5s;font-size:30px}
@keyframes farm-bob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-7px) rotate(4deg)}}
@keyframes farm-drift{0%,100%{transform:translateX(0) translateY(0)}50%{transform:translateX(10px) translateY(-6px)}}
@media (max-width:960px){.farm-hint{display:none}.farm-seed{width:88px}.farm-goal{max-width:44vw;font-size:13px}.farm-pantry{display:none}.farm-tool{padding:4px 8px;font-size:12px}.farm-intro-title{font-size:44px}.farm-intro-card{padding:22px 24px 20px}}
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',u=(d,T)=>{const L=document.createElement(d);return L.className=T,n.appendChild(L),L};let f=540,h=!1;const m=u("div","farm-wallet"),x=document.createElement("div");x.className="farm-coin",x.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,m.appendChild(x);const _=x.querySelector(".v"),g=document.createElement("div");g.className="farm-chip farm-lvl",g.textContent="🛖 Choza · nivel 1",m.appendChild(g);const p=u("div","farm-status"),S=document.createElement("div");S.className="farm-chip farm-clock";const y=h?"🌧️":"☀️";S.innerHTML=`<span class="clock-v">${y} Día ${Math.floor(f/1440)+1} · ${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}</span>`,p.appendChild(S);const v=S.querySelector(".clock-v"),C=document.createElement("div");C.className="farm-chip farm-pantry",p.appendChild(C);const w=document.createElement("div");w.className="farm-tools",p.appendChild(w);const E=(d,T,L)=>{const G=document.createElement("button");return G.type="button",G.className="farm-tool",G.textContent=d,G.title=T,G.addEventListener("pointerdown",ne=>ne.preventDefault()),G.addEventListener("click",()=>{Zr(),L()}),w.appendChild(G),G},P=E("⏸️","Pausar (P)",()=>Yh(!Ls)),R=E("⏩ 1x","Velocidad del tiempo (T)",()=>jh()),A=E("🎵","Sonido ambiente (M)",()=>$h());E("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){Hh=!0;try{localStorage.removeItem(zu)}catch{}location.reload()}});const z=u("div","farm-chip farm-goal"),N=u("div","farm-toast"),k=u("div","farm-paused");k.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const H=u("div","farm-intro");H.innerHTML=`
    <div class="farm-intro-cloud c1">☁️</div>
    <div class="farm-intro-cloud c2">☁️</div>
    <div class="farm-intro-cloud c3">☁️</div>
    <div class="farm-intro-card">
      <div class="farm-intro-leaf">${l}</div>
      <p class="farm-intro-welcome">Bienvenido a</p>
      <h1 class="farm-intro-title">Villa Serena<span>Tu granjita acogedora</span></h1>
      <p class="farm-intro-sub">Planta, cuida animales y haz crecer tu hogar.</p>
      <div class="farm-intro-icons">🌾 🥕 🍓 🐔 🐄</div>
      <button type="button" class="farm-intro-btn" id="farm-intro-btn"><span class="dot"></span>Empezar</button>
      <p class="farm-intro-note">Toca o pulsa Enter para comenzar</p>
    </div>`;const q=H.querySelector("#farm-intro-btn"),X=u("div","farm-seeds"),$=u("div","farm-hint");$.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla/cargar <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const Y=u("div","farm-prompt"),oe=u("div","farm-water");oe.style.cssText='position:absolute;top:14px;right:14px;padding:8px 12px;border-radius:999px;background:rgba(255,250,235,.94);color:#2f6f93;font:800 14px/1 "Trebuchet MS",system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.12);pointer-events:none;z-index:6',n.appendChild(oe);const de=[];gs.forEach((d,T)=>{const L=document.createElement("button");L.type="button",L.className="farm-seed",L.innerHTML=`<span class="key">${T+1}</span><span class="ico">${d.icon}</span><span class="nm">${d.name}</span><span class="pr"><b>${d.cost} ${l}</b> → +${d.sell-d.cost}</span>`,L.addEventListener("pointerdown",G=>G.preventDefault()),L.addEventListener("click",()=>{Ps=T,mc(),Zr()}),X.appendChild(L),de.push(L)});const pe=d=>{const T=document.createElement("div");return T.className="farm-bubble",T.textContent=d,n.appendChild(T),T},Ue=pe("⬆️"),Be=(d,T,L,G=1,ne=1)=>{const te=document.createElement("canvas");te.width=d,te.height=T,L(te.getContext("2d"));const ye=new Df(te);return ye.colorSpace=En,ye.wrapS=ye.wrapT=bs,ye.repeat.set(G,ne),ye.anisotropy=4,ye},le=Be(256,256,d=>{d.fillStyle="#8ccf5c",d.fillRect(0,0,256,256);for(let G=0;G<8;G+=2)d.fillStyle="rgba(255,255,255,0.055)",d.fillRect(0,G*32,256,32);for(let G=1;G<8;G+=2)d.fillStyle="rgba(20,80,20,0.05)",d.fillRect(0,G*32,256,32);const T=Ea(7),L=["#7fc252","#97d769","#84c857","#a2dd75","#74b74c","#8fd260"];for(let G=0;G<1100;G++)d.fillStyle=L[Math.floor(T()*L.length)],d.globalAlpha=.35+T()*.4,d.fillRect(T()*256,T()*256,1.5+T()*2.5,2+T()*4);d.globalAlpha=1},15,12),Me=Be(128,128,d=>{d.fillStyle="#7c4e2d",d.fillRect(0,0,128,128);const T=Ea(21);for(let L=0;L<4;L++){const G=L*32;d.fillStyle="#61391f",d.fillRect(0,G+20,128,7),d.fillStyle="rgba(255,220,170,0.16)",d.fillRect(0,G+4,128,5)}for(let L=0;L<260;L++)d.fillStyle=T()>.5?"rgba(0,0,0,0.12)":"rgba(255,210,160,0.12)",d.fillRect(T()*128,T()*128,2,2)}),ee=(d,T,L,G,ne)=>Be(128,128,te=>{te.fillStyle=d,te.fillRect(0,0,128,128);for(let ye=0;ye<4;ye++){const Le=ye*32;te.fillStyle=L,te.fillRect(0,Le+1,128,4),te.fillStyle=T,te.fillRect(0,Le+27,128,5);for(let ke=-1;ke<5;ke++){const Ve=ke*32+(ye%2?16:0);te.fillStyle=T,te.fillRect(Ve,Le,3,32),te.fillStyle="rgba(0,0,0,0.10)",te.fillRect(Ve+3,Le+1,5,30)}}},G,ne),re=(()=>{const d=document.createElement("canvas");d.width=256,d.height=96;const T=d.getContext("2d");T.fillStyle="#f9e9c4",T.fillRect(0,0,256,96),T.strokeStyle="#9a6634",T.lineWidth=10,T.strokeRect(5,5,246,86),T.fillStyle="#6b3f1c",T.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',T.textAlign="center",T.textBaseline="middle",T.fillText("Mi Granja",128,52);const L=new Df(d);return L.colorSpace=En,L})(),b={box:new js(1,1,1),sph:new jo(1,16,12),puff:new lh(1,1),cone:new bl(1,1,12),cyl:new Gi(1,1,1,14),plane:new Ys(1,1),quad:new Ys(1,1).rotateX(-Math.PI/2),ring:new ec(.46,.6,28)},Oe=new Map,D=(d,T={})=>{const L=`${d}|${T.rough??.85}|${T.metal??0}|${T.emissive??""}|${T.ei??1}|${T.flat?1:0}|${T.map?.uuid??""}|${T.opacity??1}`;let G=Oe.get(L);return G||(G=new On({color:d,roughness:T.rough??.85,metalness:T.metal??0,flatShading:!!T.flat,map:T.map??null}),T.emissive!==void 0&&(G.emissive=new xt(T.emissive),G.emissiveIntensity=T.ei??1),T.opacity!==void 0&&(G.transparent=!0,G.opacity=T.opacity),Oe.set(L,G)),G},Xe=new Map,ge=(d,T=1)=>{const L=d+"|"+T;let G=Xe.get(L);return G||(G=new Tn({color:d,transparent:T<1,opacity:T}),Xe.set(L,G)),G},M=(d,T,L,G,ne,te,ye=1,Le=1,ke=1,Ve={})=>{const Ie=new lt(T,L);return Ie.position.set(G,ne,te),Ie.scale.set(ye,Le,ke),Ve.r&&Ie.rotation.set(Ve.r[0],Ve.r[1],Ve.r[2]),Ie.castShadow=Ve.s!==!1,Ie.receiveShadow=!!Ve.rec,d.add(Ie),Ie},V=Be(1,256,d=>{const T=d.createLinearGradient(0,0,0,256);T.addColorStop(0,"#7ec8f2"),T.addColorStop(.45,"#bfe8ff"),T.addColorStop(.78,"#eaf8ff"),T.addColorStop(1,"#f8fff0"),d.fillStyle=T,d.fillRect(0,0,1,256)});s.background=V,s.fog=new xr(14676991,28,78);const ve=new $a(15924223,8038490,1.25);s.add(ve);const ce=new zr(16773320,2.45);ce.position.set(-16,26,12),ce.target.position.set(1,0,-.5),ce.castShadow=!0,ce.shadow.mapSize.set(2048,2048),ce.shadow.camera.left=-22,ce.shadow.camera.right=22,ce.shadow.camera.top=20,ce.shadow.camera.bottom=-20,ce.shadow.camera.near=6,ce.shadow.camera.far=68,ce.shadow.bias=-6e-4,ce.shadow.normalBias=.03,s.add(ce,ce.target);const Fe=new zr(13625599,.45);Fe.position.set(18,14,-10),s.add(Fe),M(s,b.plane,D(16777215,{map:le,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const Se=[D(9161067,{flat:!0,rough:1}),D(8241248,{flat:!0,rough:1}),D(9752692,{flat:!0,rough:1})];M(s,b.sph,Se[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),M(s,b.sph,Se[1],-8,-1,-17.5,11,4.6,6,{s:!1}),M(s,b.sph,Se[2],20,-.8,-17,9,3.6,5,{s:!1}),M(s,b.sph,Se[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),M(s,b.sph,Se[2],-1,-.7,-20,14,3.6,6,{s:!1});const Ke=D(16777215,{rough:1,flat:!0,emissive:16777215,ei:.15}),ae=[],U=(d,T,L,G,ne)=>{const te=new tt;te.position.set(d,T,L),s.add(te),M(te,b.sph,Ke,0,0,0,1.8*G,.7*G,1.1*G,{s:!1}),M(te,b.sph,Ke,-1.2*G,-.05*G,.2*G,1.2*G,.55*G,.9*G,{s:!1}),M(te,b.sph,Ke,1.25*G,-.05*G,-.1*G,1.3*G,.58*G,.95*G,{s:!1}),M(te,b.sph,Ke,.3*G,.22*G,-.1*G,1*G,.5*G,.8*G,{s:!1}),ae.push({g:te,baseX:d,sp:ne,phase:Math.random()*Math.PI*2})};U(-18,14,-28,1.2,.08),U(-2,15.5,-34,1.6,.05),U(16,13.5,-30,1.1,.07),U(28,16,-36,1.8,.04),U(-32,15,-35,1.4,.045);const I=D(14204810,{rough:1,flat:!0}),Z=D(13610616,{rough:1,flat:!0});M(s,b.box,I,-3.8,.015,-.2,2.2,.03,4.2,{s:!1,rec:!0,r:[0,.08,0]}),M(s,b.box,Z,-1.4,.015,2.2,2.6,.03,1.6,{s:!1,rec:!0,r:[0,-.12,0]}),M(s,b.box,I,-6.2,.015,-1.2,1.8,.03,3.8,{s:!1,rec:!0}),M(s,b.box,Z,4.6,.015,3.2,3.2,.03,1.5,{s:!1,rec:!0,r:[0,.18,0]}),M(s,b.box,I,-9.2,.015,4.8,1.4,.03,2.6,{s:!1,rec:!0,r:[0,-.35,0]});const me=D(14275270,{rough:1,flat:!0});for(let d=0;d<5;d++)M(s,b.cyl,me,-4.6-d*.55,.03,1.1+d*.52,.28,.06,.24,{s:!1,rec:!0,r:[0,d*.5,0]});const Re=[],we=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],je=.3;let ze=!1;const be={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},Ge=(d,T)=>{if(ze){const L=d-60,G=T-60;return!!(L<-2.75||L>2.75||G<-2.2||G>2.35||be.bed&&L>-2.8&&L<-1&&G>-2.5&&G<-.2||be.table&&Math.hypot(L-.2,G-.1)<.85||be.kitchen&&L>-3&&L<-1.4&&G>.9&&G<1.8||L>1.45&&L<2.8&&G>-2.3&&G<-1.2)}if(d<-14.5||d>16.5||T<-11.5||T>11.5)return!0;for(const L of we)if(d>L.x1-je&&d<L.x2+je&&T>L.z1-je&&T<L.z2+je)return!0;for(const L of Re){const G=d-L.x,ne=T-L.z,te=L.r+je;if(G*G+ne*ne<te*te)return!0}if(d>6.1&&d<12.9&&T>-3.6&&T<4.3){const L=d>6.78&&d<12.22&&T>-2.98&&T<3.62,G=d>8.86&&d<10.34&&T>3.3;if(!L&&!G)return!0}return!1},K=D(9067062),_e=[D(5810251,{flat:!0,rough:1}),D(7060824,{flat:!0,rough:1}),D(4888132,{flat:!0,rough:1})],W=(d,T,L,G)=>{const ne=new tt;ne.position.set(d,0,T),s.add(ne),M(ne,b.cyl,K,0,.8*L,0,.17*L,1.6*L,.17*L);const te=_e[G%3],ye=_e[(G+1)%3];M(ne,b.puff,te,0,2.3*L,0,1.15*L,.95*L,1.15*L),M(ne,b.puff,ye,.7*L,1.9*L,.25*L,.75*L,.65*L,.75*L,{s:!1}),M(ne,b.puff,te,-.65*L,2*L,-.2*L,.72*L,.62*L,.72*L,{s:!1}),M(ne,b.puff,ye,.1*L,3*L,-.15*L,.68*L,.58*L,.68*L,{s:!1})};W(-15,-12,1.6,0),W(-9.5,-13.5,1.45,1),W(-3.8,-14.2,1.7,2),W(2.6,-14.6,1.5,0),W(8.5,-13.2,1.6,1),W(14.5,-12.6,1.8,2),W(19.5,-13.4,1.5,0),W(-11.2,-6.6,1.05,1),W(-2.2,-9.4,1.1,2),W(4.3,-9,1,0),W(13.7,-8.2,1.15,1),W(15.3,-3.4,.95,2),W(-13.4,.4,1.1,0),W(16.4,4.6,.95,1),Re.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const Q=Ea(31),he=[D(14272674,{rough:1}),D(13482131,{rough:1}),D(14865328,{rough:1})],Ne=(d,T)=>M(s,b.cyl,he[Math.floor(Q()*3)],d+(Q()-.5)*.14,.045,T+(Q()-.5)*.1,.42+Q()*.1,.09,.38+Q()*.08,{r:[0,Q()*3,0],s:!1,rec:!0});for(let d=-2.95;d<5.25;d+=.74)Ne(-6.2,d);for(let d=-5.45;d<12.3;d+=.74)Ne(d,5.6);Ne(9.6,4.95),Ne(9.6,4.35);const He=new tt;He.position.set(10.2,0,6.6),s.add(He);const Ze=new lt(new ch(1,30),D(6078688,{rough:.25,metal:.15,emissive:1926272,ei:.35}));Ze.rotation.x=-Math.PI/2,Ze.position.y=.03,Ze.scale.set(1.85,1.25,1),Ze.receiveShadow=!0,He.add(Ze);const j=D(12105130,{flat:!0,rough:1});for(let d=0;d<7;d++){const T=d/7*Zi+.3;M(He,b.puff,d%2?j:D(13026232,{flat:!0,rough:1}),Math.cos(T)*1.9,.1,Math.sin(T)*1.3,.27,.18,.22,{s:!1})}for(let d=0;d<3;d++){const T=d*2.1+.5;M(He,b.cyl,D(5221964),Math.cos(T)*.9,.055,Math.sin(T)*.6,.26-d*.04,.02,.24,{s:!1})}M(He,b.sph,D(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),Re.push({x:10.2,z:6.6,r:1.8});const De=new tt;De.visible=!1,s.add(De),M(De,b.sph,D(14698554,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),M(De,b.sph,D(16775920,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),M(De,b.cyl,D(7029800),0,.15,0,.018,.14,.018,{s:!1});const fe=new lt(b.ring,new Tn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));fe.rotation.x=-Math.PI/2,fe.position.set(9.6,.045,6.2),fe.visible=!1,s.add(fe);const Pe=D(5217863,{flat:!0,rough:1}),Qe=D(6533974,{flat:!0,rough:1}),$e=(d,T,L)=>{M(s,b.puff,Pe,d,.3*L,T,.5*L,.42*L,.48*L),M(s,b.puff,Qe,d+.35*L,.26*L,T+.1*L,.36*L,.32*L,.36*L,{s:!1}),M(s,b.puff,Pe,d-.32*L,.24*L,T-.05*L,.34*L,.3*L,.34*L,{s:!1})};$e(-8.5,-3.05,.85),$e(-7.55,-3.2,.62),$e(-10,-2.9,.95),$e(13.4,5,.9),$e(5.2,-3.5,.8),$e(-.9,-3.6,.85),$e(-5.4,7.4,.9),M(s,b.puff,j,-1.2,.16,7.5,.4,.26,.34,{s:!1}),Re.push({x:-1.2,z:7.5,r:.3});const ut=Ea(1337),At=[16775408,16767050,16224179,16747100,12164336],$t=At.map(d=>D(d,{rough:.7,emissive:d,ei:.08})),Pt=D(5217855),Et=(d,T)=>!(d<-11.2||d>14.4||T<-9||T>7.9||d>-9.9&&d<-2.6&&T>-9&&T<-2.3||d>-3.6&&d<4.7&&T>-2.1&&T<4.4||d>5.9&&d<13.1&&T>-3.9&&T<4.7||Math.abs(d+6.2)<.75&&T>-3.4&&T<6||Math.abs(T-5.6)<.75&&d>-6.9&&d<13||Math.hypot(d-10.2,T-6.6)<2.3||Math.abs(d-9.6)<.6&&T>3.8&&T<6.1);for(let d=0,T=0;d<46&&T<600;T++){const L=-11+ut()*25.2,G=-8.8+ut()*16.6;if(!Et(L,G))continue;d++;const ne=.16+ut()*.14;M(s,b.cyl,Pt,L,ne/2,G,.018,ne,.018,{s:!1}),M(s,b.sph,$t[Math.floor(ut()*At.length)],L,ne+.04,G,.075,.06,.075,{s:!1})}const Nt=new tt;Nt.position.set(-3.9,0,4.68),s.add(Nt);for(const d of[-.55,.55])M(Nt,b.box,D(9067060),d,.62,0,.1,1.24,.1);M(Nt,b.box,D(10512954),0,1.18,0,1.6,.66,.1);const yi=new lt(b.plane,D(16777215,{map:re,rough:.9}));yi.position.set(0,1.18,.056),yi.scale.set(1.5,.58,1),Nt.add(yi),Re.push({x:-3.9,z:4.68,r:.3});const rn=new tt;rn.position.set(-6.2,0,-6),s.add(rn);const yn=D(16642521),An=D(8145962),ni=D(12235430),Ri=D(12086071),Rn=D(16767095,{emissive:16758346,ei:.7}),_n=D(16777215,{map:ee("#b9533a","#8e3a26","#d97a5a",3.2,1.6),rough:.9}),qn=D(16777215,{map:ee("#d4643e","#a94527","#e88a62",3,1.5),rough:.9}),Cn=D(16777215,{map:ee("#2f9b97","#1d6f6f","#63c5bd",3,1.5),rough:.9}),Ci=(d,T,L,G,ne,te,ye,Le)=>{const ke=new tt;d.add(ke);const Ve=L/2,Ie=Math.hypot(Ve,ne),ie=Math.atan2(ne,Ve),Ee=M(ke,b.box,ye,0,G+ne/2,te+Ve/2,T,.16,Ie,{r:[ie,0,0]}),qe=M(ke,b.box,ye,0,G+ne/2,te-Ve/2,T,.16,Ie,{r:[-ie,0,0]}),Ye=new wl;Ye.moveTo(-Ve,0),Ye.lineTo(Ve,0),Ye.lineTo(0,ne),Ye.closePath();const ot=new Ja(Ye,{depth:T,bevelEnabled:!1});ot.rotateY(Math.PI/2),ot.translate(-T/2,0,0),M(ke,ot,yn,0,G,te),M(ke,b.box,D(Le),0,G+ne+.05,te,T+.14,.16,.3);for(const mt of[-1,1])M(ke,b.cyl,Rn,mt*(T/2+.012),G+ne*.4,te,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:ke,front:Ee,back:qe}},Vn=(d,T,L,G,ne)=>{const te=new tt;te.position.set(T,L,G),te.scale.setScalar(ne),d.add(te),M(te,b.box,D(16775920),0,0,0,1.16,1.12,.12),M(te,b.box,Rn,0,0,.05,.92,.88,.08,{s:!1}),M(te,b.box,An,0,0,.1,.08,.9,.04,{s:!1}),M(te,b.box,An,0,0,.1,.94,.08,.04,{s:!1}),M(te,b.box,D(11105343),0,-.66,.16,1.22,.2,.28);for(let ye=0;ye<4;ye++){const Le=-.42+ye*.28;M(te,b.sph,D([16739179,16767050,16224179,16777215][ye]),Le,-.5,.22,.075,.075,.075,{s:!1}),M(te,b.sph,D(5217855),Le+.07,-.56,.2,.06,.05,.06,{s:!1})}};M(rn,b.box,ni,0,.2,0,5.8,.4,4.6,{rec:!0}),M(rn,b.box,yn,0,1.65,0,5.4,2.5,4.2);for(const d of[-1,1])for(const T of[-1,1])M(rn,b.box,An,d*2.7,1.65,T*2.1,.18,2.5,.18);M(rn,b.box,An,0,2.86,2.12,5.5,.16,.1),M(rn,b.box,An,0,1.46,2.16,1.18,1.92,.16);const Gn=new tt;Gn.position.set(-.44,.4,2.25),rn.add(Gn),M(Gn,b.box,Ri,.44,.8,0,.88,1.6,.09),M(Gn,b.cyl,Ri,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),M(Gn,b.box,D(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),M(Gn,b.box,D(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),M(Gn,b.sph,D(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),M(rn,b.box,D(13483944),0,.08,2.62,2.1,.16,.9,{rec:!0}),M(rn,b.box,D(13000010),0,.17,2.56,1.25,.04,.62,{s:!1}),Vn(rn,-1.65,1.95,2.15,1),Vn(rn,1.65,1.95,2.15,1),M(rn,b.cyl,An,.95,.95,2.72,.05,1.6,.05),M(rn,b.box,An,.82,1.72,2.72,.3,.06,.06,{s:!1}),M(rn,b.sph,D(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const Pi=Ci(rn,6,5,2.9,1.35,-.05,_n,9324080),mn=new tt;rn.add(mn),M(mn,b.box,D(12015679),1.7,3.55,-.85,.55,1.6,.55),M(mn,b.box,D(9388591),1.7,4.42,-.85,.7,.16,.7);const Pn=new tt;rn.add(Pn),M(Pn,b.box,yn,0,3.65,-.05,4.6,1.5,3.5),M(Pn,b.box,D(15260093),0,2.97,1.86,5,.16,.5);for(const d of[-1,1])M(Pn,b.box,An,d*2.3,3.65,1.7,.16,1.5,.16);for(const d of[-1,1])M(Pn,b.box,An,d*2.3,3.65,-1.8,.16,1.5,.16);M(Pn,b.box,An,0,4.38,1.73,4.7,.14,.1),Vn(Pn,-1.1,3.76,1.74,.84),Vn(Pn,1.1,3.76,1.74,.84);const is=Ci(Pn,5.6,4.6,4.48,1.5,-.15,qn,10240809);M(Pn,b.box,D(12015679),1.45,5.12,-.85,.6,1.7,.6),M(Pn,b.box,D(9388591),1.45,6.04,-.85,.76,.18,.76);const B=new tt;rn.add(B);const se=D(15974734,{rough:.35,metal:.6});M(B,b.box,se,0,6.06,-.15,5.2,.1,.14,{s:!1}),M(B,b.cyl,D(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),M(B,b.cone,se,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),M(B,b.sph,se,0,7.04,-.15,.09,.09,.09,{s:!1});for(const d of[-.95,.95])M(B,b.cyl,An,d,1.15,2.72,.06,2.3,.06);for(let d=0;d<6;d++)M(B,b.box,D(d%2?16774108:14833226),-.92+d*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let d=0;d<7;d++)M(B,b.cone,D([16767050,14833226,6538685,16774108,16224179][d%5]),-1.02+d*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const J=new tt;J.position.set(60,0,60),J.visible=!1,s.add(J);const Ae=Be(128,128,d=>{d.fillStyle="#d8b07a",d.fillRect(0,0,128,128);for(let T=0;T<8;T++)for(let L=0;L<2;L++)d.fillStyle=T%2===0?"#deb782":"#cfa46c",d.fillRect(L*64+(T%2?16:0),T*16,62,14),d.strokeStyle="rgba(120,75,35,0.25)",d.strokeRect(L*64+(T%2?16:0),T*16,62,14)},2,2),ue=Be(128,128,d=>{d.fillStyle="#f6e7c8",d.fillRect(0,0,128,128);for(let T=0;T<220;T++)d.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",d.fillRect(Math.random()*128,Math.random()*128,2,2);d.fillStyle="#e8d3aa",d.fillRect(0,96,128,32),d.fillStyle="#c79a63",d.fillRect(0,94,128,4)},2,1),Je=D(16777215,{map:Ae,rough:1}),st=D(16777215,{map:ue,rough:1}),ct=D(15983298,{rough:1}),pt=D(12155466,{rough:1}),vt=D(9067062,{rough:1});M(J,b.box,Je,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),M(J,b.box,st,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),M(J,b.box,st,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),M(J,b.box,st,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),M(J,b.box,ct,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),M(J,b.box,ct,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),M(J,b.box,ct,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const Mt=D(10119746,{rough:1});M(J,b.box,Mt,0,.18,-2.53,6.1,.18,.06,{s:!1}),M(J,b.box,Mt,-3.03,.18,0,.06,.18,5,{s:!1}),M(J,b.box,Mt,3.03,.18,0,.06,.18,5,{s:!1}),M(J,b.box,Mt,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),M(J,b.box,Mt,1.9,.18,2.53,2.4,.18,.06,{s:!1}),M(J,b.box,D(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),M(J,b.box,D(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),M(J,b.box,D(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),M(J,b.box,D(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),M(J,b.box,D(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),M(J,b.sph,D(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),M(J,b.sph,D(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),M(J,b.box,D(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),M(J,b.box,vt,0,2.95,0,6.6,.18,.22,{s:!1}),M(J,b.box,vt,0,2.95,-1.2,6.6,.14,.16,{s:!1}),M(J,b.box,vt,0,2.95,1.2,6.6,.14,.16,{s:!1}),M(J,b.box,pt,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),M(J,b.box,pt,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),M(J,b.box,D(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),M(J,b.box,D(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),M(J,b.box,D(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),M(J,b.box,vt,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),M(J,b.box,vt,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),M(J,b.box,vt,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),M(J,b.box,vt,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),M(J,b.box,vt,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),M(J,b.box,vt,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),M(J,b.box,D(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const d of[-1,1]){const T=-.8+d*.24;M(J,b.box,D(11035962,{rough:.95}),-2.97,1.7,T,.07,.9,.42,{s:!1}),M(J,b.box,D(9392685,{rough:1}),-2.93,1.7,T,.02,.78,.06,{s:!1}),M(J,b.box,D(9392685,{rough:1}),-2.93,1.95,T,.02,.06,.3,{s:!1}),M(J,b.box,D(9392685,{rough:1}),-2.93,1.45,T,.02,.06,.3,{s:!1})}M(J,b.box,D(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),M(J,b.box,D(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),M(J,b.box,D(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),M(J,b.box,D(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),M(J,b.box,D(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),M(J,b.sph,D(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),M(J,b.box,D(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),M(J,b.box,D(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),M(J,b.box,D(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),M(J,b.cyl,D(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),M(J,b.sph,D(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),M(J,b.sph,D(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const gt=new lt(b.box,D(13204050,{rough:1}));gt.position.set(0,.06,2.2),gt.scale.set(1.2,.04,.7),gt.receiveShadow=!0,J.add(gt);const Tt=new tt;Tt.position.set(0,0,2.56),J.add(Tt),M(Tt,b.box,D(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),M(Tt,b.box,D(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),M(Tt,b.box,D(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),M(Tt,b.box,D(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),M(Tt,b.box,D(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),M(Tt,b.box,D(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),M(Tt,b.box,D(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),M(Tt,b.sph,D(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const zt=new V0(16769704,0,12);zt.position.set(0,2.6,0),J.add(zt),M(J,b.sph,D(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const on=new tt;on.position.set(2.1,0,-1.8),J.add(on),M(on,b.box,D(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const d of[-1,1])for(const T of[-1,1])M(on,b.box,D(8015406,{rough:1}),d*.45,.22,T*.28,.1,.44,.1,{s:!1});M(on,b.box,D(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),M(on,b.cyl,D(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const an={},ss={bed:()=>{const d=new tt;return d.position.set(-1.9,0,-1.4),J.add(d),M(d,b.box,D(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),M(d,b.box,D(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),M(d,b.box,D(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),M(d,b.box,D(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),M(d,b.box,D(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),d},table:()=>{const d=new tt;return d.position.set(.2,0,.1),J.add(d),M(d,b.cyl,D(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),M(d,b.cyl,D(10119743),0,.28,0,.1,.56,.1,{s:!1}),M(d,b.sph,D(16773580),0,.68,0,.18,.12,.18,{s:!1}),M(d,b.sph,D(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),M(d,b.sph,D(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),d},lamp:()=>{const d=new tt;return d.position.set(2.5,0,.9),J.add(d),M(d,b.cyl,D(10119743),0,.55,0,.08,1.1,.08,{s:!1}),M(d,b.cyl,D(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),M(d,b.sph,D(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),d},rug:()=>{const d=new tt;return d.position.set(-.2,0,.2),J.add(d),M(d,b.cyl,D(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),M(d,b.cyl,D(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),d},kitchen:()=>{const d=new tt;return d.position.set(-2.2,0,1.3),J.add(d),M(d,b.box,D(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),M(d,b.box,D(14140068),0,.92,0,1.45,.08,.75,{s:!1}),M(d,b.box,D(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),M(d,b.cyl,D(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),M(d,b.box,D(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),d}},xe=()=>{for(const d of Object.keys(be)){const T=be[d],L=!!an[d];T&&!L&&(an[d]=ss[d]()),!T&&L&&(an[d].removeFromParent(),delete an[d])}};xe();const Ce=new tt;Ce.position.set(-11.2,0,-5.6),s.add(Ce),M(Ce,b.box,D(15918799,{rough:1}),0,1.1,0,3.6,2.2,3),M(Ce,b.box,D(14139285,{rough:1}),0,.1,1.55,1.1,.08,.55,{s:!1}),M(Ce,b.box,D(8015663,{rough:1}),0,1,1.52,1.05,1.85,.1,{s:!1}),M(Ce,b.box,D(11102527,{rough:.95}),0,.95,1.56,.86,1.65,.08,{s:!1}),M(Ce,b.sph,D(16765802,{rough:.4}),.3,.95,1.62,.045,.045,.045,{s:!1}),M(Ce,b.box,D(8015663),-1.05,1.25,1.52,.1,.85,.1,{s:!1}),M(Ce,b.box,D(8015663),1.05,1.25,1.52,.1,.85,.1,{s:!1}),M(Ce,b.box,D(16774064,{emissive:16768901,ei:.9}),1.15,1.35,0,.06,.6,.6,{s:!1}),M(Ce,b.box,D(8015663),1.15,1.35,0,.1,.68,.08,{s:!1}),M(Ce,b.box,D(8015663),1.15,1.35,0,.1,.08,.68,{s:!1}),M(Ce,b.box,D(16774064,{emissive:16768901,ei:.7}),-1.15,1.35,0,.06,.55,.55,{s:!1}),M(Ce,b.box,D(8015663),-1.15,1.35,0,.1,.62,.08,{s:!1}),M(Ce,b.box,D(8015663),-1.15,1.35,0,.1,.08,.62,{s:!1}),M(Ce,b.box,D(5212794,{rough:1}),-.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,.42]}),M(Ce,b.box,D(5212794,{rough:1}),.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,-.42]}),M(Ce,b.box,D(8015663),0,2.98,0,.14,.14,3.7,{s:!1}),M(Ce,b.cyl,D(9067062),1.9,.7,1.2,.06,1.4,.06,{s:!1}),M(Ce,b.box,D(16181192),1.9,1.45,1.2,1.2,.7,.08,{s:!1}),M(Ce,b.box,D(13208162),1.9,1.45,1.16,1.32,.82,.04,{s:!1}),M(Ce,b.cyl,D(14603974),0,3.2,0,.03,.8,.03,{s:!1}),M(Ce,b.box,D(16767050,{rough:.8}),.28,3.45,0,.55,.32,.04,{s:!1}),we.push({x1:-11.2-1.8,x2:-11.2+1.8,z1:-5.6-1.6,z2:-5.6+1.6}),M(s,b.cyl,D(16181192,{rough:1}),-9.4,.03,-3.8,.9,.06,.9,{s:!1}),M(s,b.cyl,D(5212794,{rough:1}),-9.4,.04,-3.8,.72,.06,.72,{s:!1}),M(s,b.cyl,D(9067062),-8.9,.9,-3.3,.06,1.8,.06,{s:!1}),M(s,b.box,D(16773320),-8.9,1.75,-3.3,1.1,.7,.08,{s:!1}),M(s,b.box,D(5212794),-8.9,1.75,-3.34,1.2,.8,.04,{s:!1});const it=()=>{const d=new tt;s.add(d);const T=D(15909775),L=D(5214155),G=D(6968898),ne=D(15190378),te=D(7029800),ye=D(2761504),Le=[],ke=[];for(const ie of[-1,1]){const Ee=new tt;Ee.position.set(ie*.1,.45,0),d.add(Ee),M(Ee,b.box,G,0,-.16,0,.14,.34,.16),M(Ee,b.box,te,0,-.36,.03,.16,.12,.22,{s:!1}),Le.push(Ee)}const Ve=new tt;d.add(Ve),M(Ve,b.box,L,0,.68,0,.4,.4,.28),M(Ve,b.box,G,0,.5,0,.42,.12,.3);for(const ie of[-1,1]){const Ee=new tt;Ee.position.set(ie*.28,.8,0),Ve.add(Ee),M(Ee,b.box,L,0,-.11,0,.12,.24,.14),M(Ee,b.sph,T,0,-.27,0,.07,.07,.07,{s:!1}),ke.push(Ee)}const Ie=new tt;Ie.position.set(0,.95,0),Ve.add(Ie),M(Ie,b.sph,T,0,.1,0,.2,.2,.18),M(Ie,b.cyl,ne,0,.24,0,.34,.04,.34),M(Ie,b.cyl,ne,0,.34,0,.18,.16,.18);for(const ie of[-1,1])M(Ie,b.sph,ye,ie*.07,.13,.16,.025,.03,.02,{s:!1});return d.visible=!1,{group:d,legs:Le,arms:ke,head:Ie}},rt=()=>{for(;sa.length<$n.length;)sa.push(it());for(let d=0;d<sa.length;d++)sa[d].group.visible=d<$n.length},ht=()=>{if($n.length>=Yr){Rt.error(),Ot("Ya tienes el m?ximo de empleados (2)",1.6);return}if(cn<jr){Rt.error(),Is=.5,Ot(`Te faltan ${jr-cn} ?? para contratar`,1.6);return}Mi(-jr);const d={x:-8.4+$n.length*.8,z:-2.8,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ft(.5,1.5),tx:-7.8,tz:-2.4,cd:0};$n.push(d),rt(),Jt(new O(d.x,1.8,d.z),"?? ?Contratado!","#ffe36e",22),Dn(new O(d.x,1,d.z),[16767050,9425770,16777215],14,3),fa(),Rt.goal(),si()},bt=pe("??"),dt=[],Ut=D(6963750,{rough:1}),gn=D(16777215,{map:Me,rough:1}),rs=[Ut,Ut,gn,Ut,Ut,Ut],$s=D(16773258,{emissive:16767050,ei:.9,rough:.6});for(let d=0;d<3;d++)for(let T=0;T<4;T++){const L=.6+(T-1.5)*1.85,G=1.15+(d-1)*1.85,ne=new tt;ne.position.set(L,0,G),s.add(ne);const te=new lt(b.box,rs);te.position.set(0,.08,0),te.scale.set(1.35,.16,1.35),te.receiveShadow=!0,ne.add(te);const ye=D(11039812);M(ne,b.box,ye,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),M(ne,b.box,ye,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),M(ne,b.box,ye,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),M(ne,b.box,ye,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Le=new Tn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),ke=new lt(b.ring,Le);ke.rotation.x=-Math.PI/2,ke.position.y=.19,ke.visible=!1,ne.add(ke);const Ve=new Tn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),Ie=new lt(b.sph,Ve);Ie.scale.set(.1,.15,.1),Ie.position.set(0,.25,0),Ie&&(Ie.visible=!1),ne.add(Ie);const ie=new tt;ie.visible=!1,ne.add(ie),M(ie,b.box,$s,0,.2,.75,1.6,.05,.06,{s:!1}),M(ie,b.box,$s,0,.2,-.75,1.6,.05,.06,{s:!1}),M(ie,b.box,$s,.75,.2,0,.06,.05,1.44,{s:!1}),M(ie,b.box,$s,-.75,.2,0,.06,.05,1.44,{s:!1}),dt.push({x:L,z:G,col:T,row:d,group:ne,state:"empty",watered:!1,crop:gs[0],stage:0,t:0,pop:1,cropGroup:null,glow:ke,glowMat:Le,waterDrop:Ie,sparkleT:ft(.4,1.4),frame:ie})}const Or=new Map,Br=(d,T)=>{const L=d+T,G=Or.get(L);if(G)return G.clone();const ne=new tt;if(d==="wheat")for(let te=0;te<8;te++){const ye=te/8*Zi+te%2*.3,Le=te===0?0:.34+te%3*.07,ke=Math.cos(ye)*Le,Ve=Math.sin(ye)*Le,Ie=T===0?.18:T===1?.42:.64;M(ne,b.cyl,D(T===2?14659131:T===0?9425770:6271050),ke,Ie/2,Ve,.026,Ie,.026,{s:!1}),T>=1&&M(ne,b.cone,D(T===2?15581519:7322965),ke+.07,Ie*.55,Ve,.04,.2,.04,{s:!1,r:[0,0,-.7]}),T===2&&M(ne,b.sph,D(15779407),ke,Ie+.05,Ve,.06,.13,.06,{s:!1})}else if(d==="carrot"){const te=T===0?3:T===1?5:7,ye=T===0?.15:T===1?.3:.44;for(let Le=0;Le<te;Le++){const ke=Le/te*Zi+.4,Ve=Le===0?0:.08;M(ne,b.cone,D(T===2?4168252:T===1?6008906:9425770),Math.cos(ke)*Ve,ye/2,Math.sin(ke)*Ve,.055,ye,.055,{s:!1,r:[Math.sin(ke)*.5,0,-Math.cos(ke)*.5]})}T===2&&M(ne,b.sph,D(15764014),0,.07,0,.14,.11,.14,{s:!1})}else if(d==="pumpkin")if(T===0)M(ne,b.sph,D(7317578),0,.08,0,.2,.08,.2,{s:!1}),M(ne,b.cone,D(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),M(ne,b.cone,D(6989891),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(T===1){M(ne,b.sph,D(7250506),0,.14,0,.38,.16,.38,{s:!1});for(let te=0;te<5;te++){const ye=te/5*Math.PI*2;M(ne,b.sph,D(15374895),Math.cos(ye)*.1,.28,Math.sin(ye)*.1,.16,.16,.16,{s:!1})}M(ne,b.sph,D(15904069),0,.32,0,.16,.14,.16,{s:!1}),M(ne,b.cyl,D(8032058),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let te=0;te<8;te++){const ye=te/8*Math.PI*2,Le=te%2===0?15763997:15105302;M(ne,b.sph,D(Le),Math.cos(ye)*.16,.33,Math.sin(ye)*.16,.2,.28,.2,{s:!1})}M(ne,b.sph,D(16095786),0,.36,0,.2,.24,.2,{s:!1}),M(ne,b.sph,D(14249746),0,.18,0,.28,.1,.28,{s:!1}),M(ne,b.cyl,D(7309881),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),M(ne,b.cyl,D(8033858),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),M(ne,b.sph,D(7646534),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),M(ne,b.sph,D(6789694),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),M(ne,b.cyl,D(8038474),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(d==="melon")if(T===0)M(ne,b.sph,D(7317578),0,.08,0,.2,.08,.2,{s:!1}),M(ne,b.cone,D(8370768),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),M(ne,b.cone,D(6989891),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(T===1){M(ne,b.sph,D(7250506),0,.14,0,.38,.16,.38,{s:!1}),M(ne,b.sph,D(8832095),0,.3,0,.24,.2,.3,{s:!1}),M(ne,b.sph,D(7319115),.08,.32,.05,.2,.18,.24,{s:!1});for(let te=0;te<3;te++){const ye=te/3*Math.PI*2;M(ne,b.box,D(5214008),Math.cos(ye)*.1,.31,Math.sin(ye)*.12,.03,.28,.18,{s:!1,r:[0,-ye,0]})}}else{M(ne,b.sph,D(6267462),0,.3,0,.46,.3,.56,{s:!1}),M(ne,b.sph,D(7649368),.08,.31,.06,.36,.27,.44,{s:!1}),M(ne,b.sph,D(5213756),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let te=0;te<6;te++){const ye=te/6*Math.PI*2;M(ne,b.box,D(3108650),Math.cos(ye)*.2,.3,Math.sin(ye)*.26,.05,.46,.36,{s:!1,r:[0,-ye,0]})}M(ne,b.sph,D(14543016),0,.12,.34,.16,.08,.12,{s:!1}),M(ne,b.cyl,D(7309881),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),M(ne,b.sph,D(7646534),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),M(ne,b.sph,D(6789694),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const te=T===1?.19:.24;if(T===0)for(let ye=0;ye<3;ye++){const Le=ye*2.1;M(ne,b.sph,D(9425770),Math.cos(Le)*.09,.07,Math.sin(Le)*.09,.07,.06,.07,{s:!1})}else{for(let ye=0;ye<4;ye++){const Le=ye*1.57+.5;M(ne,b.puff,D(4165436),Math.cos(Le)*.2,.13,Math.sin(Le)*.2,te,te*.72,te,{s:!1})}M(ne,b.puff,D(5087302),0,.17,0,te,te*.7,te,{s:!1});for(let ye=0;ye<3;ye++){const Le=ye*2.1+1;M(ne,b.sph,D(16777215),Math.cos(Le)*.3,.3,Math.sin(Le)*.3,.045,.04,.045,{s:!1})}if(T===2)for(let ye=0;ye<6;ye++){const Le=ye*1.05;M(ne,b.sph,D(14826299),Math.cos(Le)*.27,.17,Math.sin(Le)*.27,.08,.085,.08,{s:!1})}}}return Or.set(L,ne),ne.clone()},As=(d,T)=>{d.cropGroup&&d.cropGroup.removeFromParent();const L=Br(d.crop.id,T);L.position.set(0,.16,0),L.scale.setScalar(.01),d.group.add(L),d.cropGroup=L,d.pop=0},di=new tt;di.position.set(4.85,0,-1.35),s.add(di),M(di,b.cyl,D(10119743),0,.95,0,.07,1.9,.07),M(di,b.box,D(10119743),0,1.35,0,1.25,.08,.08),M(di,b.box,D(14046783),0,1.18,.02,.62,.5,.26),M(di,b.box,D(4156853),0,1.2,.03,.14,.48,.27,{s:!1}),M(di,b.sph,D(14858359),0,1.64,0,.22,.23,.22),M(di,b.cyl,D(15780186),0,1.84,0,.38,.04,.38),M(di,b.cone,D(15780186),0,1.98,0,.22,.28,.22);for(const d of[-1,1])M(di,b.cone,D(15780186),d*.66,1.3,0,.08,.24,.08,{r:[0,0,d*Math.PI/2],s:!1}),M(di,b.sph,D(2761504),d*.07,1.67,.2,.026,.03,.02,{s:!1});Re.push({x:4.85,z:-1.35,r:.3});const pi=[{id:0,name:"Corral principal",x1:6.4,x2:12.6,z1:-3.3,z2:4,gateX:9.6,gateZ:4.2,cost:0,built:!0},{id:1,name:"Corral norte",x1:6.4,x2:12.6,z1:-8.8,z2:-4.2,gateX:9.5,gateZ:-4,cost:80,built:!1},{id:2,name:"Corral oeste",x1:-1.5,x2:4.5,z1:-8.8,z2:-4.8,gateX:1.5,gateZ:-4.6,cost:120,built:!1}],Li=d=>pi.find(T=>T.id===d)??pi[0],Hr=d=>bn.filter(T=>T.penId===d),Ks=d=>d===0?10:6;let Vr=()=>{};const Ft=D(11565637),Rs=D(13209430),Ii=(d,T,L,G)=>{const ne=Math.hypot(L-d,G-T),te=Math.max(1,Math.round(ne/1.15));for(let Ve=0;Ve<=te;Ve++){const Ie=Ve/te;M(s,b.box,Ft,d+(L-d)*Ie,.5,T+(G-T)*Ie,.17,1,.17)}const ye=(d+L)/2,Le=(T+G)/2,ke=Math.atan2(L-d,G-T);for(const Ve of[.38,.74])M(s,b.box,Rs,ye,Ve,Le,.09,.12,ne,{r:[0,ke,0]})};Ii(6.4,-3.3,12.6,-3.3),Ii(12.6,-3.3,12.6,4),Ii(6.4,-3.3,6.4,4),Ii(6.4,4,8.6,4),Ii(10.6,4,12.6,4);for(const d of[8.6,10.6])M(s,b.box,D(10119224),d,.72,4,.24,1.44,.24),M(s,b.sph,Ft,d,1.52,4,.17,.13,.17,{s:!1});we.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const Qo=new Map,sm=d=>{if(Qo.has(d.id))return;const T=new tt;s.add(T),Qo.set(d.id,T);const L=(te,ye,Le,ke)=>{const Ve=Math.hypot(Le-te,ke-ye),Ie=Math.max(1,Math.round(Ve/1.15));for(let Ye=0;Ye<=Ie;Ye++){const ot=Ye/Ie;M(T,b.box,Ft,te+(Le-te)*ot,.5,ye+(ke-ye)*ot,.17,1,.17)}const ie=(te+Le)/2,Ee=(ye+ke)/2,qe=Math.atan2(Le-te,ke-ye);for(const Ye of[.38,.74])M(T,b.box,Rs,ie,Ye,Ee,.09,.12,Ve,{r:[0,qe,0]})};L(d.x1,d.z1,d.x2,d.z1),L(d.x2,d.z1,d.x2,d.z2),L(d.x1,d.z1,d.x1,d.z2);const G=d.gateX-1,ne=d.gateX+1;L(d.x1,d.z2,G,d.z2),L(ne,d.z2,d.x2,d.z2);for(const te of[G,ne])M(T,b.box,D(10119224),te,.72,d.z2,.24,1.44,.24),M(T,b.sph,Ft,te,1.52,d.z2,.17,.13,.17,{s:!1});M(T,b.cyl,D(9067062),d.gateX+1.8,.5,d.z2+.25,.05,1,.05,{s:!1}),M(T,b.box,D(16181192),d.gateX+1.8,1,d.z2+.25,.9,.5,.06,{s:!1}),M(T,b.box,D(13208162),d.gateX+1.8,1,d.z2+.22,1,.6,.04,{s:!1}),we.push({x1:d.x1-.1,x2:d.x1+.1,z1:d.z1,z2:d.z2}),we.push({x1:d.x2-.1,x2:d.x2+.1,z1:d.z1,z2:d.z2}),we.push({x1:d.x1,x2:d.x2,z1:d.z1-.1,z2:d.z1+.1}),we.push({x1:d.x1,x2:d.gateX-1,z1:d.z2-.1,z2:d.z2+.1}),we.push({x1:d.gateX+1,x2:d.x2,z1:d.z2-.1,z2:d.z2+.1})},rm=()=>{for(const d of pi)d.built&&d.id!==0&&sm(d)},Tl=new Map,om=d=>{if(Tl.has(d.id)||d.built||d.id===0)return;const T=new tt;T.position.set(d.gateX,0,d.z2+.3),s.add(T),Tl.set(d.id,T),M(T,b.cyl,D(9067062),0,.6,0,.06,1.2,.06,{s:!1}),M(T,b.box,D(16773320),0,1.2,0,1.1,.65,.08,{s:!1}),M(T,b.box,D(13208162),0,1.2,-.04,1.2,.75,.04,{s:!1})};for(const d of pi)om(d);Vr=()=>{rm();for(const d of pi){const T=Tl.get(d.id);T&&(T.visible=!d.built)}},Vr();const Zs=new tt;Zs.position.set(7.7,0,-2.15),s.add(Zs),M(Zs,b.box,D(13587264),0,.62,0,1.9,1.24,1.55),M(Zs,b.box,D(16247504),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),M(Zs,b.box,D(7028516),0,.4,.79,.5,.62,.06,{s:!1}),M(Zs,b.box,D(16767095,{emissive:16758346,ei:.5}),0,1.02,.78,.32,.26,.05,{s:!1}),M(Zs,b.box,D(16774108),0,1.24,.78,.36,.06,.06,{s:!1}),M(Zs,b.box,D(16774108),0,1.02,.8,.06,.26,.05,{s:!1});const ic=D(15253850,{rough:1});M(s,b.cyl,ic,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),M(s,b.cyl,ic,11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const os=new tt;os.position.set(7.75,0,2.65),s.add(os);const ea=D(10119743);for(const d of[-.6,.6])M(os,b.box,D(9067060),d,.18,0,.12,.36,.5);M(os,b.box,ea,0,.36,0,1.55,.14,.62),M(os,b.box,ea,0,.52,.28,1.55,.3,.07),M(os,b.box,ea,0,.52,-.28,1.55,.3,.07),M(os,b.box,ea,.76,.52,0,.07,.3,.56),M(os,b.box,ea,-.76,.52,0,.07,.3,.56),M(os,b.box,D(7030054),0,.43,0,1.42,.06,.5,{s:!1});const yr=new tt;yr.position.set(0,.48,0),os.add(yr),M(yr,b.sph,ic,-.35,.04,0,.32,.18,.24,{s:!1}),M(yr,b.sph,ic,.12,.06,.04,.36,.2,.26,{s:!1}),M(yr,b.sph,D(14266442),.5,.04,-.03,.28,.16,.22,{s:!1});const Xi=new tt;Xi.position.set(-2.6,0,-5.5),s.add(Xi);const am=Be(128,128,d=>{d.fillStyle="#9a6a45",d.fillRect(0,0,128,128);for(let T=0;T<128;T+=16)d.fillStyle="rgba(70,40,20,0.18)",d.fillRect(0,T,128,2);for(let T=0;T<128;T+=18)d.fillStyle="rgba(55,30,15,0.22)",d.fillRect(T,0,3,128);for(let T=0;T<220;T++)d.fillStyle="rgba(255,220,170,"+Math.random()*.08+")",d.fillRect(Math.random()*128,Math.random()*128,2,2)},2,1);M(Xi,b.cyl,D(11565648,{rough:.95,map:am}),0,.45,0,.42,.9,.42),M(Xi,b.cyl,D(6242084,{rough:.9}),0,.12,0,.45,.06,.45,{s:!1}),M(Xi,b.cyl,D(6242084,{rough:.9}),0,.45,0,.45,.06,.45,{s:!1}),M(Xi,b.cyl,D(6242084,{rough:.9}),0,.78,0,.45,.06,.45,{s:!1});const bh=M(Xi,b.cyl,D(4892632,{rough:.2,metal:.1,emissive:1924998,ei:.25}),0,.72,0,.34,.12,.34,{s:!1});M(Xi,b.box,D(3100511),.46,.55,0,.06,.72,.18,{s:!1});const Mh=M(Xi,b.box,D(8378367,{emissive:5227519,ei:.6}),.47,.22,0,.05,.06,.14,{s:!1});M(Xi,b.box,D(9067062),0,1.05,-.25,.08,.5,.08,{s:!1,r:[.35,0,0]}),M(Xi,b.box,D(8015663),0,1.28,-.45,.7,.06,.5,{s:!1,r:[.35,0,0]}),we.push({x1:-3.05,x2:-2.15,z1:-5.95,z2:-5.05});const wh=pe("💧");M(s,b.box,D(10189399,{rough:1}),-11.8,.025,-.5,2.6,.05,16,{s:!1,rec:!0}),M(s,b.box,D(11569762,{rough:1}),-11.8,.03,-.5,2,.05,15.5,{s:!1,rec:!0});for(let d=-7.8;d<=6.8;d+=1.4)M(s,b.box,D(9070664,{rough:1}),-11.8,.035,d,.5,.02,.25,{s:!1});const In=new tt;In.position.set(-11.7,0,3),In.rotation.y=Math.PI,s.add(In);const Sh=D(13191738,{rough:.7}),sc=D(6961706,{rough:.8}),cm=D(14145490,{rough:.35,metal:.3}),Al=D(12576511,{rough:.1,metal:.2,emissive:8374271,ei:.15});M(In,b.box,D(9067066,{rough:.9}),0,.72,-.9,1.8,.16,2.2),M(In,b.box,sc,0,1.05,-1.95,1.8,.7,.1),M(In,b.box,sc,-.86,1.05,-.9,.08,.7,2.1),M(In,b.box,sc,.86,1.05,-.9,.08,.7,2.1),M(In,b.box,sc,0,1.05,.15,1.8,.7,.1),M(In,b.box,Sh,0,.95,.95,1.7,1.1,1.3),M(In,b.box,Sh,0,1.55,.75,1.62,.55,1),M(In,b.box,Al,0,1.58,1.18,1.35,.42,.08,{s:!1}),M(In,b.box,Al,-.82,1.55,.72,.06,.38,.7,{s:!1}),M(In,b.box,Al,.82,1.55,.72,.06,.38,.7,{s:!1}),M(In,b.box,cm,0,.58,1.62,1.75,.22,.12),M(In,b.box,D(16773800,{emissive:16773280,ei:.8}),-.6,.62,1.69,.28,.16,.06,{s:!1}),M(In,b.box,D(16773800,{emissive:16773280,ei:.8}),.6,.62,1.69,.28,.16,.06,{s:!1}),M(In,b.box,D(16738906,{emissive:16730682,ei:.5}),-.65,.78,-1.98,.25,.12,.05,{s:!1}),M(In,b.box,D(16738906,{emissive:16730682,ei:.5}),.65,.78,-1.98,.25,.12,.05,{s:!1});for(const d of[-1,1])for(const T of[1.05,-1.35])M(In,b.cyl,D(3092271,{rough:.9}),d*.92,.34,T,.34,.22,.34,{r:[0,0,Math.PI/2],s:!1}),M(In,b.cyl,D(12434872,{rough:.4,metal:.4}),d*.93,.34,T,.16,.24,.16,{r:[0,0,Math.PI/2],s:!1});const Rl=new tt;Rl.position.set(0,.82,-.85),In.add(Rl);const Cl=[],Eh=[15909198,15895115,15231594,10474346,8376486];for(let d=0;d<10;d++){const T=Math.floor(d/5),L=d%5,G=new lt(b.box,D(Eh[d%Eh.length],{rough:.9}));G.position.set(-.56+L*.28,T*.28,-.35+T*.25),G.scale.set(.24,.22,.24),G.castShadow=!0,G.visible=!1,Rl.add(G),Cl.push(G)}const Pl=()=>{const d=Gt.wheat+Gt.carrot+Gt.berry+Gt.pumpkin+Gt.melon;for(let T=0;T<Cl.length;T++)Cl[T].visible=T<Math.min(10,d)},Th=pe("🚚");M(s,b.cyl,D(9067062),-10.6,.7,1.2,.06,1.4,.06,{s:!1}),M(s,b.box,D(16181192),-10.6,1.45,1.2,1.2,.7,.08,{s:!1}),M(s,b.box,D(13208162),-10.6,1.45,1.16,1.32,.82,.04,{s:!1}),we.push({x1:-12.7,x2:-10.8,z1:1.1,z2:4.9});const Gr="./art/",lm={farmer:Gr+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:Gr+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:Gr+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:Gr+"chicken/3d_1782483095223.glb",dog:Gr+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:Gr+"pig/3d_1781346002611.glb"},ta={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},um=new $0,Ah=new Map,Ll=d=>{let T=Ah.get(d);return T||(T=um.loadAsync(lm[d]).then(L=>L.scene).catch(L=>(console.warn("[farm] no se pudo cargar",d,L),null)),Ah.set(d,T)),T},Il=(d,T)=>{if(d.traverse(Le=>{Le.isMesh&&(Le.castShadow=!0,Le.receiveShadow=!0)}),T.trimY!==void 0){const Le=T.trimY;d.traverse(ke=>{const Ve=ke;if(!Ve.isMesh)return;const Ie=Ve.geometry.getAttribute("position"),ie=Ve.geometry.getIndex();if(!Ie||!ie)return;const Ee=[];for(let qe=0;qe<ie.count;qe+=3){const Ye=ie.getX(qe),ot=ie.getX(qe+1),mt=ie.getX(qe+2);Ie.getY(Ye)<Le&&Ie.getY(ot)<Le&&Ie.getY(mt)<Le||Ee.push(Ye,ot,mt)}Ve.geometry.setIndex(Ee),Ve.geometry.computeBoundingBox(),Ve.geometry.computeBoundingSphere()})}const L=new tt;L.add(d),d.rotation.set(T.rotX??0,T.yaw??0,0),L.updateMatrixWorld(!0);let G=new Un().setFromObject(L);const ne=G.getSize(new O),te=T.h?T.h/ne.y:T.len?T.len/ne.z:T.w?T.w/ne.x:1;d.scale.setScalar(te),L.updateMatrixWorld(!0),G=new Un().setFromObject(L);const ye=G.getCenter(new O);return d.position.x-=ye.x,d.position.z-=ye.z,d.position.y-=G.min.y,L},Dl=(d,T)=>Il(d.clone(!0),T),Rh=(d,T)=>{const L=new sn;for(const G of Object.keys(d.attributes))L.setAttribute(G,d.getAttribute(G));return L.setIndex(T),L.computeBoundingBox(),L.computeBoundingSphere(),L},fm=d=>{const T=nt=>{if(nt.isMesh)return nt;for(const qt of nt.children){const Mn=T(qt);if(Mn)return Mn}return null},L=T(d);if(!L)return null;const G=L.geometry,ne=G.getAttribute("position"),te=G.getIndex();if(!ne||!te)return null;const ye=[[],[],[],[],[],[]];for(let nt=0;nt<te.count;nt+=3){const qt=te.getX(nt),Mn=te.getX(nt+1),Lt=te.getX(nt+2),kn=(ne.getX(qt)+ne.getX(Mn)+ne.getX(Lt))/3,F=(ne.getY(qt)+ne.getY(Mn)+ne.getY(Lt))/3;let We=0;F>.335?We=1:Math.abs(kn)>.29&&F>-.2&&F<.35?We=kn>0?2:3:F<-.44&&(We=kn>=0?4:5),ye[We].push(qt,Mn,Lt)}const Le=L.material,ke=new tt,Ve=new tt;Ve.position.set(0,-.44,0),ke.add(Ve);const Ie=new lt(Rh(G,ye[0]),Le);Ie.position.set(0,.44,0),Ve.add(Ie);const ie=(nt,qt,Mn,Lt)=>{const kn=new tt;kn.position.set(qt,Mn+.44,Lt);const F=new lt(Rh(G,nt),Le);return F.position.set(-qt,-(Mn+.44),-Lt),kn.add(F),Ve.add(kn),kn},Ee=ie(ye[1],0,.335,0),qe=ie(ye[2],.29,.115,0),Ye=ie(ye[3],-.29,.115,0),ot=ie(ye[4],.115,-.44,0),mt=ie(ye[5],-.115,-.44,0);return qe.rotation.z=-1.2,Ye.rotation.z=1.2,{root:ke,rig:{hips:Ve,head:Ee,armL:qe,armR:Ye,legL:ot,legR:mt}}},hm=d=>{const T=Ee=>{if(Ee.isMesh)return Ee;for(const qe of Ee.children){const Ye=T(qe);if(Ye)return Ye}return null},L=T(d);if(!L)return null;const G=L.geometry,ne=G.getAttribute("position"),te=G.getIndex();if(!ne||!te)return null;const ye=[[],[],[],[],[]];for(let Ee=0;Ee<te.count;Ee+=3){const qe=te.getX(Ee),Ye=te.getX(Ee+1),ot=te.getX(Ee+2),mt=ne.getY(qe),nt=ne.getY(Ye),qt=ne.getY(ot);if(mt<-.38&&nt<-.38&&qt<-.38)continue;const Mn=(ne.getX(qe)+ne.getX(Ye)+ne.getX(ot))/3,Lt=(mt+nt+qt)/3,kn=(ne.getZ(qe)+ne.getZ(Ye)+ne.getZ(ot))/3;let F=0;Lt<-.17&&kn>.055&&kn<.34?F=Mn<0?1:2:Lt<-.2&&kn<-.235&&kn>-.46&&(F=Mn<0?3:4),ye[F].push(qe,Ye,ot)}const Le=Ee=>{const qe=new sn;for(const Ye of Object.keys(G.attributes))qe.setAttribute(Ye,G.getAttribute(Ye));return qe.setIndex(Ee),qe.computeBoundingBox(),qe.computeBoundingSphere(),qe},ke=L.material,Ve=new tt;Ve.add(new lt(Le(ye[0]),ke));const Ie=[],ie=new O;for(let Ee=1;Ee<=4;Ee++){const qe=new Un;for(const nt of ye[Ee])qe.expandByPoint(ie.fromBufferAttribute(ne,nt));const Ye=qe.getCenter(new O),ot=new tt;ot.position.set(Ye.x,-.11,Ye.z);const mt=new lt(Le(ye[Ee]),ke);mt.position.set(-ot.position.x,-ot.position.y,-ot.position.z),ot.add(mt),Ve.add(ot),Ie.push(ot)}return{root:Ve,legs:Ie}},rc=d=>{Ll(d.kind).then(T=>{if(!T||ua)return;let L=null;if(d.kind==="cow"){const G=hm(T);G&&(L=Il(G.root,{len:ta.cow.len}),d.legs=G.legs)}L||(L=Dl(T,ta[d.kind]));for(const G of d.group.children)G.visible=!1;d.group.add(L),d.glb=L})},bn=[],oc=(d,T,L,G,ne=0,te=!1,ye=1,Le=ft(20,40))=>{const ke=new tt,Ve=D(16775920),Ie=D(15787216),ie=D(14698554),Ee=D(15899182),qe=D(2761504);M(ke,b.sph,Ve,0,.3,0,.2,.2,.26);for(const mt of[-1,1])M(ke,b.sph,Ie,mt*.17,.31,-.02,.07,.11,.14,{s:!1});for(let mt=0;mt<3;mt++)M(ke,b.cone,mt===1?Ie:Ve,(mt-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+mt*.1,0,(mt-1)*.35]});const Ye=new tt;Ye.position.set(0,.46,.15),ke.add(Ye),M(Ye,b.sph,Ve,0,.06,.04,.13,.13,.13),M(Ye,b.sph,ie,0,.19,.02,.055,.07,.09,{s:!1}),M(Ye,b.sph,ie,0,-.04,.1,.035,.055,.035,{s:!1}),M(Ye,b.cone,Ee,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const mt of[-1,1])M(Ye,b.sph,qe,mt*.085,.09,.085,.024,.024,.024,{s:!1});for(const mt of[-1,1])M(ke,b.cyl,Ee,mt*.07,.08,.02,.018,.16,.018,{s:!1});ke.position.set(d,0,T),s.add(ke);const ot={kind:"chicken",group:ke,glb:null,legs:null,gait:0,head:Ye,tail:null,fluff:null,x:d,z:T,yaw:ft(0,Zi),tx:d,tz:T,hasTarget:!1,wait:ft(.4,1.8),phase:ft(0,5),speed:1.15,timer:L,slot:G,eat:0,bubble:null,penId:ne,baby:te,grow:ye,breedCd:Le};return bn.push(ot),rc(ot),ot},Nl=(d,T,L,G,ne=0,te=!1,ye=1,Le=ft(25,45))=>{const ke=new tt,Ve=D(16249315,{rough:1,flat:!0}),Ie=D(4207919),ie=D(15781311,{rough:1}),Ee=D(1906452);M(ke,b.sph,ie,0,.5,0,.24,.2,.3,{s:!1});const qe=new tt;ke.add(qe),M(qe,b.puff,Ve,0,.55,0,.34,.3,.42),M(qe,b.puff,Ve,.2,.58,.1,.2,.2,.24,{s:!1}),M(qe,b.puff,Ve,-.2,.58,.08,.2,.2,.24,{s:!1}),M(qe,b.puff,Ve,.16,.6,-.2,.2,.2,.22,{s:!1}),M(qe,b.puff,Ve,-.16,.62,-.2,.2,.2,.22,{s:!1}),M(qe,b.puff,Ve,0,.78,-.02,.22,.18,.26,{s:!1});const Ye=new tt;Ye.position.set(0,.64,.38),ke.add(Ye),M(Ye,b.sph,Ie,0,0,.05,.15,.16,.17),M(Ye,b.puff,Ve,0,.14,0,.11,.09,.11,{s:!1});for(const mt of[-1,1])M(Ye,b.sph,Ie,mt*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,mt*.5]}),M(Ye,b.sph,D(16777215),mt*.07,.04,.2,.028,.032,.02,{s:!1}),M(Ye,b.sph,Ee,mt*.07,.04,.215,.016,.02,.012,{s:!1});for(const mt of[-1,1])for(const nt of[-1,1])M(ke,b.cyl,Ie,mt*.15,.15,nt*.2,.055,.3,.055,{s:!1});ke.position.set(d,0,T),s.add(ke);const ot={kind:"sheep",group:ke,glb:null,legs:null,gait:0,head:Ye,tail:null,fluff:qe,x:d,z:T,yaw:ft(0,Zi),tx:d,tz:T,hasTarget:!1,wait:ft(.6,2),phase:ft(0,5),speed:.85,timer:L,slot:G,eat:0,bubble:pe("🧶"),penId:ne,baby:te,grow:ye,breedCd:Le};return bn.push(ot),rc(ot),ot},Ch=(d,T,L,G,ne=0,te=!1,ye=1,Le=ft(30,55))=>{const ke=new tt,Ve=D(16775150),Ie=D(3814192),ie=D(15972022),Ee=D(15918018),qe=D(2301210);M(ke,b.sph,Ve,0,.84,0,.42,.36,.62),M(ke,b.sph,Ie,.34,.98,.12,.1,.2,.26,{s:!1}),M(ke,b.sph,Ie,-.36,.78,-.18,.08,.2,.24,{s:!1}),M(ke,b.sph,Ie,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const nt of[-1,1])for(const qt of[-1,1])M(ke,b.cyl,Ve,nt*.24,.26,qt*.4,.09,.52,.09),M(ke,b.cyl,Ie,nt*.24,.055,qt*.4,.095,.11,.095,{s:!1});const Ye=new tt;Ye.position.set(0,1.02,.56),ke.add(Ye),M(Ye,b.box,Ve,0,.12,.14,.32,.3,.34),M(Ye,b.box,ie,0,0,.36,.3,.19,.18);for(const nt of[-1,1])M(Ye,b.sph,qe,nt*.068,.03,.455,.024,.03,.02,{s:!1}),M(Ye,b.sph,qe,nt*.13,.18,.31,.03,.035,.03,{s:!1}),M(Ye,b.sph,Ve,nt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,nt*.35]}),M(Ye,b.cone,Ee,nt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-nt*.35]});const ot=new tt;ot.position.set(0,.9,-.58),ke.add(ot),M(ot,b.cyl,Ve,0,-.22,0,.03,.46,.03,{s:!1}),M(ot,b.sph,Ie,0,-.46,0,.06,.09,.06,{s:!1}),ke.position.set(d,0,T),s.add(ke);const mt={kind:"cow",group:ke,glb:null,legs:null,gait:0,head:Ye,tail:ot,fluff:null,x:d,z:T,yaw:ft(0,Zi),tx:d,tz:T,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.85,timer:L,slot:G,eat:0,bubble:pe("🥛"),penId:ne,baby:te,grow:ye,breedCd:Le};return bn.push(mt),rc(mt),mt},Ph=(d,T,L,G,ne=0,te=!1,ye=1,Le=ft(25,45))=>{const ke=new tt,Ve=D(16033720),Ie=D(14713755),ie=D(2761504);M(ke,b.sph,Ve,0,.42,0,.3,.28,.44);for(const Ye of[-1,1])for(const ot of[-1,1])M(ke,b.cyl,Ie,Ye*.16,.12,ot*.26,.07,.24,.07,{s:!1});const Ee=new tt;Ee.position.set(0,.5,.34),ke.add(Ee),M(Ee,b.sph,Ve,0,0,.05,.2,.19,.2),M(Ee,b.cyl,Ie,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const Ye of[-1,1])M(Ee,b.cone,Ve,Ye*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,Ye*-.35]}),M(Ee,b.sph,ie,Ye*.085,.07,.16,.024,.028,.02,{s:!1});ke.position.set(d,0,T),s.add(ke);const qe={kind:"pig",group:ke,glb:null,legs:null,gait:0,head:Ee,tail:null,fluff:null,x:d,z:T,yaw:ft(0,Zi),tx:d,tz:T,hasTarget:!1,wait:ft(.5,1.8),phase:ft(0,5),speed:.62,timer:L,slot:G,eat:0,bubble:pe("🍄"),penId:ne,baby:te,grow:ye,breedCd:Le};return bn.push(qe),rc(qe),qe},Ul=(d,T,L,G,ne=0,te=!1,ye=1)=>{const Le=bn.length;return(d==="chicken"?oc:d==="sheep"?Nl:d==="cow"?Ch:Ph)(T,L,G,Le,ne,te,ye)},dm=(d,T)=>{const L=Li(T),G=Qt(L.gateX+ft(-1.2,1.2),L.x1+.9,L.x2-.9),ne=Qt((L.z1+L.z2)/2+ft(-.8,.8),L.z1+.9,L.z2-.9),te=Ul(d,G,ne,999,T,!0,.15);return Jt(new O(G,1.6,ne),d==="cow"?"?? ?Naci? un ternero!":d==="sheep"?"?? ?Naci? un corderito!":d==="pig"?"?? ?Naci? un lech?n!":"?? ?Naci? un pollito!","#ffe36e",20),Dn(new O(G,.8,ne),[16773288,16758741,16777215],10,2.6),Rt.ready(),si(),te};oc(8.45,1.55,3,0),oc(10.2,2.05,6.5,1),oc(11.8,-.85,10,2),Nl(9.1,.55,5,3),Nl(11.35,1,13,4),Ch(10.55,-.55,6,5),Ph(9.4,2.35,8,6);const pm=(d,T,L)=>{const G=Li(d);return!(!G.built||T<G.x1+.7||T>G.x2-.7||L<G.z1+.7||L>G.z2-.7||d===0&&(T<9.05&&L<-1.05||T>10.65&&L<-1.75||T<8.8&&L>2))},Lh=(d,T,L,G,ne)=>{const te=T-d.x,ye=L-d.z,Le=Math.hypot(te,ye);if(Le<=.06)return!1;const ke=Math.min(Le,G*ne);return d.x+=te/Le*ke,d.z+=ye/Le*ke,d.yaw=_o(d.yaw,Math.atan2(te,ye),1-Math.exp(-7*ne)),d.phase+=ne*G*4.4,!0},Cs=new tt;s.add(Cs);const Ih=D(15909775),Dh=D(14240573),Fl=D(4156853),Nh=D(16042847),mm=D(7029800),kl=D(2366488),ac=[],na=[];for(const d of[-1,1]){const T=new tt;T.position.set(d*.115,.52,0),Cs.add(T),M(T,b.box,Fl,0,-.2,0,.17,.4,.19),M(T,b.box,mm,0,-.44,.035,.19,.15,.27,{s:!1}),ac.push(T)}const as=new tt;Cs.add(as),M(as,b.box,Fl,0,.76,0,.5,.46,.34),M(as,b.box,Dh,0,.98,0,.54,.2,.36),M(as,b.box,Fl,0,.92,.18,.28,.24,.03,{s:!1});for(const d of[-1,1])M(as,b.sph,D(16767050,{rough:.5}),d*.09,.97,.2,.03,.03,.02,{s:!1});for(const d of[-1,1]){const T=new tt;T.position.set(d*.34,.97,0),as.add(T),M(T,b.box,Dh,0,-.13,0,.15,.3,.17),M(T,b.sph,Ih,0,-.34,0,.085,.085,.085,{s:!1}),na.push(T)}const cs=new tt;cs.position.set(0,1.13,0),as.add(cs),M(cs,b.sph,Ih,0,.12,0,.23,.23,.22);for(const d of[-1,1])M(cs,b.sph,kl,d*.082,.15,.195,.03,.036,.02,{s:!1}),M(cs,b.sph,D(16095898),d*.14,.08,.172,.048,.036,.03,{s:!1});M(cs,b.sph,D(15774084),0,.09,.225,.038,.034,.03,{s:!1}),M(cs,b.cyl,Nh,0,.28,0,.43,.045,.43),M(cs,b.cyl,Nh,0,.4,0,.21,.21,.21),M(cs,b.cyl,D(14240573),0,.325,0,.222,.06,.222,{s:!1}),Cs.position.set(-3.25,0,3.85),Cs.rotation.y=.85;let Js=null,zl=null;Ll("farmer").then(d=>{if(!d||ua)return;const T=fm(d),L=T?Il(T.root,ta.farmer):Dl(d,ta.farmer);for(const G of ac)G.visible=!1;as.visible=!1,Cs.add(L),Js=L,T&&(zl=T.rig)});const qi=new tt;s.add(qi);const cc=D(13208139),Uh=D(15982528),gm=D(4863011);M(qi,b.sph,cc,0,.38,0,.2,.19,.32),M(qi,b.sph,Uh,0,.36,.2,.15,.15,.16,{s:!1});for(const d of[-1,1])for(const T of[-1,1])M(qi,b.box,cc,d*.11,.1,T*.2,.075,.2,.075,{s:!1});const Qs=new tt;Qs.position.set(0,.56,.26),qi.add(Qs),M(Qs,b.sph,cc,0,0,0,.16,.15,.15),M(Qs,b.sph,Uh,0,-.035,.14,.085,.07,.11,{s:!1}),M(Qs,b.sph,kl,0,-.02,.24,.035,.03,.03,{s:!1});for(const d of[-1,1])M(Qs,b.box,gm,d*.13,.09,-.03,.07,.17,.06,{r:[0,0,d*.3],s:!1}),M(Qs,b.sph,kl,d*.07,.05,.13,.024,.028,.02,{s:!1});const lc=new tt;lc.position.set(0,.45,-.3),qi.add(lc),M(lc,b.box,cc,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const Ct={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};qi.position.set(Ct.x,0,Ct.z);let uc=null;Ll("dog").then(d=>{if(!d||ua)return;const T=Dl(d,ta.dog);for(const L of qi.children)L.visible=!1;qi.add(T),uc=T});const Fh=[],kh=[16767050,16777215,16224179,9425919,16757611];for(let d=0;d<5;d++){const T=new tt,L=D(kh[d],{rough:.6,emissive:kh[d],ei:.2}),G=M(T,b.quad,L,-.1,0,0,.22,1,.16,{s:!1}),ne=M(T,b.quad,L,.1,0,0,.22,1,.16,{s:!1});s.add(T),Fh.push({g:T,w1:G,w2:ne,cx:ft(-1.5,4),cz:ft(0,5.2),r:ft(1.2,3),sp:ft(.4,.8),ph:ft(0,6)})}const Ol=520,zh=15,ls=new Float32Array(Ol*6);{const d=Ea(99);for(let T=0;T<Ol;T++){const L=d()*34-15,G=d()*27-12,ne=d()*zh;ls[T*6]=L,ls[T*6+1]=ne,ls[T*6+2]=G,ls[T*6+3]=L+.06,ls[T*6+4]=ne-.45,ls[T*6+5]=G}}const Oh=new sn,Bl=new pn(ls,3);Bl.setUsage(Pg),Oh.setAttribute("position",Bl);const Bh=new _l({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),Wr=new sh(Oh,Bh);Wr.frustumCulled=!1,Wr.visible=!1,s.add(Wr);let cn=30,Ps=0,Ls=!1,ia=!0,Xr=0,us=!0,_i=0,qr=0,Hh=!1,Vh=!1;const $n=[],sa=[],Yr=2,jr=60;let ra=0,fc=0,$r=0,Gh=-1;const mi={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0},Gt={wheat:0,carrot:0,berry:0,pumpkin:0,melon:0},fs={wheat:6,carrot:14,berry:24,pumpkin:30,melon:35},Wt={state:"idle",t:0,x:9.6,z:6.2};let hn=1,oa=1,hc=0,Is=0,Di=0;const Kn=24;let xn=10,dc=0,Ds=0,aa=0,Xt=0,ca="",hs=null;const Zn={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0},Te={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},ds={x:Te.x,z:Te.z},Ni=[],Kr=[],pc=[],Hl=26,xm=22,vm=18,Wh=26;let bi=null,la=null;const ym=d=>{if(!la)try{const T=d.createBuffer(1,Math.floor(d.sampleRate*2),d.sampleRate),L=T.getChannelData(0);for(let Le=0;Le<L.length;Le++)L[Le]=Math.random()*2-1;const G=d.createBufferSource();G.buffer=T,G.loop=!0;const ne=d.createBiquadFilter();ne.type="highpass",ne.frequency.value=380;const te=d.createBiquadFilter();te.type="lowpass",te.frequency.value=1900;const ye=d.createGain();ye.gain.value=0,G.connect(ne).connect(te).connect(ye).connect(d.destination),G.start(),la={src:G,gain:ye}}catch{la=null}},Zr=()=>{if(!bi)try{const d=window.AudioContext??window.webkitAudioContext;d&&(bi=new d)}catch{bi=null}return bi&&bi.state==="suspended"&&bi.resume().catch(()=>{}),bi&&ym(bi),bi},en=(d,T=.12,L="sine",G=.07,ne=0,te=0)=>{const ye=bi;if(!ye)return;const Le=ye.currentTime+te,ke=ye.createOscillator(),Ve=ye.createGain();ke.type=L,ke.frequency.setValueAtTime(d,Le),ne&&ke.frequency.exponentialRampToValueAtTime(Math.max(30,d+ne),Le+T),Ve.gain.setValueAtTime(1e-4,Le),Ve.gain.exponentialRampToValueAtTime(G,Le+.012),Ve.gain.exponentialRampToValueAtTime(1e-4,Le+T),ke.connect(Ve).connect(ye.destination),ke.start(Le),ke.stop(Le+T+.03)},ps=(d=.12,T=.05,L=0)=>{const G=bi;if(!G)return;const ne=G.currentTime+L,te=Math.max(1,Math.floor(G.sampleRate*d)),ye=G.createBuffer(1,te,G.sampleRate),Le=ye.getChannelData(0);for(let Ie=0;Ie<te;Ie++)Le[Ie]=(Math.random()*2-1)*(1-Ie/te);const ke=G.createBufferSource();ke.buffer=ye;const Ve=G.createGain();Ve.gain.value=T,ke.connect(Ve).connect(G.destination),ke.start(ne)},Rt={plant:()=>{ps(.08,.05),en(300,.1,"triangle",.08,160)},harvest:(d=!1)=>{en(660,.09,"triangle",.07),en(880,.09,"triangle",.07,0,.07),en(d?1320:1100,.16,"triangle",.075,0,.14),d&&en(1760,.22,"sine",.06,0,.24)},egg:()=>{en(520,.08,"sine",.07,220)},milk:()=>{en(300,.12,"triangle",.08,180),en(520,.1,"triangle",.06,0,.09)},shear:()=>{ps(.14,.06),ps(.09,.045,.1),en(620,.1,"triangle",.06,120,.16)},feed:()=>{ps(.07,.06),ps(.07,.05,.1),ps(.07,.055,.2),en(700,.12,"sine",.05,0,.26)},water:()=>{ps(.16,.05),en(620,.1,"sine",.05,260,.03),en(880,.14,"sine",.04,320,.11)},cast:()=>{ps(.09,.04),en(420,.12,"sine",.05,240)},bite:()=>{en(880,.08,"triangle",.07),en(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((d,T)=>en(d,.14,"triangle",.07,0,T*.08))},pet:()=>{en(720,.09,"sine",.05,180),en(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((d,T)=>{en(d,.22,"triangle",.08,0,T*.09),en(d*2,.18,"sine",.03,0,T*.09)})},goal:()=>{[784,988,1175].forEach((d,T)=>en(d,.16,"sine",.06,0,T*.07))},error:()=>{en(180,.1,"square",.035,-40)},ready:()=>{en(880,.08,"sine",.035)}},ii={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},_m=(d,T)=>{const L=bi;if(!L||!la)return;const G=us&&L.state==="running"&&!document.hidden;if(la.gain.gain.setTargetAtTime(G&&h?.075:0,L.currentTime,.45),!G||Ls)return;const ne=T>.38,te=T<.22;if(ii.bird-=d,ii.bird<=0&&(ii.bird=ft(2.4,6.8),ne&&!h)){const ye=ft(2200,3300),Le=2+Math.floor(Math.random()*3);for(let ke=0;ke<Le;ke++)en(ye+ft(-180,260),ft(.05,.09),"sine",ft(.009,.018),ft(420,950),ke*ft(.09,.15))}if(ii.cricket-=d,ii.cricket<=0&&(ii.cricket=ft(1.1,3),te&&!h)){const ye=ft(3900,4500),Le=3+Math.floor(Math.random()*3);for(let ke=0;ke<Le;ke++)en(ye,.032,"sine",.007,0,ke*.075)}if(ii.moo-=d,ii.moo<=0&&(ii.moo=ft(10,22),!h)){const ye=bn.find(Le=>Le.kind==="cow"&&Math.hypot(Le.x-Te.x,Le.z-Te.z)<12);if(ye){const Le=Qt(1-Math.hypot(ye.x-Te.x,ye.z-Te.z)/14,.2,1)*.03;en(150,.17,"triangle",Le,26),en(134,.62,"triangle",Le*1.15,-50,.14)}}if(ii.cluck-=d,ii.cluck<=0&&(ii.cluck=ft(4,9),!h)){const ye=bn.find(Le=>Le.kind==="chicken"&&Math.hypot(Le.x-Te.x,Le.z-Te.z)<8);if(ye){const Le=Qt(1-Math.hypot(ye.x-Te.x,ye.z-Te.z)/10,.25,1)*.022;en(780,.055,"triangle",Le,150),en(650,.07,"triangle",Le,-50,.1),Math.random()<.6&&en(730,.055,"triangle",Le,140,.24)}}if(ii.wave-=d,ii.wave<=0){ii.wave=ft(2.6,5.4);const ye=Math.hypot(Te.x-10.2,Te.z-6.6);if(ye<10.5&&!h){const Le=Qt(1-ye/11.5,.2,1)*.03;ps(.9,Le),ps(.65,Le*.55,.32)}}};o("keydown",()=>{Zr()}),o("pointerdown",()=>{Zr()}),o("pointerdown",()=>{ze&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",d=>{ze&&document.pointerLockElement===t&&(Te.yaw-=d.movementX*.0032,Te.pitch=Qt(Te.pitch-d.movementY*.0026,-1.2,1.2))});const Vl=()=>{ia&&(ia=!1,H.classList.add("hide"),Zr(),window.setTimeout(()=>{H.isConnected&&(H.style.display="none")},480))};q.addEventListener("click",d=>{d.preventDefault(),d.stopPropagation(),Vl()}),H.addEventListener("pointerdown",d=>{q.contains(d.target)||Vl()}),o("keydown",d=>{ia&&(d.code==="Enter"||d.code==="Space"||d.code==="KeyE")&&(d.preventDefault(),Vl())});let ua=!1;a.addEventListener("abort",()=>{ua=!0;try{bi?.close()}catch{}});const Ot=(d,T=1.9)=>{N.textContent=d,dc=T,N.style.opacity="1"},Jt=(d,T,L="#ffffff",G=20,ne=1.1)=>{Kr.length>34&&Kr.shift().el.remove();const te=document.createElement("div");te.className="farm-float",te.textContent=T,te.style.color=L,te.style.fontSize=G+"px",n.appendChild(te),Kr.push({el:te,pos:d.clone(),life:ne,max:ne,vel:1.15})},Dn=(d,T,L=8,G=3)=>{for(let ne=0;ne<L;ne++){let te=pc.find(ke=>ke.life<=0);if(!te){if(pc.length>=96)break;const ke=new lt(b.box,ge(T[0]));ke.castShadow=!1,s.add(ke),te={mesh:ke,v:new O,spin:new O,life:0,max:1},pc.push(te)}te.mesh.visible=!0,te.mesh.material=ge(T[ne%T.length]),te.mesh.position.set(d.x+ft(-.15,.15),d.y+ft(-.1,.15),d.z+ft(-.15,.15));const ye=ft(0,Zi),Le=ft(.4,1)*G;te.v.set(Math.cos(ye)*Le*.7,ft(.6,1.3)*G,Math.sin(ye)*Le*.7),te.spin.set(ft(-8,8),ft(-8,8),ft(-8,8)),te.max=te.life=ft(.55,.95),te.mesh.scale.setScalar(ft(.06,.11))}},Gl=()=>hn===1?150:hn===2?320:0,Jr=[{text:"Planta tu primer cultivo",done:()=>Zn.planted>=1},{text:"Cosecha 3 cultivos",done:()=>Zn.harvests>=3},{text:"Recoge 3 productos de tus animales",done:()=>Zn.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>hn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>hn>=3}],Xh=()=>{aa=1,z.innerHTML=Ds<Jr.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${Jr[Ds].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},qh=()=>{const d=Math.floor(f/1440)+1,T=Math.floor(f%1440),L=String(Math.floor(T/60)).padStart(2,"0"),G=String(T%60).padStart(2,"0"),ne=h?"🌧️":T>=360&&T<1140?"🌤️":"🌙";v.textContent=`${ne} Día ${d} · ${L}:${G}`},fa=()=>{C.innerHTML=`<span>🌾<b>${mi.wheat}</b></span><span>🥕<b>${mi.carrot}</b></span><span>🍓<b>${mi.berry}</b></span><span>🎃<b>${mi.pumpkin}</b></span><span>🍈<b>${mi.melon}</b></span><span>🐟<b>${mi.fish}</b></span>`},mc=()=>{de.forEach((d,T)=>{d.classList.toggle("sel",T===Ps),d.classList.toggle("off",cn<gs[T].cost)})},gc=()=>{P.textContent=Ls?"▶️":"⏸️",P.title=Ls?"Reanudar (P)":"Pausar (P)",R.textContent=`⏩ ${Ta[Xr]}x`,R.classList.toggle("off",Ta[Xr]===1),A.textContent=us?"🎵":"🔇",A.classList.toggle("off",!us),A.title=us?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",k.style.display=Ls?"block":"none"},Yh=d=>{Ls!==d&&(Ls=d,gc())},jh=()=>{Xr=(Xr+1)%Ta.length,gc(),Ot(`Velocidad del tiempo: ${Ta[Xr]}x ⏩`,1.2),Rt.ready()},$h=()=>{us=!us,gc(),Ot(us?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),us&&Zr()},si=()=>{(qr>2||qr<=0)&&(qr=2)},Mi=d=>{cn+=d,hc=1,d<0&&(Is=.35),_.textContent=String(cn),mc(),si()},Kh=()=>{Pi.group.visible=hn===1,mn.visible=hn===1,Pn.visible=hn>=2,B.visible=hn>=3;const d=hn>=3?Cn:qn;is.front.material=d,is.back.material=d,g.textContent=hn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${hn}`},bm=d=>{const T=gs[Ps];if(cn<T.cost){Rt.error(),Is=.5,Ot(`Te faltan ${T.cost-cn} 🪙 para sembrar ${T.name.toLowerCase()}`);return}Mi(-T.cost),d.state="growing",d.watered=!1,d.waterDrop.visible=!1,d.crop=T,d.stage=0,d.t=0,As(d,0),Zn.planted++,Jt(new O(d.x,1,d.z),`${T.icon} ${T.name}`,"#fff8e8",15),Dn(new O(d.x,.3,d.z),[10119743,8146477,12552792],5,1.8),Rt.plant()},Zh=d=>{const T=d.crop,L=Math.random()<.12,G=L?2:1;Zn.harvests++,mi[T.id]+=G,fa(),L&&Zn.golden++,d.state="empty",d.t=0,d.watered=!1,d.waterDrop.visible=!1,d.glow.visible=!1,d.cropGroup&&(d.cropGroup.removeFromParent(),d.cropGroup=null),Jt(new O(d.x,1.25,d.z),L?`¡Dorada! +${G} ${T.icon}`:`+${G} ${T.icon}`,L?"#ffe36e":"#fff2b0",L?24:22),Jt(new O(d.x,.85,d.z),T.icon,"#ffffff",20,.9),Dn(new O(d.x,.7,d.z),L?[16767050,16774056,16756778]:[16767050,16773560,9425770],L?18:11,2.8),Rt.harvest(L),L?Ot("¡Cosecha dorada! Doble cosecha ✨ (véndela en la camioneta)"):Zn.harvests===1&&Ot("Lleva la cosecha a la camioneta para venderla 🚚",2.2),si()},Mm=()=>{if(hn>=3){Rt.error();return}const d=Gl();if(cn<d){Rt.error(),Ot(`Faltan ${d-cn} 🪙 para mejorar la casa`);return}Mi(-d),hn++,Kh(),oa=0,Rt.upgrade(),Ot(hn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const T=new O(-6.2,2.6,-2.9);Dn(T,[16739179,16767050,6538685,16224179,9425770],28,5.6),Dn(new O(-7.8,4.6,-3),[16767050,16777215],14,4.6),Dn(new O(-4.6,4.6,-3),[16767050,16777215],14,4.6),Jt(new O(-6.2,4.8+hn*1.1,-4.6),`¡Nivel ${hn}!`,"#ffe36e",28,1.6)},wm={chicken:25,sheep:45,cow:90,pig:60},Sm={chicken:"gallina",sheep:"oveja",cow:"vaca",pig:"cerdo"},Em={chicken:"??",sheep:"??",cow:"??",pig:"??"},Jh=(d,T)=>{const L=Li(T);if(!L.built){Rt.error(),Ot("Primero construye el corral",1.4);return}if(Hr(T).length>=Ks(T)){Rt.error(),Ot("Este corral est? lleno",1.6);return}const G=wm[d];if(cn<G){Rt.error(),Is=.5,Ot("Te faltan "+(G-cn)+" ?? para comprar "+Sm[d],1.6);return}Mi(-G);const ne=Qt(L.gateX+ft(-1.2,1.2),L.x1+.9,L.x2-.9),te=Qt((L.z1+L.z2)/2+ft(-.8,.8),L.z1+.9,L.z2-.9);Ul(d,ne,te,d==="chicken"?6:d==="cow"?18:d==="pig"?16:20,T,!1,1),Jt(new O(ne,1.8,te),Em[d]+" ?Comprado!","#ffe36e",20),Dn(new O(ne,.8,te),[16767050,9425770,16777215],10,2.6),Rt.ready(),si()},Tm=d=>{const T=Li(d);if(!(!T||T.built)){if(cn<T.cost){Rt.error(),Is=.5,Ot("Te faltan "+(T.cost-cn)+" ?? para construir el corral",1.6);return}Mi(-T.cost),T.built=!0,Vr(),Dn(new O(T.gateX,1,T.z2),[16767050,13208162,9425770],18,3.2),Jt(new O(T.gateX,2,T.z2),"?? ?Corral listo!","#ffe36e",22),Rt.upgrade(),si()}},Am=d=>{const T=pi.filter(ye=>ye.built);if(T.length<2){Ot("Construye otro corral para mover animales",1.6);return}const L=T.map(ye=>ye.id),G=L.indexOf(d.penId),ne=L[(G+1)%L.length],te=Li(ne);if(Hr(ne).length>=Ks(ne)){Rt.error(),Ot("Ese corral est? lleno",1.4);return}d.penId=ne,d.x=Qt(te.gateX+ft(-1,1),te.x1+.9,te.x2-.9),d.z=Qt((te.z1+te.z2)/2+ft(-.8,.8),te.z1+.9,te.z2-.9),d.tx=d.x,d.tz=d.z,d.hasTarget=!1,d.wait=.2,d.group.position.set(d.x,0,d.z),Jt(new O(d.x,1.6,d.z),"?? Movido a "+te.name,"#cfefff",18),Rt.plant(),si()},Qh=d=>{if(d.baby){Rt.error(),Ot("Aún es pequeño, deja que crezca 🍼",1.4);return}if(d.timer>0){Rt.error();return}const T=new O(d.x,d.kind==="cow"?1.45:1.05,d.z);Zn.animalGoods++,d.kind==="cow"?(Mi(14),d.timer=xm,Jt(new O(d.x,2.35,d.z),"+14 🥛","#ffd84a",21),Dn(T,[16777215,16774089,12576511],9,2.2),Rt.milk()):d.kind==="pig"?(Mi(12),d.timer=vm,Jt(new O(d.x,1.5,d.z),"+12 🍄","#ffd84a",21),Dn(T,[10119743,14266442,16033720],9,2.2),Rt.shear()):(Mi(18),d.timer=Hl,Jt(new O(d.x,1.6,d.z),"+18 🧶","#ffd84a",21),Dn(T,[16777215,16249315,15721161],11,2.2),Rt.shear()),Jt(new O(d.x,d.kind==="cow"?2.4:2,d.z),"❤️","#ff6b81",19)},ed=()=>{if(Di>0){Rt.error(),Ot(`El comedero estará listo en ${Math.ceil(Di)} s`);return}Di=Wh,si(),yr.visible=!1,Rt.feed(),Ot("¡A comer! 🐔🐑🐄",1.6);for(const d of bn)d.eat=4.8,d.wait=0,d.hasTarget=!1,d.kind==="chicken"?d.timer=Math.max(.8,d.timer-5):d.kind==="cow"?d.timer=Math.max(0,d.timer-9):d.timer=Math.max(0,d.timer-10),Jt(new O(d.x,d.kind==="cow"?1.9:d.kind==="sheep"?1.45:d.kind==="pig"?1.25:.95,d.z),"❤️","#ff6b81",d.kind==="chicken"?14:19,1.2);Dn(new O(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8);for(const d of pi)if(d.built)for(const T of["chicken","sheep","cow","pig"]){const L=bn.filter(G=>G.penId===d.id&&G.kind===T&&!G.baby&&G.breedCd<=0);L.length>=2&&Hr(d.id).length<Ks(d.id)&&(L[0].breedCd=120,L[1].breedCd=120,dm(T,d.id))}},td=(d,T,L)=>{const G=new tt;G.position.set(d,.1,T),G.scale.setScalar(.01),s.add(G),M(G,b.sph,D(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const ne=new lt(b.ring,new Tn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}));ne.rotation.x=-Math.PI/2,ne.position.y=.02,ne.scale.setScalar(.28),G.add(ne),Ni.push({group:G,x:d,z:T,age:L})},Rm=d=>{const T=Qt(d.x+Math.sin(d.yaw)*.42,7.05,11.9),L=Qt(d.z+Math.cos(d.yaw)*.42,-2.7,3.35);td(T,L,0),Rt.egg(),si()},nd=d=>d.watered||d.state!=="growing"?!1:xn<=0&&!h?(Rt.error(),Ot("No tienes agua. Recógela en el barril o en el estanque 💧",1.8),!1):(h||(xn=Math.max(0,xn-1)),d.watered=!0,d.waterDrop.visible=!0,d.t=Math.min(d.crop.grow,d.t+d.crop.grow*.3),si(),Jt(new O(d.x,1,d.z),h?"🌧️ ¡Regada!":"💧 ¡Regada!","#8fd3ff",16),Dn(new O(d.x,.45,d.z),[9425919,12576511,16777215],8,2),Rt.water(),!0),id=(d=Kn)=>{if(xn>=Kn)return Ot("El agua ya está llena 💧",1.2),!1;const T=xn;return xn=Qt(xn+d,0,Kn),Jt(new O(Te.x,1.6,Te.z),`+${Math.round(xn-T)} 💧`,"#8fd3ff",18),Rt.water(),si(),!0},Cm=()=>{const d=Te.x-10.2,T=Te.z-6.6,L=Math.hypot(d,T)||1;Wt.state="cast",Wt.t=ft(1.3,2.9),Wt.x=10.2+d/L*1,Wt.z=6.6+T/L*.72,De.position.set(Wt.x,.07,Wt.z),De.visible=!0,fe.position.set(Wt.x,.045,Wt.z),fe.visible=!0,Rt.cast(),Ot("🎣 Lanzas el anzuelo… espera a que pique",1.8)},Pm=()=>{const d=cM();Wt.state="idle",Wt.t=0,De.visible=!1,fe.visible=!1,Mi(d.value),Zn.fish++,mi.fish++,fa(),Jt(new O(Te.x,1.8,Te.z),`${d.icon} +${d.value} 🪙`,"#ffe36e",23),Jt(new O(Te.x,1.35,Te.z),`${d.name}`,"#ffffff",16,1.3),Dn(new O(Te.x,1,Te.z),d.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],d.id==="dorado"?20:12,3),Rt.catch(),Ot(d.id==="dorado"?`✨ ¡Pez dorado! +${d.value} 🪙`:`¡Has pescado ${d.name.toLowerCase()}! +${d.value} 🪙`,2.2)},Lm=()=>{Ct.happy=2.2,Zn.pets++,Jt(new O(Ct.x,1.05,Ct.z),"❤️","#ff6b81",24),Jt(new O(Ct.x,1.35,Ct.z),"¡Guau!","#fff8e8",15,1.1),Dn(new O(Ct.x,.7,Ct.z),[16748453,16765404,16777215],9,2.3),Rt.pet(),si()},tn=(d,T,L=-1/0,G=1/0)=>typeof d=="number"&&Number.isFinite(d)?Qt(d,L,G):T,xc=()=>{if(!(Hh||ua||!n.isConnected))try{localStorage.setItem(zu,JSON.stringify({v:1,savedAt:Date.now(),coins:cn,selected:Ps,houseLevel:hn,feedT:Di,goalIndex:Ds,worldMinutes:f,isRaining:h,rainTimer:ra,rainDuration:fc,rainCheckTimer:$r,ambientOn:us,waterStored:xn,pantry:{...mi},truckCargo:{...Gt},stats:{...Zn},player:[Te.x,Te.z,Te.yaw],homeItems:{...be},pens:pi.map(d=>({id:d.id,built:d.built})),workers:$n.map(d=>({x:+d.x.toFixed(2),z:+d.z.toFixed(2)})),plots:dt.map(d=>[d.state,d.crop.id,Math.round(d.t*100)/100,d.watered?1:0]),animals:bn.map(d=>({kind:d.kind,x:+d.x.toFixed(2),z:+d.z.toFixed(2),timer:Math.round(Math.max(0,d.timer)*10)/10,penId:d.penId,baby:d.baby?1:0,grow:+d.grow.toFixed(3),breedCd:Math.round(Math.max(0,d.breedCd)*10)/10})),eggs:Ni.map(d=>[d.x,d.z,d.age])}))}catch{}},Im=()=>{let d;try{const T=localStorage.getItem(zu);if(!T)return!1;const L=JSON.parse(T);if(!L||typeof L!="object")return!1;d=L}catch{return!1}if(!d||d.v!==1)return!1;try{cn=Math.round(tn(d.coins,30,0,1e9)),Ps=Math.round(tn(d.selected,0,0,gs.length-1)),hn=Math.round(tn(d.houseLevel,1,1,3)),Ds=Math.round(tn(d.goalIndex,0,0,Jr.length)),Di=tn(d.feedT,0,0,Wh),xn=tn(d.waterStored,10,0,Kn),f=tn(d.worldMinutes,540,0,1e9),h=d.isRaining===!0,ra=tn(d.rainTimer,0,0,7200),fc=tn(d.rainDuration,0,0,7200),$r=tn(d.rainCheckTimer,10,0,10),us=d.ambientOn!==!1;const T=Array.isArray(d.pens)?d.pens:[];for(const Ie of T){if(!Ie||typeof Ie!="object")continue;const ie=Ie,Ee=pi.find(qe=>qe.id===Math.round(tn(ie.id,-1)));Ee&&Ee.id!==0&&(Ee.built=ie.built===!0)}const L=d.homeItems;if(L&&typeof L=="object"){const Ie=L;for(const ie of Object.keys(be))be[ie]=Ie[ie]===!0}const G=d.pantry;if(G&&typeof G=="object"){const Ie=G;for(const ie of Object.keys(mi))mi[ie]=Math.round(tn(Ie[ie],0,0,1e9))}const ne=d.truckCargo;if(ne&&typeof ne=="object"){const Ie=ne;for(const ie of Object.keys(Gt))Gt[ie]=Math.round(tn(Ie[ie],0,0,999))}const te=d.stats;if(te&&typeof te=="object"){const Ie=te;for(const ie of Object.keys(Zn))Zn[ie]=Math.round(tn(Ie[ie],0,0,1e9))}if(Array.isArray(d.player)){const Ie=tn(d.player[0],Te.x,-16,16),ie=tn(d.player[1],Te.z,-12,12);Ge(Ie,ie)||(Te.x=Ie,Te.z=ie,Te.yaw=tn(d.player[2],Te.yaw),ds.x=Te.x,ds.z=Te.z)}const ye=Array.isArray(d.plots)?d.plots:[];for(let Ie=0;Ie<dt.length&&Ie<ye.length;Ie++){const ie=dt[Ie],Ee=ye[Ie];if(!Array.isArray(Ee))continue;const qe=Ee[0]==="growing"||Ee[0]==="ready"?Ee[0]:"empty",Ye=gs.find(mt=>mt.id===Ee[1]);if(qe==="empty"||!Ye)continue;ie.crop=Ye,ie.state=qe,ie.watered=Ee[3]===1||Ee[3]===!0,ie.t=tn(Ee[2],0,0,Ye.grow*6);const ot=Ye.grow*(ie.watered?.5:1);ie.stage=qe==="ready"||ie.t>=ot?2:ie.t>=ot*.45?1:0,As(ie,ie.stage),ie.glow.visible=qe==="ready",ie.waterDrop.visible=ie.watered&&qe==="growing"}const Le=Array.isArray(d.animals)?d.animals:[];if(Le.length>0&&typeof Le[0]=="object"&&Le[0]!==null&&"kind"in Le[0]){for(const Ie of bn)Ie.group.removeFromParent(),Ie.bubble&&Ie.bubble.remove();bn.length=0;for(const Ie of Le.slice(0,30)){if(!Ie||typeof Ie!="object")continue;const ie=Ie,Ee=ie.kind==="sheep"||ie.kind==="cow"||ie.kind==="pig"?ie.kind:"chicken",qe=Math.round(tn(ie.penId,0,0,2)),Ye=tn(ie.x,9,-12,12),ot=tn(ie.z,0,-10,10),mt=tn(ie.timer,10,0,600),nt=ie.baby===1||ie.baby===!0,qt=tn(ie.grow,nt?.2:1,0,1),Mn=tn(ie.breedCd,30,0,999),Lt=Ul(Ee,Ye,ot,mt,qe,nt,qt);Lt&&(Lt.breedCd=Mn)}}else bn.forEach((Ie,ie)=>{Ie.timer=tn(Le[ie],Ie.timer,0,600)});const ke=Array.isArray(d.eggs)?d.eggs:[];for(const Ie of ke.slice(0,8))Array.isArray(Ie)&&td(tn(Ie[0],9,7.05,11.9),tn(Ie[1],.5,-2.7,3.35),tn(Ie[2],0,0,60));const Ve=Array.isArray(d.workers)?d.workers:[];for(const Ie of Ve.slice(0,Yr)){if(!Ie||typeof Ie!="object")continue;const ie=Ie;let Ee=tn(ie.x,-8.8,-13,13),qe=tn(ie.z,-3.2,-10,10);Ge(Ee,qe)&&(Ee=-8.2,qe=-2.6),$n.push({x:Ee,z:qe,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:ft(.3,1.2),tx:-7.8,tz:-2.4,cd:0})}return rt(),!0}catch{return!1}},Wl=[{key:"bed",label:"Cama de paja",icon:"???",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"??",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"??",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"L?mpara",icon:"??",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"??",cost:120,level:3,x:-2.2,z:1.3}],Dm=()=>{let d=null;const T=Ve=>{(!d||Ve.score<d.score)&&(d=Ve)};if(ze){const Ve=Math.hypot(Te.x-60,Te.z-62.15);Ve<1.2&&T({kind:"exit",plot:null,animal:null,score:Ve/1.2});const Ie=Math.hypot(Te.x-(60+2.1),Te.z-(60-1.8));Ie<1.2&&T({kind:"workbench",plot:null,animal:null,score:Ie/1.2+.05});for(const ie of Wl){if(be[ie.key])continue;const Ee=Math.hypot(Te.x-(60+ie.x),Te.z-(60+ie.z));Ee<1.1&&T({kind:"homeitem",plot:null,animal:null,score:Ee/1.1+.1,item:ie.key})}return d}for(const Ve of dt){const Ie=Math.max(Math.abs(Te.x-Ve.x)-.675,0),ie=Math.max(Math.abs(Te.z-Ve.z)-.675,0),Ee=Math.hypot(Ie,ie);Ee<.55&&T({kind:"plot",plot:Ve,animal:null,score:Ee/.55+.2})}const L=Math.hypot(Te.x+6.2,Te.z+3.05);L<1.35&&T({kind:"door",plot:null,animal:null,score:L/1.35+.1});const G=Math.hypot(Te.x-7.75,Te.z-2.65);G<1.45&&T({kind:"trough",plot:null,animal:null,score:G/1.45+.15});const ne=Math.hypot(Te.x- -2.6,Te.z- -5.5);ne<1.4&&T({kind:"barrel",plot:null,animal:null,score:ne/1.4+.1});const te=Math.hypot(Te.x-10.2,Te.z-6.6);if(Wt.state!=="idle"&&te<3.6)return{kind:"pond",plot:null,animal:null,score:0};te<3.05&&T({kind:"pond",plot:null,animal:null,score:te/3.05*.5+.2});const ye=Math.hypot(Te.x-Ct.x,Te.z-Ct.z);ye<1.45&&T({kind:"dog",plot:null,animal:null,score:ye/1.45+.12});const Le=Math.hypot(Te.x- -9.4,Te.z- -3.8);Le<1.4&&T({kind:"hire",plot:null,animal:null,score:Le/1.4+.1});const ke=Math.hypot(Te.x- -10.4,Te.z-3);ke<1.8&&T({kind:"truck",plot:null,animal:null,score:ke/1.8+.1});for(const Ve of pi){const Ie=Math.hypot(Te.x-Ve.gateX,Te.z-(Ve.z2+.4));Ie<1.5&&(Ve.built?T({kind:"buy",plot:null,animal:null,score:Ie/1.5+.12,penId:Ve.id,buyKind:"chicken"}):T({kind:"pen",plot:null,animal:null,score:Ie/1.5+.1,penId:Ve.id}))}for(const Ve of bn){const Ie=Ve.kind==="cow"?1.5:Ve.kind==="chicken"?.85:1.05,ie=Math.hypot(Te.x-Ve.x,Te.z-Ve.z);ie<Ie&&T({kind:Ve.kind,plot:null,animal:Ve,score:ie/Ie+.15})}return d},Nm=()=>{ze=!0,J.visible=!0,Te.x=60,Te.z=60+1.4,Te.yaw=Math.PI,Te.pitch=0,xe(),Ot("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},Um=()=>{ze=!1,J.visible=!1,Te.x=-6.2,Te.z=-2.2,Te.yaw=Math.PI,ds.x=Te.x,ds.z=Te.z,Ot("🌿 De vuelta a la granja",1.2)},Fm=d=>{const T=Wl.find(L=>L.key===d);if(!(!T||be[d])){if(hn<T.level){Rt.error(),Ot(`Necesitas casa nivel ${T.level} para construir esto`,1.8);return}if(cn<T.cost){Rt.error(),Is=.5,Ot(`Te faltan ${T.cost-cn} 🪙 para ${T.label.toLowerCase()}`,1.6);return}Mi(-T.cost),be[d]=!0,xe(),Dn(new O(60+T.x,1,60+T.z),[16767050,16774056,9425770,16224179],16,3),Jt(new O(60+T.x,1.5,60+T.z),`${T.icon} ¡Listo!`,"#ffe36e",22),Rt.upgrade(),si()}},km=()=>{const d=hs;if(d)if((d.kind!=="pond"||Wt.state==="idle")&&(Te.act=1),d.kind==="plot"&&d.plot)d.plot.state==="empty"?bm(d.plot):d.plot.state==="ready"?Zh(d.plot):d.plot.watered?Ot("Esta parcela ya está regada 💧",1.2):nd(d.plot);else if(d.kind==="door")Nm();else if(d.kind==="exit")Um();else if(d.kind==="workbench")Mm();else if(d.kind==="homeitem"&&d.item)Fm(d.item);else if(d.animal){const T=d.animal;!T.baby&&T.kind!=="chicken"&&T.timer<=0?Qh(T):Am(T)}else if(d.kind==="trough")ed();else if(d.kind==="dog")Lm();else if(d.kind==="hire")ht();else if(d.kind==="pen"&&d.penId!=null)Tm(d.penId);else if(d.kind==="buy"&&d.penId!=null)Jh("chicken",d.penId);else if(d.kind==="truck"){const T=Gt.wheat+Gt.carrot+Gt.berry+Gt.pumpkin+Gt.melon,L=Gt.wheat*fs.wheat+Gt.carrot*fs.carrot+Gt.berry*fs.berry+Gt.pumpkin*fs.pumpkin+Gt.melon*fs.melon;if(T<=0){Rt.error(),Ot("Carga la camioneta con 1-5 y luego pulsa E para vender",1.8);return}Mi(L);for(const G of Object.keys(Gt))Gt[G]=0;Pl(),Jt(new O(-11.2,2,3),`+${L} 🪙`,"#ffd84a",24),Dn(new O(-11.2,1,3),[16767050,16773560,9425770],14,3),Rt.ready(),Ot(`¡Venta enviada! +${L} 🪙 🚚`,2),si()}else d.kind==="barrel"?xn>=Kn?Ot("El barril ya está lleno 💧",1.2):id(8):d.kind==="pond"&&(Wt.state==="bite"?Pm():Wt.state==="cast"?Ot("Aún no pica… espera un poco 🎣",1.2):xn<Kn?id(Kn-xn):Cm())},Xl=[];for(let d=0;d<12;d++){const T=new On({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),L=new lt(b.puff,T);L.visible=!1,L.castShadow=!1,s.add(L),Xl.push({m:L,mt:T,v:new O,life:0,max:1})}let ql=0;Vh=Im(),Kh(),Vr(),Pl(),_.textContent=String(cn),mc(),Xh(),qh(),fa(),gc(),Vh&&(Ot("💾 Partida recuperada",2.2),aa=0),o("pagehide",()=>xc()),o("beforeunload",()=>xc()),document.addEventListener("visibilitychange",()=>{document.hidden&&xc()},{signal:a});const Yl=new O,Yn=new O,zm=()=>({w:n.clientWidth||t.clientWidth||1,h:n.clientHeight||t.clientHeight||1});let sd=1,rd=1;const jl=(d,T,L)=>(Yl.set(d,T,L).project(e),{x:(Yl.x*.5+.5)*sd,y:(1-(Yl.y*.5+.5))*rd}),ha=(d,T,L,G,ne)=>{if(!d)return;if(!ne){d.style.display!=="none"&&(d.style.display="none");return}const te=jl(T,L,G);d.style.display="block",d.style.transform=`translate(-50%,-100%) translate(${te.x.toFixed(1)}px,${(te.y+Math.sin(Xt*4+T)*4).toFixed(1)}px)`},vc=(d,T,L)=>$n.some((G,ne)=>ne!==L&&G.task===d&&G.target===T),Om=d=>{rt();for(let T=0;T<$n.length;T++){const L=$n[T],G=sa[T];L.cd=Math.max(0,L.cd-d);const ne=()=>{for(let ie=0;ie<10;ie++){const Ee=-9.2+ft(-2.2,2.2),qe=-3+ft(-1.8,2.2);if(!Ge(Ee,qe)){L.tx=Ee,L.tz=qe;return}}L.tx=-7.8,L.tz=-2.2};if(L.task==="idle"&&(L.wait-=d,L.wait<=0&&L.cd<=0)){let ie=!1;for(let Ee=0;Ee<dt.length;Ee++)if(dt[Ee].state==="ready"&&!vc("harvest",Ee,T)){L.task="harvest",L.target=Ee,ie=!0;break}if(!ie){for(let Ee=0;Ee<Ni.length;Ee++)if(!vc("egg",Ee,T)){L.task="egg",L.target=Ee,ie=!0;break}}if(!ie)for(let Ee=0;Ee<bn.length;Ee++){const qe=bn[Ee];if(qe.kind!=="chicken"&&!qe.baby&&qe.timer<=0&&!vc("animal",Ee,T)){L.task="animal",L.target=Ee,ie=!0;break}}if(!ie&&(xn>0||h))for(let Ee=0;Ee<dt.length;Ee++){const qe=dt[Ee];if(qe.state==="growing"&&!qe.watered&&!vc("water",Ee,T)){L.task="water",L.target=Ee,ie=!0;break}}ie||(ne(),L.wait=ft(1.2,2.4),L.cd=.6)}let te=L.tx,ye=L.tz,Le=.35,ke=!1,Ve=!1;const Ie=pi.find(ie=>ie.built&&ie.id!==0&&L.x>=ie.x1+.2&&L.x<=ie.x2-.2&&L.z>=ie.z1+.2&&L.z<=ie.z2-.2);if(Ie){let ie=L.task==="idle";if(!ie){if(L.task==="harvest"||L.task==="water"){const Ee=dt[L.target];Ee&&(ie=!(Ee.x>=Ie.x1&&Ee.x<=Ie.x2&&Ee.z>=Ie.z1&&Ee.z<=Ie.z2))}else if(L.task==="animal"){const Ee=bn[L.target];Ee&&(ie=Ee.penId!==Ie.id)}else if(L.task==="egg"){const Ee=Ni[L.target];Ee&&(ie=!(Ee.x>=Ie.x1&&Ee.x<=Ie.x2&&Ee.z>=Ie.z1&&Ee.z<=Ie.z2))}}if(ie){const Ee=Ie.gateX,qe=Ie.z2+.9,Ye=Ie.z2-.8,ot=Math.hypot(L.x-Ee,L.z-Ye)<1;te=Ee,ye=ot?qe:Ye,Le=.35,Ve=!0}}if(!Ve){if(L.task==="harvest"||L.task==="water"){const ie=dt[L.target];!ie||L.task==="harvest"&&ie.state!=="ready"||L.task==="water"&&!(ie.state==="growing"&&!ie.watered)?(L.task="idle",L.wait=.2):(te=ie.x,ye=ie.z+.55,Le=.55,ke=Math.hypot(L.x-te,L.z-ye)<Le)}else if(L.task==="animal"){const ie=bn[L.target];if(!ie||ie.kind==="chicken"||ie.baby||ie.timer>0)L.task="idle",L.wait=.2;else{const Ee=Li(ie.penId),qe=ie.x,Ye=ie.z+(ie.kind==="cow"?.9:.7);if(L.x>=Ee.x1+.2&&L.x<=Ee.x2-.2&&L.z>=Ee.z1+.2&&L.z<=Ee.z2-.2)te=qe,ye=Ye,Le=.85,ke=Math.hypot(L.x-qe,L.z-Ye)<.95;else{const mt=Ee.gateX,nt=Ee.z2+.8,qt=Ee.z2-.9,Mn=Math.hypot(L.x-mt,L.z-nt)<1;te=mt,ye=Mn?qt:nt,Le=.35,ke=!1}}}else if(L.task==="egg"){const ie=Ni[L.target];if(!ie)L.task="idle",L.wait=.2;else{const Ee=pi.find(qe=>ie.x>=qe.x1&&ie.x<=qe.x2&&ie.z>=qe.z1&&ie.z<=qe.z2)??null;if(Ee)if(L.x>=Ee.x1+.2&&L.x<=Ee.x2-.2&&L.z>=Ee.z1+.2&&L.z<=Ee.z2-.2)te=ie.x,ye=ie.z,Le=.6,ke=Math.hypot(L.x-ie.x,L.z-ie.z)<.7;else{const Ye=Ee.gateX,ot=Ee.z2+.8,mt=Ee.z2-.9,nt=Math.hypot(L.x-Ye,L.z-ot)<1;te=Ye,ye=nt?mt:ot,Le=.35,ke=!1}else te=ie.x,ye=ie.z,Le=.6,ke=Math.hypot(L.x-te,L.z-ye)<Le}}}if(ke){if(L.move=ms(L.move,0,10,d),L.workT+=d,L.workT>.45){if(L.task==="harvest"){const ie=dt[L.target];ie&&ie.state==="ready"&&(Zh(ie),Jt(new O(ie.x,1.8,ie.z),"?","#fff2b8",16,.9))}else if(L.task==="water"){const ie=dt[L.target];ie&&ie.state==="growing"&&!ie.watered&&nd(ie)&&Jt(new O(ie.x,1.8,ie.z),"??","#cfefff",16,.9)}else if(L.task==="animal"){const ie=bn[L.target];ie&&ie.kind!=="chicken"&&ie.timer<=0&&(Qh(ie),Jt(new O(ie.x,2.2,ie.z),"?","#fff2b8",16,.9))}else if(L.task==="egg"){const ie=Ni[L.target];if(ie){Mi(6),Zn.animalGoods++,Jt(new O(ie.x,.95,ie.z),"+6 ??","#ffd84a",18),Dn(new O(ie.x,.35,ie.z),[16767050,16774872,16769902],7,2.2),Rt.egg(),ie.group.removeFromParent();const Ee=L.target;Ni.splice(Ee,1);for(const qe of $n)qe.task==="egg"&&(qe.target===Ee?(qe.task="idle",qe.target=-1):qe.target>Ee&&qe.target--)}}L.task="idle",L.target=-1,L.workT=0,L.wait=ft(.4,1),L.cd=.4}}else{L.workT=0;const ie=te-L.x,Ee=ye-L.z,qe=Math.hypot(ie,Ee);if(qe>Le){const ot=L.x,mt=L.z,nt=Math.min(qe-Le*.5,2.4*d),qt=L.x+ie/qe*nt,Mn=L.z+Ee/qe*nt;let Lt=!1,kn=!1;if(Ge(qt,L.z)||(L.x=qt,Lt=!0),Ge(L.x,Mn)||(L.z=Mn,kn=!0),!Lt&&!kn){const We=-Ee/qe*nt,wt=ie/qe*nt,Bt=Math.random()<.5?1:-1;Ge(L.x+We*Bt,L.z+wt*Bt)?Ge(L.x-We*Bt,L.z-wt*Bt)?(L.task="idle",L.target=-1,L.wait=.8,L.cd=1,ne()):(L.x-=We*Bt,L.z-=wt*Bt,Lt=!0):(L.x+=We*Bt,L.z+=wt*Bt,Lt=!0)}const F=Math.hypot(L.x-ot,L.z-mt);L.move=ms(L.move,F>5e-4?1:0,10,d),L.phase+=F*3.4,F>1e-4&&(L.yaw=_o(L.yaw,Math.atan2(L.x-ot,L.z-mt),1-Math.exp(-10*d)))}else L.move=ms(L.move,0,10,d),L.task==="idle"&&(L.wait-=d*.5)}if(G){G.group.visible=!ze,G.group.position.set(L.x,0,L.z),G.group.rotation.y=L.yaw;const ie=Math.sin(L.phase)*.6*L.move;G.legs[0].rotation.x=ie,G.legs[1].rotation.x=-ie,G.arms[0].rotation.x=-ie*.8,G.arms[1].rotation.x=ie*.8,G.head.rotation.y=Math.sin(Xt*.9+T)*.15*(1-L.move),G.group.position.y=Math.abs(Math.sin(L.phase))*.04*L.move}}};function Bm(d){const T=Qt(d,0,.05);!ia&&r.has("KeyP")&&Yh(!Ls),r.has("KeyT")&&jh(),r.has("KeyM")&&$h();const L=Ls||ia,G=L?0:T*Ta[Xr];Xt+=G,f+=G*1.5,Math.floor(f)!==Gh&&(Gh=Math.floor(f),qh());const ne=.5-.5*Math.cos(f%1440/1440*Zi),te=ze;ce.intensity=te?.25:(1.55+.95*ne)*(1-.38*_i),ve.intensity=te?1.15:(.85+.45*ne)*(1-.22*_i),Fe.intensity=te?.15:(.25+.25*ne)*(1-.2*_i);const ye=Qt(1-ne*1.15,0,.55);te?(s.background=new xt(15984328),s.fog=null,ve.color.setHSL(.1,.25,.95),ve.groundColor.setHSL(.08,.2,.45)):(s.fog instanceof xr||(s.fog=new xr(14676991,28,78)),s.fog.color.setHSL(.58,.35,Qt(.9-ye*.55-_i*.12,.18,.92)),s.fog.near=26-_i*6,s.fog.far=78-_i*18,s.background=V,ve.color.setHSL(.58,.25,Qt(.92-ye*.45,.25,.95)),ve.groundColor.setHSL(.28,.28,Qt(.45-ye*.2,.12,.5))),Ke.opacity=te?0:1-_i*.35,Ke.transparent=!0,Ke.emissiveIntensity=.15+ne*.25,Ke.color.setHSL(0,0,Qt(1-ye*.35,.55,1)),Wr.visible=!te&&_i>.01;const Le=.1;ra-=G;const ke=10;if($r=$r-G,$r<=0&&($r=ke,!h&&Math.random()<Le*(ke/60))){h=!0,fc=ft(120,600),ra=fc;for(const Ye of dt)Ye.state==="growing"&&!Ye.watered&&(Ye.watered=!0,Ye.waterDrop.visible=!0);Ot("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos y el barril se llena",2.6)}if(h&&ra<=0&&(h=!1,Ot("🌤️ Vuelve a salir el sol",1.8)),_i=ms(_i,h?1:0,2.2,T),Wr.visible=!ze&&_i>.01,zt.intensity=ze?1.4:0,_i>.01&&G>0){const Ye=15*G;for(let ot=0;ot<Ol;ot++){let mt=ls[ot*6+1]-Ye;mt<0&&(mt+=zh),ls[ot*6+1]=mt,ls[ot*6+4]=mt-.45}Bl.needsUpdate=!0}Wr.visible&&(Bh.opacity=.46*_i),h&&(xn=Qt(xn+G*.8,0,Kn));const Ve=Qt(xn/Kn,0,1);bh.scale.set(1,.2+Ve*.9,1),bh.position.y=.18+Ve*.58,Mh.scale.y=Math.max(.05,Ve*1),Mh.position.y=.22+Ve*.66/2,_m(T,ne),qr-=T,qr<=0&&(xc(),qr=20);const Ie=zm();sd=Ie.w,rd=Ie.h,oe.textContent=`💧 Agua: ${Math.floor(xn)}/${Kn}`,oe.style.display=ze?"none":"block";const ie=e.aspect||1,Ee=ze?45:40;if(e.fov!==Ee&&(e.fov=Ee,e.near=.1,e.far=ze?40:160,e.updateProjectionMatrix()),ze){const mt=Math.cos(Te.pitch);e.position.set(Te.x,1.62,Te.z),e.lookAt(Te.x+Math.sin(Te.yaw)*mt*2.2,1.62+Math.sin(Te.pitch)*2.2,Te.z+Math.cos(Te.yaw)*mt*2.2)}else{const Ye=Qt(13.6/(Math.tan(ti.degToRad(Ee/2))*ie),22,40),ot=ti.degToRad(50);ds.x=ms(ds.x,Te.x,4.5,T),ds.z=ms(ds.z,Te.z,4.5,T);const mt=ds.x,nt=ds.z;e.position.set(mt,.6+Math.sin(ot)*Ye,nt+Math.cos(ot)*Ye),e.lookAt(mt,.6,nt)}e.updateMatrixWorld();const qe=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:-1;if(qe>=0)if(!ze&&hs&&hs.kind==="buy"&&hs.penId!=null&&qe<=3){const ot=["chicken","sheep","cow","pig"][qe];Jh(ot,hs.penId)}else if(!ze&&hs&&hs.kind==="truck"){const Ye=["wheat","carrot","berry","pumpkin","melon"],ot=qe,mt=Ye[ot];mi[mt]>0?(mi[mt]--,Gt[mt]++,fa(),Pl(),Rt.plant(),Jt(new O(-11.2,1.2,3),`${gs[ot].icon} cargado`,"#ffe36e",16,.8)):(Rt.error(),Ot(`No tienes ${gs[ot].name.toLowerCase()} en la despensa`,1.2))}else qe!==Ps&&(Ps=qe,mc());if(L){Y.style.display="none",ca="";for(const Ye of dt)Ye.frame.visible=!1;hs=null}else{let Ye=0;if(ze){let F=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);let We=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(We+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(We-=1),Te.yaw+=F*G*2.6,We!==0){const wt=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*We,Bt=Te.x,zn=Te.z,Yi=Te.x+Math.sin(Te.yaw)*wt*G;Ge(Yi,Te.z)||(Te.x=Yi);const Ns=Te.z+Math.cos(Te.yaw)*wt*G;Ge(Te.x,Ns)||(Te.z=Ns),Ye=Math.hypot(Te.x-Bt,Te.z-zn)}}else{let F=0,We=0;(i.has("KeyW")||i.has("ArrowUp"))&&(We-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(We+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);const wt=Math.hypot(F,We);if(wt>0){F/=wt,We/=wt;const Bt=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,zn=Te.x,Yi=Te.z,Ns=Te.x+F*Bt*G;Ge(Ns,Te.z)||(Te.x=Ns);const gi=Te.z+We*Bt*G;Ge(Te.x,gi)||(Te.z=gi),Ye=Math.hypot(Te.x-zn,Te.z-Yi),Te.yaw=_o(Te.yaw,Math.atan2(F,We),1-Math.exp(-14*G))}}Te.phase+=Ye*3.2,Te.move=ms(Te.move,Ye>1e-4?1:0,12,G),Te.act=Math.max(0,Te.act-G*3.2),Cs.position.set(Te.x,0,Te.z),Cs.rotation.y=Te.yaw,Cs.visible=!ze;const ot=Math.sin(Te.phase)*.7*Te.move;if(ac[0].rotation.x=ot,ac[1].rotation.x=-ot,na[0].rotation.x=-ot*.85,na[1].rotation.x=ot*.85,na[0].rotation.z=.14+Math.sin(Xt*1.8)*.025,na[1].rotation.z=-.14-Math.sin(Xt*1.8)*.025,as.position.y=Math.abs(Math.sin(Te.phase))*.055*Te.move+Math.sin(Xt*2)*.006,as.rotation.x=Te.move*.06,cs.rotation.y=Math.sin(Xt*.8)*.08*(1-Te.move),Js){const F=Te.move;if(zl){const We=zl,wt=Math.sin(Te.phase),Bt=Te.act>0?Math.sin(Qt(1-Te.act,0,1)*Math.PI):0;We.hips.position.y=-.44+Math.abs(wt)*.045*F+Math.sin(Xt*2.2)*.006,We.hips.rotation.x=F*.08+Bt*.2,We.hips.rotation.z=wt*.04*F,We.legL.rotation.x=wt*.72*F,We.legR.rotation.x=-wt*.72*F,We.armL.rotation.x=-wt*.62*F+Math.sin(Xt*1.7)*.05*(1-F)-Bt*1.5,We.armR.rotation.x=wt*.62*F-Math.sin(Xt*1.7)*.05*(1-F)-Bt*1.5,We.armL.rotation.z=-1.2-Bt*.25,We.armR.rotation.z=1.2+Bt*.25,We.head.rotation.x=-.03*F+Math.sin(Xt*1.3)*.03*(1-F)+Bt*.22,We.head.rotation.y=Math.sin(Xt*.8)*.12*(1-F),Js.position.y=0,Js.rotation.set(0,0,0)}else Js.position.y=Math.abs(Math.sin(Te.phase))*.07*F+Math.sin(Xt*2)*.008,Js.rotation.x=F*.1+Math.sin(Te.phase*2)*.025*F,Js.rotation.z=Math.sin(Te.phase)*.055*F,Js.rotation.y=Math.sin(Xt*.8)*.06*(1-F)}{const F=Te.x-Ct.x,We=Te.z-Ct.z,wt=Math.hypot(F,We);let Bt=0;if(wt>1.75){const gi=Math.min(6.4,2.5+(wt-1.75)*1.9),Us=Ct.x,er=Ct.z,yc=Ct.x+F/wt*gi*G;Ge(yc,Ct.z)||(Ct.x=yc);const _c=Ct.z+We/wt*gi*G;Ge(Ct.x,_c)||(Ct.z=_c),Bt=Math.hypot(Ct.x-Us,Ct.z-er),Ct.yaw=_o(Ct.yaw,Math.atan2(F,We),1-Math.exp(-10*G)),Ct.phase+=Bt*4.2}else wt>.5&&(Ct.yaw=_o(Ct.yaw,Math.atan2(F,We),1-Math.exp(-4*G)));if(wt>11&&!Ge(Te.x,Te.z)){const gi=Te.x-Math.sin(Te.yaw)*1.8,Us=Te.z-Math.cos(Te.yaw)*1.8;Ge(gi,Us)||(Ct.x=gi,Ct.z=Us)}const zn=Bt>5e-4||wt>1.75;Ct.happy>0&&(Ct.happy=Math.max(0,Ct.happy-G));const Yi=Ct.happy>0,Ns=Yi?Math.abs(Math.sin(Xt*9))*.22:0;qi.position.set(Ct.x,(zn?Math.abs(Math.sin(Ct.phase))*.07:0)+Ns,Ct.z),qi.rotation.y=Ct.yaw+(Yi?Math.sin(Xt*9)*.35:0),lc.rotation.y=Math.sin(Xt*(Yi?24:zn?16:7))*(Yi?.7:zn?.55:.35),Qs.rotation.x=zn?Math.sin(Ct.phase*2)*.08:-.08+Math.sin(Xt*2)*.03,uc&&(uc.rotation.z=zn?Math.sin(Ct.phase)*.06:0,uc.rotation.x=zn?Math.abs(Math.sin(Ct.phase))*.06:Math.sin(Xt*1.6)*.015)}const mt=Math.hypot(Te.x+6.2,Te.z+3.1)<2.5;Gn.rotation.y=ms(Gn.rotation.y,mt?1.25:0,7,G),oa<1&&(oa=Math.min(1,oa+G*2.4),rn.scale.setScalar(.9+.1*Bp(oa)));for(const F of dt){if(F.state==="growing"){F.t+=G;const We=F.watered,wt=1+(ne-.5)*1,Bt=We?F.crop.grow*.5*wt:F.crop.grow*wt,zn=F.t>=Bt?2:F.t>=Bt*.45?1:0;zn!==F.stage&&(F.stage=zn,As(F,zn)),F.t>=Bt&&(F.state="ready",F.glow.visible=!0,Jt(new O(F.x,1.05,F.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Te.x-F.x,Te.z-F.z)<9&&Rt.ready())}F.cropGroup&&(F.pop<1&&(F.pop=Math.min(1,F.pop+G*4.6)),F.cropGroup.rotation.z=Math.sin(Xt*1.7+F.col*1.3+F.row*.8)*(F.state==="ready"?.04:.022),F.cropGroup.position.y=.16+(F.state==="ready"?Math.sin(Xt*2.6+F.col+F.row)*.02:0),F.cropGroup.scale.setScalar(Math.max(.01,Bp(F.pop)))),F.state==="ready"&&(F.glowMat.opacity=.5+.3*Math.sin(Xt*4+F.col+F.row),F.sparkleT-=G,F.sparkleT<=0&&(F.sparkleT=ft(1.2,2.4),Math.abs(F.x-Te.x)+Math.abs(F.z-Te.z)<11&&Jt(new O(F.x+ft(-.3,.3),1.15,F.z+ft(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const F of bn){F.baby&&(F.grow=Math.min(1,F.grow+G/120),F.grow>=1&&(F.baby=!1,Jt(new O(F.x,1.2,F.z),"🐣 ¡Creció!","#ffe36e",18))),F.breedCd=Math.max(0,F.breedCd-G),F.kind==="chicken"?F.baby||(F.timer<=0?Ni.length<8?(Rm(F),F.timer=ft(11,16)):F.timer=.6:F.timer-=G):F.eat<=0&&!F.baby&&(F.timer=Math.max(0,F.timer-G));let We=!1;const wt=F.slot%5,Bt=7.02+wt*.29,zn=1.92+wt%2*.12;if(F.eat>0)F.eat-=G,We=Lh(F,Bt,zn,F.kind==="chicken"?2.7:F.kind==="sheep"?2:F.kind==="pig"?1.25:1.5,G),We||(F.yaw=_o(F.yaw,0,1-Math.exp(-8*G)),F.head.rotation.x=.5+Math.sin(Xt*7+F.slot)*.1);else if(F.wait>0)F.wait-=G;else if(F.hasTarget)We=Lh(F,F.tx,F.tz,F.speed,G),We||(F.hasTarget=!1,F.wait=ft(1.1,3.2));else{const gi=Li(F.penId),Us=F.kind==="cow",er=gi.x1+(Us?1.2:.8),yc=gi.x2-(Us?1.2:.8),_c=gi.z1+.8,Hm=gi.z2-.8;for(let od=0;od<14&&!F.hasTarget;od++){const $l=ft(er,yc),Kl=ft(_c,Hm);pm(F.penId,$l,Kl)&&Math.hypot($l-F.x,Kl-F.z)>.7&&(F.tx=$l,F.tz=Kl,F.hasTarget=!0)}F.hasTarget||(F.wait=.4)}const Yi=We?Math.abs(Math.sin(F.phase))*(F.kind==="chicken"?.045:F.kind==="cow"?.05:.02):0,Ns=F.baby?.55+.45*F.grow:1;if(F.group.scale.setScalar(Ns),F.group.position.set(F.x,Yi,F.z),F.group.rotation.y=F.yaw,F.kind==="chicken"?(F.group.rotation.z=We?Math.sin(F.phase)*.1:0,F.eat<=0&&(F.head.rotation.x=We?Math.sin(F.phase*2)*.12:Math.max(0,Math.sin(Xt*2.6+F.slot*1.9))**3*.85)):F.kind==="sheep"&&F.fluff?(F.fluff.scale.setScalar(.42+.58*Qt(1-F.timer/Hl,0,1)),F.head.rotation.x=We?Math.sin(F.phase*2)*.08:.06*Math.sin(Xt*1.4+F.slot)):(F.tail&&(F.tail.rotation.z=Math.sin(Xt*4.5+F.slot)*.35),F.eat<=0&&(F.head.rotation.x=We?Math.sin(F.phase*2)*.05:0)),F.glb){const Us=F.eat>0&&Math.hypot(F.x-Bt,F.z-zn)<.4?.23+Math.sin(Xt*7+F.slot)*.05:We?Math.sin(F.phase*2)*.045:Math.sin(Xt*1.3+F.slot)*.015;if(F.glb.rotation.x=ms(F.glb.rotation.x,Us,10,G),F.kind==="sheep"&&F.glb.scale.setScalar(.84+.16*Qt(1-F.timer/Hl,0,1)),(F.kind==="cow"||F.kind==="pig")&&(F.glb.rotation.y=Math.sin(Xt*1.1+F.slot)*.04),F.legs){F.gait=ms(F.gait,We?1:0,9,G);const er=Math.sin(F.phase*2)*.58*F.gait;F.legs[0].rotation.x=er,F.legs[1].rotation.x=-er,F.legs[2].rotation.x=-er,F.legs[3].rotation.x=er,F.glb.rotation.z=Math.sin(F.phase)*.035*F.gait}}}for(let F=Ni.length-1;F>=0;F--){const We=Ni[F];if(We.age+=G,We.group.scale.setScalar(Math.min(1,.15+We.age*3.2)*(1+Math.sin(We.age*5)*.035)),We.group.position.y=.1+Math.sin(We.age*3+We.x)*.015,Math.hypot(Te.x-We.x,Te.z-We.z)<.74){Mi(6),Zn.animalGoods++,Jt(new O(We.x,.95,We.z),"+6 🥚","#ffd84a",18),Dn(new O(We.x,.35,We.z),[16767050,16774872,16769902],7,2.2),Rt.egg(),We.group.removeFromParent(),Ni.splice(F,1);for(const wt of $n)wt.task==="egg"&&(wt.target===F?(wt.task="idle",wt.target=-1):wt.target>F&&wt.target--)}}if(Di>0&&(Di-=G,Di<=0&&(Di=0,yr.visible=!0,si())),ze||Om(G),Wt.state!=="idle"&&(Math.hypot(Te.x-10.2,Te.z-6.6)>3.7?(Wt.state="idle",Wt.t=0,De.visible=!1,fe.visible=!1):Wt.state==="cast"?(Wt.t-=G,Wt.t<=0&&(Wt.state="bite",Wt.t=.95,Rt.bite(),Jt(new O(Wt.x,.7,Wt.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Wt.t-=G,Wt.t<=0&&(Wt.state="idle",De.visible=!1,fe.visible=!1,Ot("Se escapó el pez… 🐟",1.6)))),De.visible){De.position.y=.06+Math.sin(Xt*5.5)*.018+(Wt.state==="bite"?Math.abs(Math.sin(Xt*22))*.07:0);const F=1.5+Math.sin(Xt*(Wt.state==="bite"?12:4.2))*.25;fe.scale.set(F,F,1),fe.position.set(Wt.x,.045,Wt.z)}hs=Dm(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&km(),r.has("KeyF")&&ed();let nt="",qt=!1,Mn=!1;for(const F of dt)F.frame.visible=!1;const Lt=hs;if(Lt){if(Lt.kind==="plot"&&Lt.plot){const F=Lt.plot;if(F.frame.visible=!0,Yn.set(F.x,1.15,F.z),F.state==="empty"){const We=gs[Ps];cn>=We.cost?nt=`<kbd>E</kbd>Plantar ${We.icon} ${We.name}<span class="cost">${We.cost} 🪙</span>`:(qt=!0,nt=`Sin monedas para ${We.icon} ${We.name} (${We.cost} 🪙)`)}else if(F.state==="growing"){const We=Math.max(0,F.crop.grow-F.t),wt=Math.round(Qt(F.t/F.crop.grow,0,1)*100);F.watered?(qt=!0,nt=`💧 ${F.crop.icon} ${F.crop.name} · ${Math.ceil(We)} s<span class="bar"><i style="width:${wt}%"></i></span>`):nt=`<kbd>E</kbd>Regar ${F.crop.icon} ${F.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${wt}%"></i></span>`}else nt=`<kbd>E</kbd>Cosechar ${F.crop.icon} ${F.crop.name}<span class="gain">+1 a despensa</span>`}else if(Lt.kind==="door")Yn.set(-6.2,2.8,-2.95),nt="<kbd>E</kbd>Entrar en la casa 🛖";else if(Lt.kind==="exit")Yn.set(60,1.1,62.15),nt="<kbd>E</kbd>Salir a la granja 🌿";else if(Lt.kind==="workbench"){Yn.set(62.1,1.3,58.2);const F=Gl();hn>=3?(qt=!0,nt="🏡 ¡Casa al máximo nivel!"):cn>=F?nt=`<kbd>E</kbd>Mejorar casa · nivel ${hn+1}<span class="cost">${F} 🪙</span>`:(qt=!0,nt=`🛠️ Mejorar a nivel ${hn+1} · faltan ${F-cn} 🪙`)}else if(Lt.kind==="homeitem"&&Lt.item){const F=Wl.find(We=>We.key===Lt.item);F&&(Yn.set(60+F.x,1.2,60+F.z),hn<F.level?(qt=!0,nt=`${F.icon} ${F.label} · requiere nivel ${F.level}`):cn>=F.cost?nt=`<kbd>E</kbd>Construir ${F.icon} ${F.label}<span class="cost">${F.cost} 🪙</span>`:(qt=!0,nt=`${F.icon} ${F.label} · faltan ${F.cost-cn} 🪙`))}else if(Lt.kind==="trough")Yn.set(7.75,1.3,2.65),Di<=0?nt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(qt=!0,nt=`🌾 Comedero listo en ${Math.ceil(Di)} s`);else if(Lt.kind==="barrel")Yn.set(-2.6,1.5,-5.5),xn>=Kn?(qt=!0,nt=`💧 Barril lleno (${xn}/${Kn})`):nt=`<kbd>E</kbd>Recoger agua del barril<span class="gain">+8 💧</span><span class="cost">${xn}/${Kn}</span>`;else if(Lt.animal){const F=Lt.animal;Yn.set(F.x,F.kind==="cow"?2.25:F.kind==="pig"?1.3:1.5,F.z),F.kind==="chicken"?nt='<kbd>E</kbd>Mover gallina a otro corral<span class="cost">📦</span>':F.baby?nt=`<kbd>E</kbd>Mover bebé ${F.kind==="cow"?"ternero":F.kind==="sheep"?"cordero":"lechón"}<span class="cost">${Math.round(F.grow*100)}%</span>`:F.kind==="cow"?F.timer<=0?nt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':nt=`<kbd>E</kbd>Mover vaca · leche en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.kind==="pig"?F.timer<=0?nt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':nt=`<kbd>E</kbd>Mover cerdo · trufa en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.timer<=0?nt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':nt=`<kbd>E</kbd>Mover oveja · lana en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`}else if(Lt.kind==="pond")Yn.set(Wt.x,.5,Wt.z),Wt.state==="bite"?(Mn=!0,nt="<kbd>E</kbd>¡Tira del anzuelo ahora!"):Wt.state==="cast"?(qt=!0,nt="🎣 Esperando que pique…"):xn<Kn?nt=`<kbd>E</kbd>Recoger agua del estanque<span class="gain">llenar 💧</span><span class="cost">${xn}/${Kn}</span>`:nt="<kbd>E</kbd>Pescar en el estanque 🎣";else if(Lt.kind==="dog")Yn.set(Ct.x,1.2,Ct.z),nt="<kbd>E</kbd>Acariciar a Toby 🐶";else if(Lt.kind==="truck"){Yn.set(-10.4,1.8,3);const F=Gt.wheat+Gt.carrot+Gt.berry+Gt.pumpkin+Gt.melon,We=Gt.wheat*fs.wheat+Gt.carrot*fs.carrot+Gt.berry*fs.berry+Gt.pumpkin*fs.pumpkin+Gt.melon*fs.melon;F>0?nt=`<kbd>1</kbd>-<kbd>5</kbd> cargar · <kbd>E</kbd> vender carga<span class="gain">+${We} 🪙</span>`:nt='<kbd>1</kbd>🌾6 <kbd>2</kbd>🥕14 <kbd>3</kbd>🍓24 <kbd>4</kbd>🎃30 <kbd>5</kbd>🍈35 <span class="cost">cargar</span>'}else if(Lt.kind==="hire")Yn.set(-9.4,1.9,-3.8),$n.length>=Yr?(qt=!0,nt=`👷 Empleados: ${$n.length}/${Yr} (completo)`):cn>=jr?nt=`<kbd>E</kbd>Contratar empleado ${$n.length}/${Yr}<span class="cost">${jr} 🪙</span>`:(qt=!0,nt=`👷 Contratar empleado · faltan ${jr-cn} 🪙`);else if(Lt.kind==="pen"&&Lt.penId!=null){const F=Li(Lt.penId);Yn.set(F.gateX,1.8,F.z2+.4),cn>=F.cost?nt=`<kbd>E</kbd>Construir ${F.name}<span class="cost">${F.cost} 🪙</span>`:(qt=!0,nt=`🪵 ${F.name} · faltan ${F.cost-cn} 🪙`)}else if(Lt.kind==="buy"&&Lt.penId!=null){const F=Li(Lt.penId);Yn.set(F.gateX,1.8,F.z2+.4),nt=`<kbd>1</kbd>🐔25 <kbd>2</kbd>🐑45 <kbd>3</kbd>🐄90 <kbd>4</kbd>🐷60 <span class="cost">${Hr(F.id).length}/${Ks(F.id)}</span>`}}if(nt){const F=nt+(qt?"|s":Mn?"|a":"|n");F!==ca&&(ca=F,Y.innerHTML=nt.replace(/🪙/g,l),Y.classList.toggle("soft",qt),Y.classList.toggle("alert",Mn),Y.style.display="flex");const We=jl(Yn.x,Yn.y,Yn.z);Y.style.transform=`translate(-50%,-100%) translate(${We.x.toFixed(1)}px,${(We.y-12).toFixed(1)}px)`}else ca!==""&&(ca="",Y.style.display="none");for(const F of bn)F.bubble&&ha(F.bubble,F.x,F.kind==="cow"?2.85:F.kind==="pig"?1.45:2,F.z,!ze&&F.timer<=0&&F.eat<=0);ha(Ue,-6.2,hn===1?4.8:6.6,-5.9,!ze&&hn<3&&cn>=Gl()),ha(bt,-9.4,3.8,-3.8,!ze&&$n.length<Yr),wh.textContent=`💧 ${Math.floor(xn)}/${Kn}`,ha(wh,-2.6,2.2,-5.5,!ze);const kn=Gt.wheat+Gt.carrot+Gt.berry+Gt.pumpkin+Gt.melon;Th.textContent=kn>0?`🚚 ${kn}`:"🚚",ha(Th,-10.4,2.8,3,!ze);for(const F of ae)F.g.position.x=F.baseX+Math.sin(Xt*F.sp+F.phase)*1.6;for(const F of Fh){const We=Xt*F.sp+F.ph;F.g.position.set(F.cx+Math.cos(We)*F.r+Math.sin(We*2.3)*.4,.9+Math.sin(We*3)*.25,F.cz+Math.sin(We*1.4)*F.r*.7),F.g.rotation.y=Math.sin(We)*.6;const wt=Math.sin(Xt*22+F.ph)*.85;F.w1.rotation.z=wt,F.w2.rotation.z=-wt}if(ql-=G,ql<=0){ql=.5;const F=Xl.find(We=>We.life<=0);if(F){const We=-6.2+(hn===1?1.7:1.45),wt=hn===1?4.52:6.16;F.m.position.set(We+ft(-.08,.08),wt,-6-.85),F.v.set(ft(-.18,.26),ft(.75,1.05),ft(-.06,.1)),F.max=F.life=ft(2,2.8),F.m.visible=!0}}for(const F of Xl){if(F.life<=0){F.m.visible&&(F.m.visible=!1);continue}F.life-=G;const We=Qt(1-F.life/F.max,0,1);F.m.position.addScaledVector(F.v,G),F.m.scale.setScalar(.2+We*.85),F.mt.opacity=(1-We)*.62,F.life<=0&&(F.m.visible=!1)}for(const F of pc){if(F.life<=0)continue;if(F.life-=G,F.life<=0){F.mesh.visible=!1;continue}F.v.y-=9.5*G,F.mesh.position.addScaledVector(F.v,G);const We=.06;F.mesh.position.y<We&&(F.mesh.position.y=We,F.v.y*=-.35,F.v.x*=.6,F.v.z*=.6),F.mesh.rotation.x+=F.spin.x*G,F.mesh.rotation.y+=F.spin.y*G,F.mesh.rotation.z+=F.spin.z*G,F.mesh.scale.setScalar(Math.max(.005,F.mesh.scale.x*(1-G*.9)))}for(let F=Kr.length-1;F>=0;F--){const We=Kr[F];if(We.life-=G,We.life<=0){We.el.remove(),Kr.splice(F,1);continue}We.pos.y+=We.vel*G,We.vel=Math.max(.25,We.vel-G*.9);const wt=jl(We.pos.x,We.pos.y,We.pos.z),Bt=1-We.life/We.max,zn=Bt<.16?.55+Bt/.16*.6:1.15-Math.min(.15,(Bt-.16)*.45);We.el.style.transform=`translate(-50%,-50%) translate(${wt.x.toFixed(1)}px,${wt.y.toFixed(1)}px) scale(${zn.toFixed(3)})`,We.el.style.opacity=(Bt>.7?Qt((1-Bt)/.3,0,1):1).toFixed(2)}if(Ds<Jr.length&&Jr[Ds].done()){const F=Ds===Jr.length-1;Ds++,Xh(),Ot(F?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),Rt.goal()}}hc=Math.max(0,hc-T*3.6),Is=Math.max(0,Is-T*2.2),x.style.transform=`scale(${(1+hc*.16).toFixed(3)}) rotate(${(Math.sin(Xt*55)*Is*7).toFixed(2)}deg)`,aa=Math.max(0,aa-T*2.5),z.style.transform=`translateX(-50%) scale(${(1+aa*.07).toFixed(3)})`,dc>0&&(dc-=T,N.style.opacity=Qt(dc/.35,0,1).toFixed(2))}return{update:Bm,state:()=>({coins:cn,seed:gs[Ps].id,houseLevel:hn,feedReady:Di<=0,plots:dt.map(d=>d.state==="empty"?"empty":`${d.crop.id}:${d.state}:${Math.round(Qt(d.state==="growing"?d.t/d.crop.grow:1,0,1)*100)}%`),animals:bn.map(d=>`${d.kind}:${d.timer<=0?"ready":Math.ceil(d.timer)}`),eggs:Ni.length,player:[Number(Te.x.toFixed(2)),Number(Te.z.toFixed(2))],stats:Zn,goal:Ds,day:Math.floor(f/1440)+1,clock:`${String(Math.floor(f%1440/60)).padStart(2,"0")}:${String(Math.floor(f%60)).padStart(2,"0")}`,fishing:Wt.state,pantry:{...mi}})}};function uM(s){const e=new Set;s.background instanceof Sn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof Wi&&e.add(t),t instanceof Za&&t.skeleton&&e.add(t.skeleton),t instanceof nc&&e.add(t),"geometry"in t&&t.geometry instanceof sn&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Vi){e.add(n);for(const i of Object.values(n))i instanceof Sn&&e.add(i);if(n instanceof Fn)for(const{value:i}of Object.values(n.uniforms))i instanceof Sn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function fM(s,e,t){const n=new T0;n.background=new xt(11458026);const i=new Xn(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function u(m,x){window.addEventListener(m,_=>{l.isConnected&&!l.hidden&&x(_)},{signal:r.signal})}let f;function h(){r.abort(),l.remove(),n.removeFromParent();try{f?.dispose?.()}catch(m){console.warn(m)}uM(n)}try{if(f=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:u,signal:r.signal}),typeof f?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const m=new zr(16770493,2.3);m.position.set(4,8,3),n.add(new $a(15004927,11575703,1.8),m)}return f.update(0),{api:f,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:h,failed:!1}}catch(m){throw h(),m}}function hM(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>fM(s,i,n.aspect);let a=o(),c=a;const l=new tt;l.name="Game",t.add(l);const u=new AbortController,{signal:f}=u;function h(){const w=!r();c.hud.hidden!==w&&(c.hud.hidden=w,w&&x());const E=c.scene,P=c.camera;t.background=E.background,t.environment=E.environment,t.fog=E.fog,P.getWorldPosition(n.position),P.getWorldQuaternion(n.quaternion),n.up.copy(P.up),(n.fov!==P.fov||n.zoom!==P.zoom||n.near!==P.near||n.far!==P.far)&&(n.fov=P.fov,n.zoom=P.zoom,n.near=P.near,n.far=P.far,n.updateProjectionMatrix())}function m(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function x(){c.keys.clear(),m()}function _(w){x(),c.scene.removeFromParent(),c.hud.remove(),c=w,l.add(c.scene),i.parentElement.append(c.hud),h()}try{_(a)}catch(w){throw a.dispose(),l.removeFromParent(),w}function g(w){if(w===(c!==a))return;const E=c;_(w?o():a),w||E.dispose(),e.parts.get("game")?.value===C&&e.bridge?.refreshSceneTree()}function p(){const w=c;_(o()),w===a&&(a=c),w.dispose(),e.parts.get("game")?.value===C&&e.bridge?.refreshSceneTree()}function S(w,E){if(!E)return c.keys.delete(w);c.keys.has(w)||(c.keys.add(w),c.pressed.add(w))}function y(w,E){const P=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=w*P,c.pointer.dy+=E*P}function v(w){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const E=i.getBoundingClientRect();!E.width||!E.height||(c.pointer.x=(w.clientX-E.left)*2/E.width-1,c.pointer.y=1-(w.clientY-E.top)*2/E.height)}window.addEventListener("summer:walk",w=>{const E=w.detail;if(!E||E.captured===!1)return x();E.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(E.dx)&&Number.isFinite(E.dy)&&y(E.dx,E.dy),!(typeof E.code!="string"||typeof E.down!="boolean")&&E.code!=="KeyN"&&(E.code==="MouseLeft"&&E.down?c.pressed.add("MouseLeft"):S(E.code,E.down))},{signal:f}),window.addEventListener("keydown",w=>{if(!r()||w.defaultPrevented||w.isComposing||w.metaKey||w.ctrlKey||w.altKey)return;const E=w.target===window?document.activeElement:w.target;if(!(E!==i&&E!==document.body&&E!==document.documentElement)){if(w.code==="Tab"||w.code==="Escape")return x();w.repeat||w.code==="KeyN"||(S(w.code,!0),(w.code==="Space"||w.code.startsWith("Arrow"))&&w.preventDefault())}},{signal:f}),window.addEventListener("keyup",w=>S(w.code,!1),{signal:f}),window.addEventListener("pointerdown",w=>{w.target!==i||w.button!==0||!r()||(v(w),S("MouseLeft",!0))},{signal:f,capture:!0}),window.addEventListener("pointermove",w=>{w.target!==i||!r()||(v(w),y(w.movementX,w.movementY))},{signal:f,capture:!0}),window.addEventListener("pointerup",w=>{w.button===0&&S("MouseLeft",!1)},{signal:f,capture:!0}),window.addEventListener("pointercancel",x,{signal:f,capture:!0}),window.addEventListener("blur",x,{signal:f}),window.addEventListener("focusin",w=>{w.target!==i&&x()},{signal:f}),window.addEventListener("summer:restart",p,{signal:f}),window.addEventListener("summer:settings",w=>{w.detail?.typing&&x()},{signal:f}),window.addEventListener("summer:scene",w=>{w.detail||x()},{signal:f}),document.addEventListener("visibilitychange",x,{signal:f});const C={collision:!1,testing:()=>c!==a,setMode:g,restart:p,update(w){c.pressed.has("KeyR")&&p(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(w)}catch(E){throw c.failed=!0,E}finally{m()}h()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(w){w.live!==void 0&&a.api.restore?.(w.live),w.test&&(_(o()),w.run!==void 0&&c.api.restore?.(w.run));for(const E of w.held??[])c.keys.add(E);c.pointer.x=w.x??0,c.pointer.y=w.y??0},dispose(){u.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return C}const{cos:ur,sin:ci,exp:bo,hypot:xh}=Math,Aa=ti.smoothstep;function J0(s,e){return xh((s+14)/24,(e+20)/13)+.027*ci(s*.45)*ur(e*.32)}function dM(s,e){const t=xh(s,e),n=24*bo(-(((s-51)/34)**2+((e+68)/28)**2))+27*bo(-(((s+75)/42)**2+((e+82)/36)**2))+12*bo(-(((s-74)/36)**2+((e+12)/26)**2))+18*bo(-(((s+57)/28)**2+((e-14)/42)**2))+9*bo(-(((s+1)/24)**2+((e+99)/17)**2)),i=ci(s*.083+e*.017)*ur(e*.098)+.54*ci(s*.21+e*.056)+.31*ci(e*.17),r=(.22*ci(s*.31+e*.19)+.11*ci(e*.4)+Aa(t,18,90)*(4.9+2.4*i)+n)*Aa(t,1,9),o=2.55*bo(-((s/11)**2+((e-1)/6.9)**2)),a=J0(s,e),c=2.9*(1-Aa(a,.64,1.13)),l=(5.6+.45*i)*(1-Aa(a,.12,.86));return(r+o)*Aa(a,.91,1.3)-c-l}function pM(s,e){const t=new tt;t.name="Valley",s.add(t),s.fog=new xr(13097706,26,167);const n=new zr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new $a(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=t0,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new uh;function r(ee,re=!0){const b=i.load("./summer/"+ee+".png");return b.wrapS=b.wrapT=bs,b.anisotropy=4,re&&(b.colorSpace=En),b.repeat.set(72,72),b}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new Ys(360,360,256,256).rotateX(-Math.PI/2),u=l.attributes.position,f=new Float32Array(3*u.count),h=new xt,m=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<u.count;ee++){const re=m(u.getX(ee)),b=m(u.getZ(ee)),Oe=dM(re,b);u.setXYZ(ee,re,Oe,b),l.attributes.uv.setXY(ee,re/360,b/360);const D=.5+.23*ci(re*.34+ci(b*.54))+.22*ur(b*.41+re*.19)+.1*ci(re*1.6+b*.83);h.setRGB(.62+.7*D,1.13+.32*D,.38+.19*D),h.multiplyScalar(.95+.13*ci(re*.19+ur(b*.21))+.12*ci(b*.092+re*.14)),h.toArray(f,3*ee)}const x=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function _(ee,re){const b=x(ee)+x(re)*257,Oe=(ee-u.getX(b))/(u.getX(b+1)-u.getX(b)),D=(re-u.getZ(b))/(u.getZ(b+257)-u.getZ(b));return Oe+D<=1?u.getY(b)*(1-Oe-D)+u.getY(b+1)*Oe+u.getY(b+257)*D:u.getY(b+258)*(Oe+D-1)+u.getY(b+1)*(1-D)+u.getY(b+257)*(1-Oe)}l.setAttribute("color",new pn(f,3)),l.computeVertexNormals();const g=new On({map:o,roughness:1,vertexColors:!0});g.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
`+ee.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 landPos=position; slope=1.-abs(normal.y);`),ee.fragmentShader=`uniform sampler2D reliefMap; uniform sampler2D rockMap; varying vec3 landPos; varying float slope;
`+ee.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        vec3 stone = texture2D(rockMap,vMapUv * .51).rgb;
        vec2 wash = mat2(.76,.65,-.65,.76) * vMapUv;
        vec3 patches = texture2D(map, wash*.091, 2.).rgb;
        vec2 relief = texture2D(reliefMap, wash*.56, 1.).rg - .5;
        float flecks = texture2D(map, vMapUv + patches.rg*.19, 1.).g - .22;
        float warmth = smoothstep(.39,1.14, vColor.r + (patches.g-.23)*.86);
        vec3 turf = mix(vec3(.095,.24,.046),vec3(.34,.49,.072),warmth);
        turf *= clamp(1.29 + flecks*.83 + dot(relief,vec2(.26,.31)),.93,1.61);
        turf *= .73+.27*smoothstep(3.,19.,length(landPos.xz));
        float pattern = sin(landPos.x*.14 + sin(landPos.z*.18)) + .75 * sin(.105*landPos.z + .06*landPos.x);
        float sunlit = smoothstep(-.95,.38,pattern + .65 + (patches.g-.25)*.56);
        turf *= mix(vec3(.23,.46,.56),vec3(1.,1.,.92),sunlit);
        float cliffs = smoothstep(.18,.37,slope + (patches.g-.17)*.34 + .016*sin(landPos.x));
        float shore = 1.-smoothstep(-.64,-.13,landPos.y + stone.g*.34);
        float wet = 1.-smoothstep(-.76,-.54,landPos.y + relief.r*.19);
        float deep = 1.-smoothstep(-6.3,-.91,landPos.y);
        float ridge = sin(landPos.x*4. + landPos.z*14. + 2.5*patches.r + 1.3*sin(landPos.x*1.7));
        vec3 sand = vec3(.57,.41,.25) * (.74 + stone.g + .22*flecks + .035*ridge);
        vec3 beach = mix(sand,stone*vec3(1.52,1.32,.98),smoothstep(.08,.31,slope+.08*relief.x));
        beach *= mix(vec3(1.),vec3(.57,.66,.67),wet);
        beach = mix(beach,sand*vec3(.26,.56,.64),deep * .84);
        diffuseColor.rgb = mix(turf,stone*vec3(1.1,1.,.91),cliffs);
        diffuseColor.rgb = mix(diffuseColor.rgb,beach,shore);
      `)};const p=new lt(l,g);p.receiveShadow=!0,p.name="Meadow",t.add(p);let S=1277;const y=()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296,v=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],C=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],w=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],E=[[-8,-7,.86],[12,-13,1.2]],P=[];for(let ee=0;ee<135;ee++){const re=y()*Math.PI*2,b=32+y()*79,Oe=b*ci(re),D=b*ur(re);if(J0(Oe,D)<1.15||Math.abs(Oe)<14&&D<0)continue;const Xe=Oe>13&&D<0||Oe<-47?C:v;ee<58?Xe.push([Oe,D,3+y()*6]):w.push([Oe,D,.5+y()*2.6]),ee%4===0&&E.push([Oe+2,D+1,1.2+y()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let re=0;re<12;re++){const b=ee+y()*.115;P.push([-14+23.4*ur(b),-20+12.6*ci(b),.4+y()*.67])}const R=Array.from({length:8},(ee,re)=>[ur(re*Math.PI/8),ci(re*Math.PI/8)]);function A(ee,re,b){const Oe=ee==="rock_c",D=ee==="broad_a",Xe=b.max.y-b.min.y,ge=b.getCenter(new O),M=new Un,V=[],ve=new O;for(const Fe of re){if(Fe.material.alphaTest)continue;const Se=Fe.geometry.attributes.position;for(let Ke=0;Ke<Se.count;Ke++)ve.fromBufferAttribute(Se,Ke).applyMatrix4(Fe.matrixWorld),!Oe&&ve.y<=b.min.y+.125*Xe&&M.expandByPoint(ve),(Oe||ve.y<=b.min.y+Xe*(D?.36:.155))&&V.push(ve.clone())}M.isEmpty()?ge.y=b.min.y:(M.getCenter(ge),ge.y=M.min.y);const ce=R.map(([Fe,Se])=>{let Ke=1/0,ae=-1/0;for(const I of V){const Z=I.x-ge.x,me=I.z-ge.z;if(!Oe&&!D&&Z*Z+me*me>(.05*Xe)**2)continue;const Re=Z*Fe+me*Se;Ke=Math.min(Ke,Re),ae=Math.max(ae,Re)}const U=Xe*.016;return[Fe,Se,Math.min(Ke,-U),Math.max(ae,U)]});return{center:ge,outline:ce}}const z=new Map,N=(ee,re)=>ee*256+re,k=6;function H(ee){const{x:re,z:b,r:Oe}=ee,D=Oe+5;for(let Xe=Math.floor((re-D)/k);Xe<=Math.floor((re+D)/k);Xe++)for(let ge=Math.floor((b-D)/k);ge<=Math.floor((b+D)/k);ge++){const M=N(Xe,ge),V=z.get(M);V?V.push(ee):z.set(M,[ee])}}const q=(ee,re)=>z.get(N(Math.floor(ee/k),Math.floor(re/k)));function X(ee,re,b=-1/0,Oe){const D=q(ee,re);if(!D)return!1;for(const Xe of D){if(b>=Xe.top)continue;const ge=ee-Xe.x,M=re-Xe.z;if(ge*ge+M*M>(Xe.r+.28)**2)continue;let V=!0;for(const[ve,ce,Fe,Se]of Xe.planes){const Ke=ge*ve+M*ce;if(Ke<Fe-.28||Ke>Se+.28){V=!1;break}}if(V)return!0}return!1}function $(ee,re,b,Oe,D=!1){const Xe=q(ee,re);if(!Xe)return!0;for(const{x:ge,z:M,r:V}of Xe){const ve=ge-ee,ce=M-re;if(D){if(ve*ve+ce*ce<(V+.75)**2)return!1}else if(Math.abs(ve*Oe-ce*b)<3.2+V&&Math.abs(ve*b+ce*Oe-.4)<3.1+V)return!1}return!0}const Y=[],oe=new O,de=[];function pe(ee){if(!(oe.distanceToSquared(ee)<4)){oe.copy(ee);for(const re of de)re()}}const Ue=new $0;let Be=!1;const le=new Set;function Me(ee,re){const b=re.map(()=>y()*Math.PI*2);Ue.load("./summer/"+ee+".glb",({scene:Oe})=>{Oe.updateMatrixWorld(!0);const D=[],Xe=[],ge=new Un;if(Oe.traverse(ae=>{if(!(ae instanceof lt))return;const U=ae.material;if(Be){ae.geometry.dispose(),U.map?.dispose(),U.dispose();return}if(le.add(U),ae.parent?.name==="lod1"||ae.name==="lod1"){Xe.push(ae);return}D.push(ae),ge.expandByObject(ae)}),Be||ge.isEmpty())return;const M=A(ee,D,ge),V=re.map(([ae,U,I],Z)=>{const me=I/(ge.max.y-ge.min.y),Re=b[Z],we=ci(Re),je=ur(Re),ze=ee==="rock_c",be=ee==="cattails",Ge=_(ae,U)-I*(ze?.43:be?.083:.038),K=new fn;if(K.scale.setScalar(me),K.rotation.y=Re,K.position.set(ae,Ge-M.center.y*me,U),K.translateX(-M.center.x*me),K.translateZ(-M.center.z*me),K.updateMatrix(),!be){const _e=M.outline.map(([Ne,He,Ze,j])=>[Ne*je+He*we,He*je-Ne*we,Ze*me,j*me]),W=Ne=>Math.max(-_e[Ne][2],_e[Ne][3]),Q=xh(W(0),W(4)),he=Ge+(ge.max.y-M.center.y)*me;if(H({x:ae,z:U,r:Q,top:he,planes:_e}),ze||ee==="broad_a"||ee==="fir_c"){const Ne=Q+.42;Y.push(new Un(new O(ae-Ne,Ge-.42,U-Ne),new O(ae+Ne,he+.42,U+Ne)))}}return K.matrix}),ve=new yt,ce=new Uint8Array(re.length);function Fe(ae,U){const I=ae.material;I.alphaTest&&(I.alphaTest=.65,I.alphaToCoverage=!1,I.color.setRGB(.46,.66,.31),I.metalness=0,I.roughness=1);const Z=new Wi(ae.geometry,I,re.length);return Z.name=ee,Z.castShadow=Z.receiveShadow=!0,t.add(Z),()=>{Z.count=0;for(let me=0;me<V.length;me++)ce[me]===U&&Z.setMatrixAt(Z.count++,ve.multiplyMatrices(V[me],ae.matrixWorld));Z.visible=Z.count>0,Z.instanceMatrix.needsUpdate=!0,Z.computeBoundingSphere()}}const Se=[...D.map(ae=>Fe(ae,0)),...Xe.map(ae=>Fe(ae,1))];function Ke(ae=!1){let U=ae;if(Xe.length)for(let I=0;I<re.length;I++){const[Z,me,Re]=re[I],we=ti.clamp(Re*6,24,46)+(ce[I]?-3:3),je=(Z-oe.x)**2+(me-oe.z)**2>we*we?1:0;je!==ce[I]&&(ce[I]=je,U=!0)}if(U)for(const I of Se)I()}Ke(!0),Xe.length&&de.push(Ke),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return Me("broad_a",v),Me("fir_c",C),Me("rock_c",w),Me("bush_a",E),Me("cattails",P),{ground:_,blocks:X,clearSite:$,avoidance:Y,update:pe,dispose(){Be=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof lt&&ee.geometry.dispose(),ee instanceof Wi&&ee.dispose()});for(const ee of le){for(const re of Object.values(ee))re instanceof Sn&&re.dispose();ee.dispose()}for(const ee of[g,o,a,c])ee.dispose()}}}function mM(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new th(e,256,256,vl);t.wrapS=t.wrapT=bs,t.magFilter=t.minFilter=vi,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,u=(a&255)<<8,f=(a+1&255)<<8;let h=i-o,m=r-a;h=h*h*(3-2*h),m=m*m*(3-2*m);const x=e[c+u]+h*(e[l+u]-e[c+u]),_=e[c+f]+h*(e[l+f]-e[c+f]);return(x+m*(_-x))/127.5-1}return{tile:t,noise:n}}function gM(s){const n=new sn,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:u,exp:f}=Math;for(let h=0;h<896;h++){const m=h*Math.PI*2/896,x=a(m),_=-o(m),g=.86+.14*o(m*3)-c(a(5*m-.42+.46*a(m*9)))*.38,p=1+.21*a(7*m-.6)+.14*a(18*m);for(let S=0;S<=82;S++){const y=175+3.55*S,v=x*y,C=_*y,w=v+s(v*.014,C*.014)*11,E=C+s(C*.011,v*.011)*14;let P=0;for(let X=0,$=.016,Y=1;X<5;X++,$*=2.14,Y*=.48)P+=(.39-c(s(w*$+3.6*X,E*$+37)))*Y;const R=36*p*f(-(((y-246)/45)**2)),A=122*g*f(-(((y-368)/61)**2)),z=u(1,S/10),N=(l(R,A)*(1+P*.41)+P*14)*z-8*(1-z)-48*l(0,1-S*.5),k=h*83+S;if(i[k*3]=v,i[k*3+1]=N,i[k*3+2]=C,S===82)continue;const H=(h+1)%896*83+S,q=(h*82+S)*6;r[q]=k,r[q+1]=H,r[q+2]=H+1,r[q+3]=H+1,r[q+4]=k+1,r[q+5]=k}}return n.setAttribute("position",new pn(i,3)),n.setIndex(new pn(r,1)),n.computeVertexNormals(),n}const xM=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,Q0=`
  varying vec3 p;
  varying vec3 n;
  uniform sampler2D field;
  uniform float time;
  const vec3 sun = vec3(-.431,.267,-.862);
  float noise2d(vec2 q) {
    return texture2D(field,q/256.).r;
  }
  float fbm(vec2 q) {
    const mat2 rot = mat2(1.61,1.22,-1.22,1.61);
    float value = 0.;
    float weight = .515;
    for (int i=0;i<5;i++) {
      value += noise2d(q)*weight;
      weight *= .5;
      q = rot*q;
    }
    return value;
  }
`,vM=Q0+`
  void main() {
    vec3 ray = normalize(p-cameraPosition);
    float altitude = max(.001,ray.y);
    float s = length(ray-sun);
    vec3 c = mix(vec3(.68,.84,.94),vec3(.04,.265,.59),1.-exp(-3.22*altitude));
    c = mix(c,vec3(.018,.13,.37),smoothstep(.27,1.,altitude));
    c += vec3(1.,.73,.42)*(.17*exp(-1.9*s) + .26*exp(-5.5*s));
    vec2 q = ray.xz*3.4/(altitude+.11) + vec2(time*.018+3.7,18.6);
    float density = fbm(q);
    float rim = smoothstep(.44,.68,fbm(q+sun.xz*.22));
    float cover = smoothstep(.48,.59,density)*smoothstep(.0,.19,altitude);
    vec3 cloud = mix(vec3(.40,.54,.64),vec3(1.,.989,.947),rim);
    cloud += .17*exp(-3.*s);
    c = mix(c,cloud,cover);
    c += vec3(1.,.91,.58)*(.61*exp(-11.*s)+.63*exp(-56.*s));
    c = mix(c,vec3(1.,1.,.95),1.-smoothstep(.026,.028,s));
    gl_FragColor = vec4(c,1.);
    #include <colorspace_fragment>
  }
`,yM=Q0+`
  void main() {
    float range = length(p-cameraPosition);
    float slope = normalize(n).y;
    float rough = fbm(p.xz*.081 + p.y*.027);
    float grain = noise2d(p.xz*1.34);
    vec3 normal = normalize(n + vec3(rough-.5,grain*.15-.1,noise2d(p.xz*.25)-.5)*.53);
    float facing = dot(normal,sun);
    float full = smoothstep(-.34,.29,facing);
    float ridge = fbm(vec2(p.x+p.z*.37,p.y*5.+p.x*.51)*.17);
    float forest = smoothstep(.33,.71,rough + (grain-.5)*.18);
    vec3 meadow = mix(vec3(.212,.265,.076),vec3(.029,.082,.032),forest);
    vec3 stone = mix(vec3(.13,.122,.106),vec3(.39,.33,.278),ridge);
    float grass = smoothstep(.40,.74,slope + (rough-.5)*.8) *
      (1.-smoothstep(29.,58.,p.y+(rough-.5)*24.));
    vec3 albedo = mix(stone,meadow,grass);
    float line = p.y - (68. + facing*5.) + (rough-.5)*43. + (slope-.6)*31.;
    float snow = smoothstep(-2.,7.,line);
    albedo = mix(albedo,vec3(1.,.983,.96),snow);
    vec3 ambient = vec3(.17,.26,.40) * (.42 + .58*slope);
    vec3 light = ambient + vec3(1.,.89,.68)*full*(.47 + 1.21*max(0.,facing));
    vec3 color = albedo * light * (.86 + .26*grain);
    float haze = mix(.042,.36,smoothstep(182.,437.,range)) + .09*(1.-smoothstep(0.,37.,p.y));
    vec3 mist = mix(vec3(.39,.58,.85),vec3(.96,.85,.71),
                    pow(max(0.,dot(normalize(p-cameraPosition),sun)),11.));
    gl_FragColor = vec4(mix(color,mist,haze),1.);
    #include <colorspace_fragment>
  }
`;function _M(s){const{tile:e,noise:t}=mM(),n={value:0};function i(a){return new Fn({uniforms:{field:{value:e},time:n},vertexShader:xM,fragmentShader:a})}const r=new lt(new jo(900,36,18),i(vM));r.material.side=li,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new lt(gM(t),i(yM));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const Lr=-.75;function bM(s,e,t){const n=new Xn,i=new vr(640,384,{type:e.extensions.has("EXT_color_buffer_float")?qo:Ms}),r=new yt,o={value:0},a={value:new O(0,0,-100)},c={value:0},l=new Fn({uniforms:{glitterTint:{value:new xt(16777215)},lakeTint:{value:new xt(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:Ti,forceSinglePass:!0,vertexShader:`
      uniform mat4 projected;
      varying vec4 reflected;
      varying vec3 world;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        world = p.xyz;
        reflected = projected * p;
        gl_Position = projectionMatrix * viewMatrix * p;
      }
    `,fragmentShader:`
      varying vec4 reflected;
      varying vec3 world;
      uniform sampler2D image;
      uniform float clock, wake;
      uniform vec3 splash, glitterTint, lakeTint;
      vec2 hash(vec2 p) {
        vec3 q = fract(p.xyx * vec3(.1031, .1030, .0973));
        q += dot(q, q.yzx + 33.33);
        return fract((q.xx + q.yz) * q.zy) * 2. - 1.;
      }
      vec2 breeze(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f *= f * (3. - 2. * f);
        return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
                   mix(hash(i + vec2(0,1)), hash(i + 1.), f.x), f.y);
      }
      void main() {
        vec2 p = world.xz;
        vec3 eye = normalize(cameraPosition - world);
        vec3 sun = normalize(vec3(-.5, .31, -1.));
        vec2 drift = vec2(.19, .05) * clock;
        mat2 wind = mat2(.94, -.342, .342, .94);
        vec2 swell = breeze((p - drift) * vec2(.95, 2.6));
        vec2 chop = breeze(wind * (p + drift.yx) * vec2(3.4, 7.) + swell * .42);
        vec2 fine = breeze((p - drift * .42) * vec2(8., 21.) + chop * .51);
        float detail = 1. - smoothstep(.055, .46, length(fwidth(p)));
        vec2 slope = swell * .034 + chop * .038 + fine * .047 * detail;
        // Rings travel away from where the eye crossed the surface.
        float age = clock - splash.z;
        vec2 fromCenter = p - splash.xy;
        float radius = length(fromCenter);
        float phase = radius - 2.3 * age;
        float ring = (1. - smoothstep(.0,.88,abs(phase))) * (1. - smoothstep(.0,2.1,age));
        slope += .14 * cos(phase * 21.) * ring * fromCenter / max(radius,.01);
        vec2 delta = p - cameraPosition.xz;
        float r = length(delta);
        slope += wake * delta * (.04 * sin(18.*r - 8.*clock) * (1.-smoothstep(.24,1.8,r)) / max(.01,r));
        vec3 normal = normalize(vec3(slope.x, 1., slope.y));

        if (!gl_FrontFacing) {
          // Snell's window lets skylight through a cone around the zenith.
          // Beyond that cone the underside becomes a moving silver mirror.
          float mu = clamp(dot(-eye, normal), 0., 1.);
          float windowLight = smoothstep(.635,.714,mu);
          vec3 light = refract(-sun,normal,.75);
          float glint = max(0.,dot(light,eye));
          vec3 deep = vec3(.004,.067,.092);
          vec3 silver = mix(deep,vec3(.087,.39,.36),clamp(mu+.26*chop.y,0.,1.));
          vec3 sky = mix(vec3(.10,.53,.59),vec3(.49,.89,.82),mu);
          vec3 glow = vec3(1.,.93,.65) * (pow(glint,22.)*.42 + pow(glint,850.)*1.35);
          vec3 lightField = mix(silver,sky + glow,windowLight);
          float distanceFade = exp(-length(cameraPosition-world)*.055);
          gl_FragColor = vec4(mix(deep,lightField,distanceFade),1.-.26*windowLight);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          return;
        }

        vec2 uv = reflected.xy * (.5 / max(.001, reflected.w)) + .5;
        vec2 offset = (viewMatrix * vec4(slope.x, 0., slope.y, 0.)).xy;
        vec3 reflection = texture2D(image, uv + vec2(offset.x * .09, slope.y * .17)).rgb;
        float fresnel = pow(1. - clamp(dot(eye, normal), 0., 1.), 5.);
        float rim = length((p + vec2(14., 20.)) / vec2(24., 13.));
        float shallow = smoothstep(.68, 1., rim);
        vec3 lake = mix(vec3(.002, .016, .041), vec3(.012, .163, .12), shallow);
        vec3 color = mix(lake*lakeTint, reflection * vec3(.64, .77, .94), .18 + fresnel * .64);

        // A broad golden reflection punctuated by small, independent highlights.
        float facing = max(dot(reflect(-eye, normal), sun), 0.);
        float glitter = smoothstep(.935, 1.18, abs(fine.x) + abs(chop.x) * .29);
        float gleam = pow(facing, 36.) * .11 + pow(facing, 2500.) * .68;
        gleam += glitter * (.16 + 1.85 * pow(facing, 14.));
        color += glitterTint * vec3(1., .82, .48) * gleam;
        color += vec3(.36,.55,.45) * ring * smoothstep(.64,1.,sin(phase*24.+2.*chop.x));
        gl_FragColor = vec4(color, min(1., mix(.99, .81, shallow) + gleam));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),u=new lt(new Ys(56,34),l);u.name="Lake",u.rotation.x=-Math.PI/2,u.position.set(-14,Lr,-20),s.add(u);const f=MM(s,o,a),h=new O;let m=!1,x=-1;const _=new yt,g=new O,p=new O,S=new yt,y=new Un().setFromObject(u),v=new yt,C=new lr,w=new Yt,E=new Yt,P=new O,R=new O(0,1,0),A=new yl;let z=-1/0;function N(k){o.value=k,t.updateWorldMatrix(!0,!1);const H=h.x,q=h.z;h.setFromMatrixPosition(t.matrixWorld);const X=Math.max(.001,k-x),$=Math.hypot(h.x-H,h.z-q)/X,Y=Lr-h.y,oe=u.visible&&Math.abs(h.x+14)<28&&Math.abs(h.z+20)<17,de=oe&&Y>0;oe&&m!==de&&x>=0&&$<30&&a.value.set(h.x,h.z,k);const pe=oe&&Y>-.56&&Y<.7&&$<30;if(c.value=ti.damp(c.value,pe?Math.min($*.42,1):0,4,X),x=k,m=de,f.update(de?Y:0),!u.visible||de){z=-1/0;return}const Ue=t.matrixWorld,Be=t.projectionMatrix;if(k>=z&&!e.shadowMap.needsUpdate&&v.equals(Be)){const b=k-z;if(b<.2&&_.equals(Ue)||b<1/30-.001&&h.distanceToSquared(g)<1&&P.setFromMatrixColumn(Ue,2).dot(p)>.993)return}if(A.setFromProjectionMatrix(S.multiplyMatrices(Be,t.matrixWorldInverse)),!A.intersectsBox(y))return;n.position.copy(h),n.position.y=2*Lr-n.position.y,n.up.setFromMatrixColumn(Ue,1).reflect(R).negate(),P.setFromMatrixColumn(Ue,2).negate().reflect(R),n.lookAt(P.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(Be),C.set(R,-Lr).applyMatrix4(n.matrixWorldInverse),w.set(C.normal.x,C.normal.y,C.normal.z,C.constant),E.set(Math.sign(w.x),Math.sign(w.y),1,1).applyMatrix4(t.projectionMatrixInverse);const le=w.dot(E);if(le<=1e-4)return;w.multiplyScalar(2/le);const Me=n.projectionMatrix.elements;Me[2]=w.x,Me[6]=w.y,Me[10]=w.z+1,Me[14]=w.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),re=e.shadowMap.autoUpdate;u.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),_.copy(Ue),v.copy(Be),g.copy(h),p.setFromMatrixColumn(Ue,2),r.multiplyMatrices(Be,n.matrixWorldInverse),z=k}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=re,u.visible=!0}}return{level:Lr,update:N,dispose(){f.dispose(),s.remove(u),u.geometry.dispose(),l.dispose(),i.dispose()}}}function MM(s,e,t){const n=new tt;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:Lr}},transparent:!0,depthWrite:!1,blending:Ha},o=new xr(1669245,.2,20);o.name="Water";const a=new xt(1669245),c=new xt(405582);let l=null;const u=new Fn({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
      varying vec3 p;
      void main() {
        p = position;
        gl_Position = projectionMatrix * viewMatrix * vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec3 p;
      uniform float clock, surfaceY;
      void main() {
        float depth = surfaceY-p.y;
        float d = length(cameraPosition-p);
        vec2 q = p.xz - depth*vec2(.44,.87);
        float t = clock*.57;
        q = q*3.1 + vec2(sin(2.4*q.y+t),cos(1.8*q.x+t))*1.1;
        q += .53*sin(1.72*q.yx + vec2(t,-t));
        float field = sin(q.x+sin(t)) + cos(q.y+1.5*sin(.8*t)) + .51*sin(q.x-q.y+t);
        float line = 1. - smoothstep(.0,.29+fwidth(field),abs(field));
        if (depth<0. || d>18.) discard;
        float fade = (1.-smoothstep(6.,18.,d)) * exp(-depth*.18);
        gl_FragColor = vec4(.46,.95,.87,line*line*fade*.48);
      }
    `});let f;const h=new Fn({...r,vertexShader:`
      varying vec3 p;
      varying vec3 n;
      varying float phase;
      uniform float clock, surfaceY;
      void main() {
        p = (instanceMatrix*vec4(position,1.)).xyz;
        phase = instanceMatrix[3].x;
        float h = surfaceY - p.y;
        p.xz += vec2(.44,.87)*h + .2*sin(clock*.35+phase);
        n = vec3(normal.x,.44*normal.x+.87*normal.z,normal.z);
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
      }
    `,fragmentShader:`
      uniform float surfaceY, clock;
      varying vec3 p;
      varying vec3 n;
      varying float phase;
      void main() {
        float depth = surfaceY - p.y;
        vec3 v = cameraPosition-p;
        float d = length(v);
        float edge = max(0.,dot(normalize(n),normalize(v)));
        float mask = smoothstep(.0,.3,depth)*(1.-smoothstep(1.,9.,depth))
          * smoothstep(.0,1.,d)*(1.-smoothstep(7.,18.,d));
        gl_FragColor = vec4(.51,.93,.81,edge*edge*mask*(.093+.044*sin(clock*.59+phase)));
      }
    `}),m=new Wi(new Gi(.48,1.05,10,12,1,!0),h,48);let x=145;const _=()=>(x=Math.imul(x,1664525)+1013904223>>>0)/4294967296,g=new yt;for(let w=0;w<m.count;w++){const E=_()*Math.PI*2,P=Math.sqrt(_()),R=.25+_()*1.25;m.setMatrixAt(w,g.makeScale(R,1,R).setPosition(-15+22*P*Math.cos(E),Lr-5,-23+12*P*Math.sin(E)))}m.frustumCulled=!1,n.add(m);const p=new sn,S=new Float32Array(720*3);for(let w=0;w<S.length;w++)S[w]=_();p.setAttribute("position",new pn(S,3));const y=new Fn({...r,vertexShader:`
      uniform float clock, surfaceY;
      uniform vec3 splash;
      varying float alpha;
      varying float bubble;
      void main() {
        float age = clock-splash.z;
        bubble = step(.9,position.z);
        vec3 p;
        float size;
        if (bubble>.5) {
          // A short trail of bubbles rises from the diver's entry point.
          float angle = position.z*628.;
          p = vec3(splash.x,surfaceY-1.9*position.y+age*(.72+.6*position.x),splash.y);
          p.xz += vec2(cos(angle),sin(angle))*(.24+position.x*.58+age*.18);
          size = 13.+16.*position.x;
          alpha = .63*(1.-smoothstep(.75,1.9,age));
        } else {
          // A repeating world-space volume stays dense as the camera swims.
          p = position*14. + vec3(.16*sin(clock*.5+position.y*50.),clock*.08,clock*.047);
          p = cameraPosition + mod(p-cameraPosition+7.,14.)-7.;
          size = 5.+7.*position.x;
          alpha = .44+.25*sin(position.x*123.+clock);
        }
        vec4 eye = viewMatrix*vec4(p,1.);
        float d = length(eye.xyz);
        alpha *= smoothstep(.12,.8,d)*(1.-smoothstep(4.,7.,d))*smoothstep(.0,.18,surfaceY-p.y);
        gl_Position = projectionMatrix*eye;
        gl_PointSize = clamp(size/max(.2,-eye.z),1.,18.);
      }
    `,fragmentShader:`
      varying float alpha;
      varying float bubble;
      void main() {
        float r = length(gl_PointCoord-.5);
        float soft = 1.-smoothstep(.0,.48,r);
        float ring = 1.-smoothstep(.0,.12,abs(r-.34));
        gl_FragColor = vec4(.64,.97,.9,alpha*mix(soft,ring,bubble));
      }
    `}),v=new rh(p,y);v.frustumCulled=!1,n.add(v);function C(w){if(w<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,w/7.2)),o.far=Math.max(10,20-w*1.65),n.visible=!0;const E=s.getObjectByName("Meadow");E instanceof lt?(f||(f=new lt(E.geometry,u),n.add(f)),f.geometry=E.geometry,f.visible=E.visible):f&&(f.visible=!1)}return{update:C,dispose(){C(0),n.removeFromParent(),m.dispose(),m.geometry.dispose(),p.dispose();for(const w of[u,h,y])w.dispose()}}}const Xo=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},Vp={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},wM=ti.clamp,Gp=s=>s.toFixed(2)+"s";function SM(s,e,t,n,i,r){const o=new tt;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new Qa(.24),c=new ec(.95,1,48).rotateX(-Math.PI/2),l=new Tn({color:16772523,toneMapped:!1}),u=new Tn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:Ti}),f=document.createElement("canvas");f.width=f.height=64;const h=f.getContext("2d"),m=h.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,245,187,.95)"),m.addColorStop(.27,"rgba(255,188,88,.63)"),m.addColorStop(1,"rgba(255,145,40,0)"),h.fillStyle=m,h.fillRect(0,0,64,64);const x=new Df(f);x.colorSpace=En;const _=new A0({map:x,depthWrite:!1,blending:Ha,toneMapped:!1}),g=[1,.52].map(ve=>{const ce=new tt,Fe=new lt(a,l);Fe.scale.set(ve,ve*1.48,ve);const Se=new y1(_),Ke=new lt(c,u);return Ke.position.y=.07,Ke.visible=ve===1,ce.add(Fe,Se,Ke),ce.visible=!1,o.add(ce),{beacon:ce,jewel:Fe,glow:Se,ring:Ke,size:ve}}),p=new lt(a,l);p.scale.set(.7,1.15,.7),p.visible=!1,o.add(p);const S=new Wi(a,l,14),y=new fn;S.frustumCulled=!1,S.visible=!1,o.add(S);let v=1;function C(ve){if(S.visible){if(v+=ve,v>=.64){S.visible=!1;return}for(let ce=0;ce<S.count;ce++){const Fe=ce*2.4,Se=(.36+2.2*v)*(.86+.26*Math.sin(ce));y.position.set(Math.cos(Fe)*Se,.85+v*(3.4+Math.sin(ce*5))-7*v*v,Math.sin(Fe)*Se),y.rotation.set(v*5,Fe,v*3),y.scale.setScalar((.64-v)*.46),y.updateMatrix(),S.setMatrixAt(ce,y.matrix)}S.instanceMatrix.needsUpdate=!0}}const w=document.createElement("div");w.hidden=!0,w.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(w);function E(ve,ce="#ffe3a4"){w.hidden!==!ve&&(w.hidden=!ve),w.textContent!==ve&&(w.textContent=ve),w.dataset.accent!==ce&&(w.dataset.accent=ce,w.style.color=ce)}let P="ready",R="sprint",A=!0,z=34,N=z,k=0,H=0,q=0,X=0,$=0,Y=!1,oe=0,de=!1,pe=0;const Ue=()=>"summer.rowing.v1."+R;function Be(){try{const ve=Number(Xo.getItem(Ue()));oe=ve>0&&ve<=120?ve:0}catch{oe=0}}Be();function le(){P==="rowing"&&i?.finishChallenge(),P="ready",N=z,H=k=X=q=$=pe=0,Y=de=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),g.forEach(ve=>{ve.beacon.visible=!1}),S.visible=p.visible=!1,w.hidden=!0}function Me(ve){const ce=ve&&typeof ve=="object"?ve:void 0,Fe=ce?.route==="slalom"||ce?.route==="circuit"?ce.route:"sprint",Se=ce?.seconds,Ke=typeof Se=="number"&&Number.isFinite(Se)?wM(Se,3,120):34;(R!==Fe||A!==(ve!==!1))&&(R=Fe,A=ve!==!1,le(),Be()),Ke!==z&&(N=Math.max(0,N+Ke-z),z=Ke)}function ee(){P="rowing",e.setAttribute("data-rowing",""),H=k=q=0,N=z,n.setSparkBoost(0),i?.startChallenge()}function re(ve){const ce=r?.location();return A&&!!ce&&n.available()&&!n.isAboard()&&!n.canBoard(ve)&&ve.y>=t-.3&&ve.distanceToSquared(ce)<=3.5**2}function b(ve){return P==="rowing"||!re(ve)?!1:(ee(),$=3,!0)}function Oe(ve){if(P=ve,e.removeAttribute("data-rowing"),X=6,i?.finishChallenge(),Y=ve==="success"&&k>0&&(!oe||k<oe),Y){oe=k;try{Xo.setItem(Ue(),String(oe))}catch{}}ve==="timeout"&&n.setSparkBoost(0)}const D=new AbortController,{signal:Xe}=D;function ge(){if(!(!A||!n.available()||!n.isAboard())){if(!n.relaunch()){pe=2;return}le()}}window.addEventListener("summer:restart",le,{signal:Xe}),window.addEventListener("keydown",ve=>{ve.code!=="KeyR"||ve.repeat||ve.isComposing||ve.ctrlKey||ve.altKey||ve.metaKey||ve.defaultPrevented||ve.target instanceof HTMLElement&&ve.target.matches("input,textarea,[contenteditable=true]")||ge()},{signal:Xe}),window.addEventListener("summer:walk",ve=>{const ce=ve.detail;ce?.code==="KeyR"&&ce.down&&ce.captured!==!1&&ge()},{signal:Xe});function M(ve,ce,Fe,Se,Ke){if(Me(Ke),!A)return;const ae=n.isAboard(),U=n.available()&&!document.hidden;ae&&!de&&($=4),e.hasAttribute("data-rowing")!==(P==="rowing")&&e.toggleAttribute("data-rowing",P==="rowing"),de=ae,P==="rowing"&&i?.syncChallenge?.(1-N/z);const I=!!Ke&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),Z=U?ce:0,me=U&&re(Se),Re=r?.location(),we=!ae&&(P==="rowing"||I),je=we||!Re;p.visible=!ae&&!n.canBoard(Se)&&(we||U&&(!!Re||Se.z<-3)),p.visible&&(je?p.position.fromArray(n.state().position):p.position.copy(Re),p.position.y+=(je?1.36:2.15)+.12*Math.sin(ve*3),p.rotation.y=ve*2);const ze=Vp[R],be=ze[H];if($=Math.max(0,$-Z),pe=Math.max(0,pe-Z),q=Math.max(0,q-Z),P==="rowing"&&(N=Math.max(0,N-Z),H>0&&(k+=Z),N||Oe("timeout")),U&&ae&&be&&(P==="ready"||P==="rowing")&&Math.hypot(Se.x-be[0],Se.z-be[1])<1.55){P==="ready"&&ee(),H++,q=.75,n.setSparkBoost(Math.min(H,4)*.75);const Ge=H===ze.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:H,final:Ge}})),S.position.set(be[0],t,be[1]),S.visible=!0,v=0,Ge&&Oe("success")}if(C(ce),g.forEach(({beacon:Ge,jewel:K,glow:_e,ring:W,size:Q},he)=>{const Ne=ze[H+he];if(Ge.visible=!!Ne&&(P==="ready"&&(ae||I)||P==="rowing"),!Ge.visible)return;Ge.position.set(Ne[0],t,Ne[1]);const He=Math.sin(ve*4+he*1.5);K.position.y=_e.position.y=1.12+.16*He,K.rotation.set(.23*Math.sin(ve),ve*2,0),_e.scale.setScalar((2.3+.25*He)*Q),W.scale.setScalar(1.39+.13*He)}),!U){w.hidden=!0;return}if(pe)return E("Clear the launch spot to retry","#ffc1a5");if(P==="success"||P==="timeout")if(X-=ce,X<=0)le();else{const Ge=ae?"   ·   R to retry":me?"   ·   E to retry":"";return P==="timeout"?E("Time’s up"+Ge,"#ffc1a5"):E((Y?"Personal best   ":"Finished   ")+Gp(k)+Ge,"#baffcf")}if(P==="rowing"){let Ge="";if(!ae)Ge=n.canBoard(Se)?"":"Reach the boat";else{const[K,_e]=ze[H],W=n.state().heading,Q=Math.atan2(Se.x-K,Se.z-_e)-W,he=Math.atan2(Math.sin(Q),Math.cos(Q));Ge=Math.abs(he)>.51?he>0?"← Left":"Right →":q?"Boost":""}return E([H+" / "+ze.length,Math.ceil(N)+"s",Ge].filter(Boolean).join("   ·   "),N<=6?"#ffc1a5":"#ffe3a4")}if(me)return E("E   ·   Start the rowing challenge");if(ae&&$)return E("Row through the gold spark"+(oe?"   ·   Best "+Gp(oe):""));E("")}function V(){return{phase:P,route:R,seconds:z,remaining:N,elapsed:k,collected:H,feedback:q,resultTime:X,showIntro:$,wasAboard:de,record:Y}}return{collision:!1,talk:b,update:M,reset:le,snapshot:V,state:()=>({phase:P,route:R,enabled:A,collected:H,total:Vp[R].length,remaining:N,elapsed:k,best:oe}),restore(ve){P=ve.phase,R=ve.route??"sprint",z=ve.seconds??34,N=ve.remaining??z,k=ve.elapsed??0,H=ve.collected,q=ve.feedback,X=ve.resultTime,$=ve.showIntro,de=ve.wasAboard??n.isAboard(),Y=ve.record??!1,Be(),S.visible=p.visible=!1,g.forEach(ce=>{ce.beacon.visible=!1}),e.toggleAttribute("data-rowing",P==="rowing"),P==="rowing"?(i?.syncChallenge?.(1-N/z),n.setSparkBoost(Math.min(H,4)*.75)):i?.finishChallenge()},dispose(){D.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),w.remove(),S.dispose(),a.dispose(),c.dispose(),l.dispose(),u.dispose(),_.dispose(),x.dispose()}}}const vh={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},Ou=["base","walls","wood","roof"],EM=new uh;function TM(s){const[e,t,n]=vh[s],i=new Yt(1,1,1,0),r=new xt(t);let o=2;function a(u){const f=EM.load("./summer/materials/"+s+"_"+u+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return u==="albedo"&&(f.colorSpace=En),f.wrapS=f.wrapT=bs,f.anisotropy=s==="planks"?8:4,f}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const Wp=new Map;function Ka(s){const e=Wp.get(s)??TM(s);return Wp.set(s,e),e}function AM(s,e=16777215){const t=Ka(s),n=new On({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new et(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",It.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const ul={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function RM(){ul.cottage.forEach(Ka);const s=setTimeout(()=>Object.keys(vh).forEach(Ka),1200);return()=>clearTimeout(s)}const Bu=new WeakMap;function CM(s,e="cottage",t,n){const r=(Object.hasOwn(ul,e)?ul[e]:ul.cottage).map((c,l)=>{const u=t?.[Ou[l]];return Ka(u&&Object.hasOwn(vh,u)?u:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=Bu.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new xt)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const u=t?.[Ou[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new Yt(c.roughness,c.metal,c.relief,u))}),!Bu.has(s)&&(Bu.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",u="";Ou.forEach((h,m)=>{l+=`uniform sampler2D base${m}, relief${m};
        uniform vec4 average${m}, tile${m};
`,u+=`if (abs(vFinish - ${m+1}.) < .5) {
        vec4 info = average${m}, tile = tile${m};
        vec3 texel = texture2D(base${m}, vMeters).rgb;
        vec3 shape = texture2D(relief${m}, vMeters).rgb;
        vec3 detail = clamp(texel / info.rgb, vec3(.09), vec3(2.9));
        vec3 painted = diffuseColor.rgb * detail;
        vec3 color = mix(painted, texel, tile.w);
        float relief = (shape.b-.5)*tile.z;
        diffuseColor.rgb = mix(diffuseColor.rgb, color*(.98+.3*relief), info.w);
        grain = (shape.rg * 2.-1.) * tile.z * info.w;
        finishRoughness = clamp(tile.x-.16*relief,.26,1.);
        finishMetal = tile.y;
      }
`});const f=`varying vec2 vMeters; varying float vFinish;
`;c.vertexShader=`
      attribute vec3 finishUv;
      attribute vec2 finishStyle;
      uniform vec3 finishPaint[9];
      uniform float finishMeters[4];
    `+f+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vColor.rgb *= finishPaint[int(finishStyle.y)];
      vFinish = finishStyle.x;
      vMeters = finishUv.xy;
      if (vFinish >= 1. && vFinish <= 4.) {
        float repeatSize = finishMeters[int(vFinish)-1];
        vMeters /= repeatSize;
        // Wrap each drum with an integer number of tiles, including after a restyle.
        if (finishUv.z > 0.) vMeters.x = finishUv.x * max(1.,floor(finishUv.z/repeatSize+.5));
      }
    `),c.fragmentShader=l+f+c.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 grain = vec2(0.);
        float finishRoughness = roughness, finishMetal = metalness;
        ${u}
        // The woven rug uses local metres. Fade yarn finer than a pixel.
        if (vFinish > 4.5) {
          vec2 p = vMeters + vec2(0.,.08);
          float edge = max(abs(p.x)/1.08,abs(p.y)/.89);
          vec2 loom = abs(fract(p*vec2(4.,5.))-.5);
          float thread = 1.-smoothstep(.037,.07,abs(loom.x+loom.y-.48));
          float visibleThread = 1.-smoothstep(.004,.018,max(fwidth(p.x),fwidth(p.y)));
          float yarn = sin(p.y*830.)*sin(p.x*490.)*(1.-smoothstep(.001,.006,fwidth(p.y)));
          diffuseColor.rgb *= 1.+.09*yarn+.29*thread*visibleThread;
          if (edge > .74 && edge < .86) diffuseColor.rgb *= vec3(.36,.68,.8);
          finishRoughness = .97;
        }
      `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = finishRoughness;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
 metalnessFactor = finishMetal;`).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
        vec3 right = cross(dy,normal), up = cross(normal,dx);
        vec2 ux = dFdx(vMeters), uy = dFdy(vMeters);
        vec3 t = right*ux.x + up*uy.x, b = right*ux.y + up*uy.y;
        float strength = inversesqrt(max(1.e-14, max(dot(t,t),dot(b,b))));
        normal = normalize(normal + strength*(t*grain.x+b*grain.y));
      `)})}const Ra=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function PM(s,e,t,n,i){const r=new tt;r.name="Rowboat";const o=new O(1.9,e,-12.6),a=1.25;for(let K=0;K<10&&!Se(o.x,o.z,a,!0);K++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=Ka("planks"),u=new On({map:c,color:2262916,roughness:.7}),f=new On({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),h=new On({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),m=new On({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),x=new On({color:"#e1cc9b",map:c,roughness:.75}),_=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],g=[];for(const[K,_e,W,Q]of _)for(const[he,Ne]of Ra)g.push(he*K,W+Q*(Math.abs(Ne)/1.86)**2,Ne*_e);const p=new sn,S=[],y=[],v=Ra.length,C=[0];for(let K=0;K<v;K++){const[_e,W]=Ra[K],[Q,he]=Ra[(K+1)%v];C.push(C[K]+Math.hypot(Q-_e,he-W))}const w=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[K,_e]of[0,0,4,0,1,1,1,2].entries()){const W=S.length;for(let Q=0;Q<v;Q++){const he=K*v+Q,Ne=K*v+(Q+1)%v;S.push(he,he+v,Ne+v,he,Ne+v,Ne);const He=4*C[Q]/C[v],Ze=4*C[Q+1]/C[v],j=w[K],De=w[K+1];y.push(He,j,He,De,Ze,De,He,j,Ze,De,Ze,j)}p.addGroup(W,S.length-W,_e)}for(const[K,_e,W]of[[0,-.3,0],[_.length-1,.105,3]]){const Q=g.length/3;g.push(0,_e,0);const he=S.length;for(let Ne=0;Ne<v;Ne++){const He=K*v+Ne,Ze=K*v+(Ne+1)%v;K===0?S.push(Q,He,Ze):S.push(Q,Ze,He)}for(const Ne of S.slice(he))y.push(g[3*Ne+2]/1.9,g[3*Ne]/.42);p.addGroup(he,S.length-he,W)}p.setAttribute("position",new jt(g,3)),p.setIndex(S),p.computeVertexNormals();const E=p.toNonIndexed();E.setAttribute("uv",new jt(y,2));const P=[u,f,h,m,x],R=new lt(E,P);R.name="Painted hull",r.add(R);const A=[];function z(K,_e,W,Q,he,Ne,He,Ze=r){const j=new js(he,Ne,He),{position:De,normal:fe,uv:Pe}=j.attributes,Qe=he>He;for(let ut=0;ut<De.count;ut++){const At=Qe?De.getX(ut):De.getZ(ut),$t=Qe?De.getZ(ut):De.getX(ut),Pt=De.getY(ut),Et=Math.abs(Qe?fe.getX(ut):fe.getZ(ut))>.5,Nt=Math.abs(fe.getY(ut))<.5;Pe.setXY(ut,(Et?$t:At)/1.8+_e*1.7+Q*.48,(Nt?Pt+$t:$t)/.37+_e*2.1+Q*.65)}A.push(j);const $e=new lt(j,K);$e.position.set(_e,W,Q),Ze.add($e)}for(const[K,_e,W]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])z(h,0,.245,K,_e,.045,W*.65),z(m,0,.3,K,_e,.074,W);for(const[K,_e]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])z(f,K,.12,-.015,.148,.033,_e);const N=new wl;N.moveTo(.68,-.027),N.lineTo(.91,-.081),N.quadraticCurveTo(1.35,-.13,1.43,-.089),N.quadraticCurveTo(1.48,0,1.43,.089),N.quadraticCurveTo(1.35,.13,.91,.081),N.lineTo(.68,.027),N.closePath();const k=new Ja(N,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),H=new Gi(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const K of[k,H]){const{position:_e,uv:W}=K.attributes;for(let Q=0;Q<_e.count;Q++)W.setXY(Q,_e.getX(Q)/1.8+.22,K===H?W.getX(Q)*.32:_e.getZ(Q)/.37+.25)}const q=[-1,1].map(K=>{const _e=new tt;_e.name="Oar",_e.rotation.order="YXZ";const W=new lt(H,h);return W.position.x=.12,_e.add(W,new lt(k,f)),r.add(_e),z(h,K*.755,.451,.09,.087,.052,.17),{pivot:_e,side:K}}),X=new AbortController,{signal:$}=X,Y=document.createElement("div");Y.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",Y.hidden=!0,t.append(Y),s.add(r);let oe="";function de(K){if(K!==oe&&(oe=K,Y.hidden=!K,!!K)){Y.style.bottom=pe?"10px":"54px",Y.replaceChildren();for(const _e of K.split("|")){const[W,Q]=_e.split(":"),he=document.createElement("kbd");he.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",Y.childNodes.length&&(he.style.marginLeft="12px"),he.textContent=W,Y.append(he,Q)}}}let pe=!1,Ue=0,Be=0,le=0,Me=0,ee=0,re=!1,b=!1,Oe=!1,D=!1,Xe=0,ge=0;const M=()=>re&&!b&&!Oe&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",K=>{const _e=K.detail;b=!!_e?.underwater,Oe=!!_e?.flying},{signal:$});function V(K){return!pe&&!Oe&&!b&&Math.hypot(K.x-r.position.x,K.z-r.position.z)<=2.85&&Math.abs(K.y-e)<1.65}function ve(K,_e){const W=K-r.position.x,Q=_e-r.position.z;if(W*W+Q*Q>5)return!1;const he=Math.cos(r.rotation.y),Ne=Math.sin(r.rotation.y),He=W*he-Q*Ne,Ze=W*Ne+Q*he,j=Ze-ti.clamp(Ze,-1.02,.72);return He*He+j*j<1.07*1.07}const ce=new O;function Fe(K){if(!pe)return!1;let _e=!1,W=!1;e:for(let Q=1.32;Q<2.85;Q+=.24)for(let he=0;he<18;he++){const Ne=r.rotation.y+he*Math.PI/9,He=r.position.x+Math.cos(Ne)*Q,Ze=r.position.z-Math.sin(Ne)*Q,j=n(He,Ze);if(!(ve(He,Ze)||j>e+1.1||i(He,Ze,Math.max(j,e-1.3),1.62))){if(j>=e){K.set(He,j,Ze),W=!0;break e}_e||(ce.set(He,Math.max(j,e-1.3),Ze),_e=!0)}}return!W&&!_e?!1:(W||K.copy(ce),pe=!1,t.removeAttribute("data-riding"),Ue=Be=Me=ee=0,!0)}function Se(K,_e,W,Q=!1){const he=Math.sin(W),Ne=Math.cos(W);for(const[He,Ze]of Ra){const j=K+.8*(He*Ne+Ze*he),De=_e+.8*(Ze*Ne-He*he);if(n(j,De)>=e-.23||!Q&&i(j,De,e-.3,1.6))return!1}return!0}function Ke(K){const{position:_e,interact:W,throttle:Q,steer:he,dt:Ne}=K;if(re=K.active,D=V(_e),W&&M()){if(D)pe=!0,t.setAttribute("data-riding","");else if(pe){if(Fe(_e))return;Xe=2}}if(pe){if(M()){ee=he,Me=ti.damp(Me,Math.max(Math.abs(Q),Math.abs(he)*.7),6,Ne);const He=(5.4+.55*Be)*Me,Ze=le;le+=Ne*(Q<0?-1:1)*He;const j=he?Math.PI:2*Math.PI;Me>.28&&Math.floor(Ze/j)!==Math.floor(le/j)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:Me})),Ue=ti.damp(Ue,Q*(Q<0?2.05:3.8+Be),2.2,Ne);const De=r.rotation.y-he*(1.1+Math.abs(Ue)*.14)*Ne,fe=r.position.x-Math.sin(De)*Ue*Ne,Pe=r.position.z-Math.cos(De)*Ue*Ne;(Math.abs(Ue)>.002||he)&&(Se(fe,Pe,De)?(r.position.x=fe,r.position.z=Pe,r.rotation.y=De,ge=0):(Q>0&&(ge=1.25),Ue=0,he&&Se(r.position.x,r.position.z,De)&&(r.rotation.y=De)))}else Ue=ee=Me=0;return Xe=Math.max(0,Xe-Ne),ge=Math.max(0,ge-Ne),_e.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const ae=new ec(.84,1,18).rotateX(-Math.PI/2),U=new Tn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),I=new Wi(ae,U,40);I.frustumCulled=!1,I.count=0,s.add(I);const Z=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),me=new fn;let Re=0,we=0,je=0;function ze(K){const _e=ti.clamp(K-je,0,.1);if(je=K,pe&&Me>.15&&K-we>.064){we=K;const Q=Math.sin(r.rotation.y),he=Math.cos(r.rotation.y);for(const{pivot:Ne,side:He}of q){const Ze=Ne.rotation.z<-.29,j=He*(Ze?1.94:.61),De=Ze?-.32*Math.sin(le):1.3,fe=Z[Re++%Z.length];fe.x=r.position.x+j*he+De*Q,fe.z=r.position.z-j*Q+De*he,fe.dx=he*He*.38+Q*Ue*.12,fe.dz=-Q*He*.38+he*Ue*.12,fe.age=0}}let W=0;for(const Q of Z){if(Q.age>=1.2)continue;Q.age+=_e;const he=Math.min(1,Q.age/1.2);me.position.set(Q.x+Q.dx*he,e+.045,Q.z+Q.dz*he),me.scale.setScalar((.055+he*.72)*(1-he)),me.updateMatrix(),I.setMatrixAt(W++,me.matrix)}I.count=W,I.visible=W>0,W&&(I.instanceMatrix.needsUpdate=!0)}function be(){pe=D=!1,r.position.copy(o),r.rotation.y=a,Ue=Be=Me=le=ee=Xe=ge=0;for(const K of Z)K.age=2;I.count=0,I.visible=!1,t.removeAttribute("data-riding"),de("")}function Ge(){if(!pe||!M())return!1;const K=Math.sin(a),_e=Math.cos(a);for(let W=0;W<=8;W++){const Q=o.x-W*.45*K,he=o.z-W*.45*_e;if(Se(Q,he,a))return be(),r.position.set(Q,e,he),pe=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",be,{signal:$}),{control:Ke,canBoard:V,disembark:Fe,reset:be,available:M,relaunch:Ge,blocks:(K,_e,W=e,Q=1.62)=>!pe&&W+Q>e-.49&&W<e+.58&&ve(K,_e),isAboard:()=>pe,setSparkBoost(K){Be=K},snapshot:()=>({aboard:pe,position:r.position.clone(),heading:r.rotation.y,speed:Ue,stroke:le,effort:Me,steer:ee,sparkBoost:Be,underwater:b,flying:Oe}),restore(K){for(const _e of Z)_e.age=2;I.count=0,I.visible=!1,Xe=ge=0,r.position.copy(K.position),r.rotation.y=K.heading,t.toggleAttribute("data-riding",K.aboard),{aboard:pe,speed:Ue,stroke:le,effort:Me,steer:ee,sparkBoost:Be=0,underwater:b=!1,flying:Oe=!1}=K},state:()=>({aboard:pe,position:r.position.toArray(),heading:r.rotation.y}),update(K,_e=!1){t.hasAttribute("data-riding")!==pe&&t.toggleAttribute("data-riding",pe),M()?de(pe?Xe?"S:Back into open water":ge?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(_e||t.clientWidth<410?"":"|Tab:Chat"):D?"E:Board rowboat":""):de(""),r.position.y=e+.025*Math.sin(K*1.35),r.rotation.x=.017*Math.sin(K*1.1+.4),r.rotation.z=.024*Math.sin(K*1.48)-(pe?ee*Me*.022:0);for(const{pivot:W,side:Q}of q)if(pe){const he=le+(Q*ee>0?Math.PI:0);W.position.set(Q*.766,.47,.09),W.rotation.y=(Q<0?Math.PI:0)+Q*Math.sin(he)*Me*.58,W.rotation.z=-.14-Math.cos(he)*Me*.3}else W.position.set(Q*.415,.378,.61),W.rotation.y=Math.PI/2,W.rotation.z=0;ze(K)},dispose(){X.abort(),t.removeAttribute("data-riding"),s.remove(r,I),ae.dispose(),U.dispose(),I.dispose(),p.dispose(),Y.remove(),E.dispose();for(const K of A)K.dispose();k.dispose(),H.dispose();for(const K of P)K.dispose()}}}const LM=`
  attribute vec4 root;
  attribute vec4 tilt;
  uniform float time;
  varying vec3 tint;
  varying vec2 petal;
  void main() {
    float h = position.y;
    float sway = sin(dot(root.xz,vec2(.93,.56)) - time*1.83)
        + .43*sin(dot(root.xz,vec2(-1.4,2.8)) - time*2.33);
    vec3 world = root.xyz;
    world.xz += root.w * h * (tilt.xy + vec2(.12,.035) * sway);
    world.y += root.w * h;
    vec3 right = vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
    if (position.z == 0.) {
      petal = vec2(0.);
      world += right * position.x * .005;
      tint = mix(vec3(.031,.069,.016),vec3(.12,.26,.025),h);
    } else {
      petal = position.xz;
      vec3 front = vec3(-right.z,0.,right.x);
      world += tilt.z * (right*petal.x + front*petal.y*.84);
      world.y -= tilt.z * .42 * petal.y;
      tint = tilt.w < .42 ? vec3(1.,.92,.76) : tilt.w < .83 ? vec3(1.,.65,.068) : vec3(1.,.225,.065);
    }
    gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
  }
`,IM=`
  varying vec3 tint;
  varying vec2 petal;
  void main() {
    vec3 paint = tint;
    float d = length(petal);
    if (d > 0.) {
      float edge = .78 + .19*cos(atan(petal.y,petal.x)*7.);
      if (d > edge) discard;
      paint = mix(vec3(.95,.32,.012),paint,smoothstep(.19,.31,d));
    }
    gl_FragColor = vec4(paint,1.);
    #include <colorspace_fragment>
  }
`;function DM(s,e){const t={value:0},n=new Fn({vertexShader:LM,fragmentShader:IM,side:Ti,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let u=0;u<155;u++){const f=2.4+r()*27,h=r()*2*Math.PI,m=Math.cos(h)*f,x=Math.sin(h)*f,_=r(),g=2+Math.floor(r()*6);for(let p=0;p<g;p++){const S=m+r()-.5,y=x+r()-.5,v=e(S,y);v<-.15||Math.hypot(e(S+.2,y)-v,e(S,y+.2)-v)>.095||o.push(S,v-.06,y,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?_:r())}}const a=new wx;a.setAttribute("position",new jt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new Ux(new Float32Array(o),8);a.setAttribute("root",new Fr(c,4,0)),a.setAttribute("tilt",new Fr(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new ns(new O,35);const l=new lt(a,n);return l.name="Wildflowers",s.add(l),{update(u){t.value=u},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const el=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],NM=`
  {
    vec3 d = normalize(p - cameraPosition);
    float h = max(.0,d.y);
    float disk = length(d - vec3(-.431,.267,-.862));
    float air = smoothstep(.0,.78,h);
    float west = exp(-1.6*disk);
    float light = dot(gl_FragColor.rgb,vec3(.21,.72,.07));
    vec3 apricot = mix(vec3(.99,.40,.20),vec3(.17,.045,.20),air);
    apricot = mix(apricot,vec3(.038,.046,.22),smoothstep(.25,1.,h));
    apricot += west * vec3(1.,.58,.16) * (1.-air);
    apricot = mix(apricot,mix(vec3(.26,.057,.14),vec3(1.,.59,.32),rim),cover*.83);
    apricot += vec3(1.,.61,.18)*exp(-9.*disk);
    apricot = mix(apricot,vec3(1.,.95,.70),1.-smoothstep(.035,.038,disk));
    vec3 pearl = mix(vec3(.60,.74,.74),vec3(.23,.36,.49),air);
    pearl += vec3(.18,.17,.15)*(light-.60)*smoothstep(.03,.4,h);
    pearl += vec3(.24,.20,.13)*exp(-5.*disk);
    vec3 night = mix(vec3(.028,.063,.17),vec3(.003,.004,.032),smoothstep(.03,.58,h));
    // Direction-space curtains, without a seam when turning through north.
    if (summerSky.w > .001) {
      float roll = sin(7.*d.x+3.*d.z+.26*time)*.081 + sin(13.*d.z+time*.12)*.032;
      float bands = fbm(vec2(d.x*5.+time*.09,d.z*6.));
      float folds = noise2d(d.xz*145.+time*.48);
      float y = h - .32 - roll - .32*(bands-.5);
      float ribbon = smoothstep(-.032,.052,y)*exp(-7.*max(.0,y));
      night += mix(vec3(.037,.67,.35),vec3(.42,.058,.66),smoothstep(.0,.23,y))
               * ribbon*(.33+.58*folds)*smoothstep(.20,.61,bands);
      vec2 uvStar = d.xz*320./(1.+h);
      vec2 cellStar = floor(uvStar);
      float lampStar = noise2d(cellStar+.5);
      vec2 localStar = fract(uvStar)-.5;
      float star = 1.-smoothstep(.01,.11+min(.21,fwidth(uvStar.x)),length(localStar));
      night += vec3(.70,.87,1.)*star*smoothstep(.974,1.,lampStar)*smoothstep(.09,.45,h);
      night = mix(night,vec3(.026,.049,.11),cover*.40);
      night += vec3(.21,.40,.74)*exp(-13.*disk);
      night = mix(night,vec3(.68,.89,1.),1.-smoothstep(.028,.03,disk));
    }
    gl_FragColor.rgb = summerSky.x*gl_FragColor.rgb + summerSky.y*apricot
                     + summerSky.z*pearl + summerSky.w*night;
  }
`,UM=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function FM(s,e){const t=e.parentElement,n=new AbortController,i=new Yt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,u=0,f=!0;function h(C,w,E){const P=s.getObjectByName(C);if(!(P instanceof lt)||r.has(P))return;const R=P.material;if(!(R instanceof Fn))return;const A=R.fragmentShader,z="#include <colorspace_fragment>";if(!A.includes(E)||!A.includes(z))return;R.uniforms.summerSky={value:i};const N=`uniform vec4 summerSky;
`+A.replace(z,w+`
`+z);R.fragmentShader=N,R.needsUpdate=!0,r.set(P,()=>{R.fragmentShader===N&&(R.fragmentShader=A,delete R.uniforms.summerSky,R.needsUpdate=!0)})}function m(){for(const[C,w]of r)C.parent||(w(),r.delete(C));h("Clouds",NM,"float cover = smoothstep"),h("High country",UM,"vec3 mist = mix"),h("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),f=!1,c=-1}function x(){const C=s.getObjectByName("Valley"),w=C?.children.find(R=>R instanceof zr),E=C?.children.find(R=>R instanceof $a);if(!(w instanceof zr&&E instanceof $a))return;const P={lamp:w.color.clone(),power:w.intensity,high:E.color.clone(),low:E.groundColor.clone(),fill:E.intensity};return{group:C,apply(R){const A=el[R],z=A.id==="day"?P:A;w.color.set(z.lamp),w.intensity=z.power,E.color.set(z.high),E.groundColor.set(z.low),E.intensity=z.fill}}}let _,g,p;function S(C){if(f&&(m(),_?.group?.parent||(_=x())),s.fog instanceof xr&&s.fog.name!=="Water"&&s.fog!==g&&(g=s.fog,p={fog:g.color.clone(),near:g.near,far:g.far},c=-1),c===C)return;const w=el[C];_?.apply(C);const E=w.id==="day"?p:w;g&&E&&(g.color.set(E.fog),g.near=E.near,g.far=E.far);const P=s.getObjectByName("Lake");if(P instanceof lt&&P.material instanceof Fn){const R=P.material.uniforms;R.glitterTint?.value.set(w.glitter),R.lakeTint?.value.set(w.water)}i.set(0,0,0,0).setComponent(C,1),c=C}function y(){}const v=C=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(C.child.name)&&(f=!0)};return s.addEventListener("childadded",v),s.addEventListener("childremoved",v),window.addEventListener("blur",y,{signal:n.signal}),window.addEventListener("summer:walk",C=>{const{code:w,down:E,captured:P}=C.detail??{};if(P===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(C,w){o=C;const E=Math.max(0,el.findIndex(P=>P.id===w));(E!==a||E===l||performance.now()>u)&&(l=-1),a=E,S(l>=0?l:a)},state:()=>el[a].id,dispose(){n.abort(),s.removeEventListener("childadded",v),s.removeEventListener("childremoved",v),c>0&&S(0);for(const C of r.values())C();r.clear()}}}const{sin:Hu,cos:kM,PI:Vu,hypot:zM}=Math,Xp=30;function OM(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=qp(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=qp(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function qp(s,e,t,n){const i=new tt;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((ae,U)=>new O(ae,Xp,30-U*21)),o=r.length-1,a=new On({color:6903148,flatShading:!0}),c=new On({color:8761973,flatShading:!0}),l=new Tn({color:16764248}),u=new Tn({color:16775900}),f=new Tn({color:5893628}),h=new Qa(1),m=new Io(1,.018,5,40),x=new Gi(1,1.04,.42,12),_=new Gi(1,.5,2.6,12),g=new tt,p=[4.9,4.8,4.45,4,3.7,3.35];for(const[ae,U]of r.entries()){const I=new tt,Z=p[ae];I.position.copy(U);const me=new lt(_,a),Re=new lt(x,c);Re.position.y=-.21,Re.scale.set(Z,1,Z),me.position.y=-1.72,me.scale.set(Z*1.04,1,Z*1.04);const we=new lt(m,ae===o?l:u);we.scale.setScalar(Z*.89),we.rotation.x=Vu/2,I.add(me,Re,we);for(let je=0;je<8;je++){const ze=je*Vu/4,be=new lt(h,je%4===0?f:a);be.position.set(kM(ze)*Z*.45,-2.5,Hu(ze)*Z*.45),be.scale.set(1.24,2+.8*Hu(ae*19+je*4),1.24),I.add(be)}i.add(I)}const S=new lt(h,l),y=new lt(m,u);S.scale.set(.48,.95,.48),y.scale.setScalar(1.08),g.add(S,y);const v=new lt(m,f);v.rotation.x=Vu/2;const C=new lt(new Gi(.044,.024,1,6),f),w=new O(0,1,0),E=new O;i.add(g,v,C),s.add(i);const P=t.parentElement,R=document.createElement("div");R.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",P.append(R);const A=new AbortController,z={signal:A.signal};let N="available",k=!1,H=0,q=0,X,$=0,Y=!1,oe=0,de=!1;const pe="summer.swing.relay.v1";try{oe=Number(Xo.getItem(pe))||0}catch{}const Ue=r[0].clone(),Be=Ue.clone(),le=Ue.clone();let Me=0,ee=0,re=0,b=0,Oe=1;const D=()=>n.riding()||P.hasAttribute("data-rowing")||P.hasAttribute("data-hand")||P.hasAttribute("data-direction"),Xe=ae=>ae.toFixed(2)+"s";function ge(){if(X){const ae=n.snapshot();n.restore({...X,nativeCapture:ae.nativeCapture,keys:[],playing:ae.playing}),X=void 0}N="available",Y=!1,P.removeAttribute("data-swing"),C.visible=!1}function M(){if(N=H===o?"finished":"ready",$=0,H===o){if(de=!oe||q<oe,de){oe=q;try{Xo.setItem(pe,String(oe))}catch{}}return}Be.copy(Ue),le.subVectors(r[H+1],Be),Oe=le.length()/21.5,le.normalize(),g.position.copy(Be).addScaledVector(le,9*Oe),g.position.y+=7+1.25,v.position.copy(r[H+1]),v.position.y+=.1}function V(){X??=n.snapshot(),H=0,q=0,Y=!1,Ue.copy(r[0]),P.setAttribute("data-swing",""),M();const ae=n.snapshot(),U=Math.atan2(-le.x,-le.z);n.restore({...ae,yaw:U,targetYaw:U,pitch:-.12,targetPitch:-.12})}function ve(ae,U){if(ae==="KeyQ"&&!U){Y=!1;return}if(!(!U||!n.captured()&&!k||D())){if(ae==="KeyR"&&X){V();return}ae!=="KeyQ"||Y||(N==="available"&&V(),Y=!0,N==="ready"&&(N="tethered",Me=ee=b=$=0,re=7))}}window.addEventListener("summer:walk",ae=>{const U=ae.detail;U?.captured===!1&&(Y=!1),U?.code==="KeyB"&&U.down&&!k&&ge(),U?.code&&ve(U.code,U.down)},z),window.addEventListener("keydown",ae=>{!ae.repeat&&!ae.isComposing&&!ae.ctrlKey&&!ae.metaKey&&!ae.altKey&&!ae.defaultPrevented&&!(ae.target instanceof HTMLElement&&ae.target.matches("input,textarea,[contenteditable=true]"))&&ve(ae.code,!0)},z),window.addEventListener("keyup",ae=>ve(ae.code,!1),z),window.addEventListener("blur",()=>{Y=!1},z),window.addEventListener("summer:restart",()=>{X=void 0,ge(),k&&V()},z);function ce(ae){if($+=ae,N==="missed"){$>.53&&(Ue.copy(r[H]),M());return}if(N!=="tethered"&&N!=="coasting")return;N==="tethered"&&!Y&&(N="coasting",b+=4.6,re+=1.2);const U=9-Me,I=7-ee,Z=zM(U,I)||.001,me=(U*re+I*b)/Z,Re=N==="tethered"&&Z>9.4?Math.max(0,65*(Z-9.4)-5*me):0;re+=ae*Re*U/Z,b+=ae*(Re*I/Z-16),Me+=re*ae;const we=ee;ee+=b*ae,Ue.copy(Be).addScaledVector(le,Me*Oe),Ue.y+=ee,N==="coasting"&&we>=0&&ee<=0&&Math.abs(21.5-Me)*Oe<p[H+1]*.92?(Ue.y=Xp,H++,M()):(ee<-7||$>3.35||Me>27)&&(N="missed",$=0)}function Fe(ae,U){k!==U&&(k=U,ge(),U&&!D()&&V()),X&&D()&&ge();const I=k||n.captured();if(!!X&&I){N!=="finished"&&(H>0||N!=="ready")&&(q+=ae);const je=Math.ceil(ae*120);for(let ze=0;ze<je;ze++)ce(ae/je)}if(X){const je=n.snapshot();n.restore({...je,position:Ue.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const me=N==="tethered"&&$>=1.09&&$<1.87;if(S.rotation.y+=ae*2,g.visible=v.visible=!!X&&N!=="finished",v.scale.setScalar((p[H+1]??1)*(.62+.06*Hu(6*$))),C.visible=N==="tethered",C.visible&&(E.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),C.position.lerpVectors(E,g.position,.5),E.subVectors(g.position,E),C.scale.y=E.length(),C.quaternion.setFromUnitVectors(w,E.normalize()),C.material=me?l:f),R.hidden=!I||D(),R.hidden)return;const Re=N==="available"?"Hold Q to swing across the sky islands":N==="finished"?(de?"Personal best  ":"Finished  ")+Xe(q)+"   ·   R to retry":N==="missed"?"Missed   ·   Back to the last island":N==="tethered"?me?"Release Q now":$<1.09?"Hold Q…":"Too late":N==="coasting"?"Coasting":"Hold Q to swing";R.style.color=me?"#ffe388":"#fff";const we=X&&N!=="finished"?H+" / "+o+"   ·   "+Re+"   ·   "+Xe(q):Re;R.textContent!==we&&(R.textContent=we)}function Se(){if(X)return{home:X,phase:N,index:H,elapsed:q,age:$,record:de,horizontal:Me,vertical:ee,vx:re,vy:b,start:Be.clone(),position:Ue.clone()}}function Ke(ae){X=ae.home,H=ae.index,H<o&&(Ue.copy(ae.start),M()),Ue.copy(ae.position),{phase:N,elapsed:q,age:$,record:de,horizontal:Me,vertical:ee,vx:re,vy:b}=ae,Y=!1,P.setAttribute("data-swing",""),Fe(0,!1)}return{save:Se,resume:Ke,state:()=>({phase:N,index:H,total:o,elapsed:q,best:oe}),update:Fe,dispose(){A.abort(),ge(),R.remove(),i.removeFromParent();for(const ae of[a,c,l,u,f,h,m,x,_,C.geometry])ae.dispose()}}}const nn="#613925",ki="#ac6739",fr="#356564",vs="#efc58b",Ei="#84786c",Ji="#ffebc4",Ir="#4d4745",yh="#b54f32",em=["",nn,ki,fr,vs,Ei,Ji,Ir,yh];function Ca(...s){return[new xt,...s.map((e,t)=>{const n=new xt(em[t+1]),i=new xt(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const Gu={cottage:Ca(nn,ki,fr,vs,Ei,Ji,Ir,yh),brick:Ca("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:Ca("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:Ca("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:Ca("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},BM=new js,{sin:xi,cos:Dr,atan2:fl,hypot:Yp}=Math,Ar=fl(1.84,2.7),xs=.72,No=.35,Oi=s=>.86*(1-s*s/25),tm=.712,Ao=1.968,_h=new WeakMap;function HM(s,e,t){const n=_h.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*xi(n.age*11)+.07*xi(n.age*19);else if(!n.phase)return;const o=xi(s.rotation.y),a=Dr(s.rotation.y),c=i*a-r*o,l=i*o+r*a-Ao,u=c*c+l*l,f=e.y-s.position.y,h=f>-.1&&f<4&&u<(n.open?2.35**2:1.9**2);h&&!n.phase&&(n.swing=l<0?-1:1),n.open=h;const m=ti.clamp(n.phase+t*(h?4:-2.1),0,1);if(n.phase===m)return;n.phase=m;const x=n.swing*Math.PI*.5*m*m*(3-2*m);return n.leaves[0].rotation.y=x,n.leaves[1].rotation.y=-x,!0}function VM(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??No,u=l+o+.13;function f(g,p){const S=Math.max(0,g),y=Math.max(0,p);return S===0&&y===0||S*S+y*y<n*n}if(s==="tower"){if(l>9.42)return!1;const g=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(g+n)**2||l<.19&&f(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,Oi(t))+1.19)return!1;if(f(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const g=Math.max(0,Oi(t));return u<g-.39?!1:r!==void 0&&l<g-.06&&u>g-.02&&f(a-1.36,c-5)?!0:f(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&u>3.28&&f(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(u>2.72&&f(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||u>4.62-.68*Math.min(3.18,a+n)&&f(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(f(Math.abs(a-2.59)-.17,c-2.18)||f(a-2.7,Math.abs(t+2.03)-.17)||f(Math.max(xs-a,a-2.7),Math.abs(t-2.03)-.17)||u>2.55&&f(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&f(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&f(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const h=i&&_h.get(i);if(!h||l>=2.55)return!1;const m=h.leaves[0].rotation.y,x=tm-a,_=t-Ao;return f(Math.abs(x*Dr(m)-_*xi(m)-.354)-.35,Math.abs(x*xi(m)+_*Dr(m))-.061)}function GM(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,Oi(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return No;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(No+n)*(3.14-t)/.98-n}}function nm(s,e="cottage",t,n=new On({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(Gu,e)?Gu[e]:Gu.cottage;return CM(n,e,t,i),n}function WM(s,e,t){const n=s.children.find(i=>i instanceof lt&&i.geometry.hasAttribute("finishStyle"));n instanceof lt&&n.material instanceof On&&nm(s.name,e,t,n.material)}function XM(s,e,t,n,i=0,r=0){const o=new tt;o.name=s;const a=e||yh,c=nm(s,t,n);s==="house"&&(c.shadowSide=_s);const l=new On({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),u=[],f=[],h=[],m=[],x=new O,_=new xt,g=new O,p=new ts;function S(N,k,H,q,X,$=1,Y=1,oe=1,de=0,pe=0,Ue=1,Be=!1){_.set(k).multiplyScalar(Ue);const le=N.attributes.position,Me=s==="bridge"&&k===e,ee=Be?4:[nn,ki,fr,vs].includes(k)||Me?3:k===Ji?2:k===Ei||k===Ir?1:k==="#98472d"?5:0,re=Me||Be&&e?0:Math.max(0,em.indexOf(k)),b=$>=Y&&$>=oe?0:Y>=oe?1:2,Oe=N instanceof Gi?N.parameters:void 0,D=Oe?Math.PI*(Oe.radiusTop+Oe.radiusBottom):0;p.set(0,pe,de,"YZX");const Xe=new ws().setFromEuler(p);for(let ge=0;ge<(N.index?.count??le.count);ge++){const M=N.index?.getX(ge)??ge;x.fromBufferAttribute(le,M),x.set(x.x*$,x.y*Y,x.z*oe),g.fromBufferAttribute(N.attributes.normal,M);const V=ee===3&&!Oe;if(V){const Fe=g.x?0:g.y?1:2,Se=Fe===b?(b+1)%3:b,Ke=x.getComponent(Se),ae=x.getComponent(3-Fe-Se);h.push(Ke+H*.71+X,ae+q*.37+H-X*.23,0)}const ve=Be&&de&&g.y;if(x.applyQuaternion(Xe),!V)if(Oe&&Math.abs(g.y)<.9999)h.push(N.attributes.uv.getX(M),x.y+q,D);else if(ve){const Fe=Math.abs(x.x+H)*Dr(Ar)+(4.9-x.y-q)*xi(Ar);h.push(x.z+X,-Fe*.325/.34,0)}else{g.applyQuaternion(Xe);const Fe=Math.abs(g.y)>.65,Se=Fe||Math.abs(g.z)>Math.abs(g.x)?x.x+H:x.z+X;h.push(Se,Fe?x.z+X:x.y+q,0)}m.push(ee,re),u.push(x.x+H,x.y+q,x.z+X);let ce=1;if(s==="house"){const Fe=x.y+q;if(ee===2&&(ce-=.2*Math.max(0,1-Math.abs(Fe-2.91)*1.7)),Fe<=.38&&ee>0&&ee<4){const Se=Math.max(Math.abs(x.x+H)/2.57,Math.abs(x.z+X)/1.98);ce-=.23*Math.min(1,Math.max(0,Se-.5)*2)}}f.push(_.r*ce,_.g*ce,_.b*ce)}}function y(N,k,H,q,X,$,Y,oe=0,de=0,pe=1,Ue=!1){S(BM,N,k,H,q,X,$,Y,oe,de,pe,Ue)}function v(N,k=c){const H=new sn;H.setAttribute("position",new jt(u,3)),H.setAttribute("color",new jt(f,3)),k===c&&(H.setAttribute("finishUv",new jt(h,3)),H.setAttribute("finishStyle",new jt(m,2))),H.computeVertexNormals(),H.computeBoundingBox();const q=new lt(H,k);return H.boundingBox.getCenter(q.position),H.center(),q.name=N,q.castShadow=q.receiveShadow=k===c,o.add(q),u.length=f.length=0,h.length=m.length=0,q}if(s==="bridge"){const N=Math.max(.32,i+.22);for(const k of[-5,5])y(Ei,0,.025-N/2,k,2.96,N,.78);v("Stone abutments");for(const k of[-1.13,1.13])for(let H=-5;H<5;H++){const q=Oi(H+1)-Oi(H);y(nn,k,Oi(H+.5)-.18,H+.5,Yp(1,q)+.04,.34,.23,fl(q,1),-Math.PI/2)}v("Arched supports");for(let k=0;k<4;k++){for(let H=0;H<8;H++){const q=-5+(k*8+H+.5)*10/32;y(e||ki,0,Oi(q)+.05,q,.304,.12,2.72,fl(-1.72*q,25),-Math.PI/2,.95+.11*xi(H*8))}v("Deck "+(k+1))}for(const k of[-1.22,1.22]){for(let H=-5;H<=5;H+=2){if(y(nn,k,Oi(H)+.51,H,.15,1.18,.15),y(vs,k,Oi(H)+1.1,H,.2,.07,.2),H===5)continue;const q=Oi(H+2)-Oi(H);for(const X of[.47,.96])y(ki,k,Oi(H)+q*.5+X,H+1,Yp(2,q),.1,.12,fl(q,2),-Math.PI/2)}v("Handrail")}return o}if(s==="tower"){let N=function(H,q,X,$,Y,oe=!1){S(new Gi(Math.max(.01,$),X,Y,16,1,!1,Math.PI),H,0,q,0,1,1,1,0,0,1,oe)};const k=Math.max(1,i+.95);N(Ei,.7-k/2,2.45,2.12,k),N(Ir,.7,2.16,2.16,.18),v("Stone footing"),N(Ji,2.05,2.05,1.85,2.6),y(nn,0,1.25,2,.99,2.2,.24),y(fr,0,1.19,2.14,.8,2,.07),y(Ei,0,.17-k/2,2.28,1.3,k,.65),v("Gate"),N(Ei,3.32,1.98,1.98,.23),N(Ji,4.58,1.85,1.8,2.4),N(nn,5.76,1.9,2.25,.42),v("Keep");for(let H=0;H<8;H++){const q=H*Math.PI/4;y(nn,1.82*xi(q),4.65,1.82*Dr(q),.62,1.36,.15,0,q)}v("Window recesses");for(let H=0;H<8;H++){const q=H*Math.PI/4;y(vs,1.91*xi(q),4.65,1.91*Dr(q),.36,1.11,.04,0,q)}v("Lanterns",l);for(let H=0;H<7;H++)N(a,6+H*.42,2.51-H*.34,1.98-H*.34,.48,!0);return N(vs,9,.15,.01,.8),v("Spire"),o}const C=Math.max(i,r,.15)+.35;y(Ei,0,(.29-C)/2,0,5.52,C+.29,4.3);for(let N=0;N<3;N++){const k=(N+1)*(No+r)/3-r;y(Ei,0,(k-C)/2,2.975-N*.33,1.9,C+k,.34)}v("Stone footing");for(let N=0;N<16;N++){const k=(7*N%13-6)*.24;for(const[H,q]of[[-2.625,k],[k,2.625]])y(ki,(H+q)/2,No-.035,(N-7.5)*.27,q-H-.004,.07,.266,0,0,.84+.12*xi(N*9+H))}v("Floorboards");for(const N of[-1,1]){let k=function(X,$,Y,oe){y(Ji,(X+$)/2,(oe+Y)/2,N*1.98,$-X,oe-Y,.24)};const H=N>0?[[-2.7,-xs],[xs,2.7]]:[[-2.7,2.7]];for(const[X,$]of H)k(X,$,No,1.15),k(X,$,2.23,2.92);for(const[X,$]of[[-2.7,-2.18],[-1.18,-xs],[xs,1.18],[2.18,2.7]])k(X,$,1.15,2.23);N>0?k(-xs,xs,2.55,2.92):k(-xs,xs,1.15,2.23);const q=N*2.56;y(Ji,q,.75,0,.28,.8,3.72),y(Ji,q,2.575,0,.28,.69,3.72),y(Ji,q,1.69,-1.055,.28,1.08,1.61),y(Ji,q,1.69,1.305,.28,1.08,1.11)}const w=new wl;w.moveTo(-2.7,0),w.lineTo(2.7,0),w.lineTo(0,1.84),w.closePath(),S(new Ja(w,{depth:4.2,bevelEnabled:!1}),Ji,0,2.91,-2.1),v("Lime plaster"),y(ki,0,2.895,0,5.24,.08,4.04);for(const N of[-1,1]){for(const k of[-2.65,-.79,.79,2.65])y(nn,k,1.64,N*2.12,.14,2.64,.14);for(const k of[.36,2.88]){if(N>0&&k<1)for(const H of[-1,1])y(nn,H*1.77,k,2.12,2.1,.18,.17);else y(nn,0,k,N*2.12,5.65,.18,.17);y(nn,N*2.68,k,0,.16,.18,4.3)}y(nn,N*1.39,3.44,2.13,1.56,.13,.13,-N*.72),y(nn,N*.56,3.56,2.13,.11,1.35,.14)}for(const N of[-1.78,-.64,.64,1.78])y(nn,0,2.8,N,5.18,.15,.15);v("Oak frame"),y(nn,0,2.63,2.04,1.78,.16,.39);for(const N of[-1,1])y(nn,N*.79,1.45,1.965,.14,2.2,.3);y(ki,0,2.72,2.42,1.82,.11,.83),y(nn,0,2.68,2.81,1.9,.13,.08),y(ki,0,.36,2.025,1.45,.025,.44),v("Lintel and threshold");const E=[],P=xs/5;for(const N of[-1,1]){const k=N*tm;for(let q=0;q<5;q++)y(fr,N*(q+.5)*P,1.45,Ao,P,2.2,.07,0,0,.88+.05*q);for(const q of[-1,1]){const X=Ao+.045*q;for(const $ of[.49,1.2,2.39])y(fr,N*.358,$,X,.69,.095,.028);for(const $ of[.053,.66])y(fr,N*$,1.45,X,.066,2.16,.024);for(const $ of[.61,2.28]){y(Ir,N*.48,$,X+q*.02,.44,.045,.025);for(const Y of[.29,.59])y(vs,N*Y,$,X+q*.037,.023,.023,.012)}y(Ir,N*.114,1.376,X,.074,.21,.026),y(vs,N*.114,1.4,X+q*.045,.065,.065,.073)}const H=v("Painted door");H.geometry.translate(H.position.x-k,H.position.y,H.position.z-Ao),H.position.set(k,0,Ao),E.push(H)}for(const N of[-2.12,-.88])for(const k of[-1.78,-1.31])y(nn,N,.704,k,.083,.73,.083);y(nn,-1.5,.98,-1.54,1.36,.14,.54),y(ki,-1.5,1.087,-1.54,1.47,.08,.65),y("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let N=0;N<4;N++)y(N%2?"#638e89":"#a76a39",-1.54+N*.059,1.137,-1.55+.035*xi(N*2),.115,.003,.056,0,N*.76);for(const N of[-.24,.24])y(vs,-1.45+N,1.15,-1.51,.04,.04,.38,0,.09);for(let N=0;N<3;N++){const k=1.13+N*.065;y(["#4a725d","#96422a","#415677"][N],-1.97,k+.033,-1.57,.269,.065,.35,0,.12*N),y("#fee4a3",-1.97,k+.033,-1.57,.262,.044,.358,0,.12*N)}y(Ei,1.6,.405,-1.51,1.24,.11,.69),y("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const N of[1.1,2.1])y(Ei,N,.79,-1.54,.21,.71,.59);y(Ei,1.6,1.22,-1.54,1.22,.21,.6),y(nn,1.6,1.38,-1.51,1.24,.105,.7);for(const N of[-1,1])y(nn,1.6,.56,-1.48,.76,.1,.12,.12*N,.38*N);y("#98472d",0,.358,-.08,2.16,.013,1.78);for(const N of[-1,1]){y("#ecc389",0,.366,-.08+.79*N,2.04,.003,.038),y("#ecc389",.995*N,.366,-.08,.038,.003,1.56);for(let k=0;k<15;k++)y("#ddad7a",-.98+k*.14,.357,-.08+.922*N,.048,.009,.076);for(let k=-3;k<=3;k++)y("#e69957",k*.247,.366,-.08+.58*N,.11,.003,.11,0,.785)}for(let N=0;N<3;N++){const k=.62-.17*N;y(["#ebba70","#69423b","#317674"][N],0,.367+N*.002,-.08,k,.002,k,0,.785)}v("Map table, kilim and fireplace");const R=new bl(1,1,6);for(let N=0;N<5;N++){const k=.19+Math.sin((N+1)*.51)*.27;S(R,N%2?"#ffac36":"#ffce59",1.34+N*.13,.57+k/2,-1.53,.099,k,.123,.2*xi(N))}const A=v("Glowing coals",l);A.geometry.translate(0,A.position.y-.57,0),A.position.y=.57,_h.set(o,{leaves:E,phase:0,swing:1,open:!1,hearth:A,age:0});function z(N){function k(H,q,X){function $(Y,oe,de,pe,Ue,Be,le){H?y(Y,q*(2.56+pe),de,X+oe,le,Be,Ue):y(Y,X+oe,de,q*(1.98+pe),Ue,Be,le)}if(N){$("#aed6ce",0,1.69,0,.93,1,.018);return}for(const Y of[-1,1]){$(nn,Y*.49,1.69,0,.075,1.13,.34),$(nn,0,1.69+Y*.525,0,1.08,.08,.34),$(fr,Y*.675,1.69,.2,.29,1.05,.08);for(const oe of[1.38,2])$(nn,Y*.675,oe,.26,.295,.055,.04)}$(ki,0,1.1,.05,1.16,.1,.46),$(nn,0,1.69,0,.055,1,.09),$(nn,0,1.69,0,.94,.055,.09)}for(const H of[-1,1]){k(!0,H,.25);for(const q of[-1.68,1.68])k(!1,H,q)}}z(!1),y(nn,0,3.56,2.16,.96,.9,.16),v("Shutters"),z(!0),v("Glazing",new On({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const N of[-.2,.2])for(const k of[-.19,.19])y(vs,N,3.56+k,2.25,.35,.33,.04);v("Hearth light",l);for(const N of[-1,1]){y(nn,N*1.54,3.7,0,3.8,.16,5.04,-N*Ar);for(const k of[-2.54,2.54])y(ki,N*1.54,3.7,k,3.88,.19,.1,-N*Ar)}v("Rafters");for(const N of[-1,1]){for(let k=0;k<11;k++){const H=(10.5-k)*.34,q=k%2*.5;for(let X=0;X<16+q;X++){const $=Math.max(0,X-q)*.314,Y=Math.min(16,X+1-q)*.314,oe=($+Y)*.5-2.512;y(a,N*H*Dr(Ar),4.9-H*xi(Ar),oe,.4,.085,Y-$-.004,-N*(Ar+.075),0,1+.17*xi(k*7.8+X*32.5+N),!0)}}v("Clay shingles")}return y(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),y(Ei,1.68,4.31,-.82,.56,1.97,.53),y(Ir,1.68,5.25,-.82,.7,.14,.69),y(nn,1.68,5.33,-.82,.43,.04,.41),v("Ridge and chimney"),o}function qM(s,e,t,n,i,r){return{update(o){},dispose(){}}}function YM(s){return{update(e,t=!1){},dispose(){}}}function jM(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new O,nearest:1/0})),i=new O,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),u=e.max.y-e.min.y;let f=3584;function h(m,x,_,g){m.lerpVectors(x,_,(g-x.y)/(_.y-x.y))}return s.traverseVisible(m=>{if(!f||!(m instanceof lt)||m instanceof Wi||m instanceof Za)return;const x=m.geometry,_=x.getAttribute("position");if(!_)return;const g=x.index,p=x.drawRange.start,S=Math.min(g?.count??_.count,p+x.drawRange.count),y=3*Math.max(1,Math.ceil((S-p)/(3*Math.min(f,768))));function v(C,w){C.fromBufferAttribute(_,g?g.getX(w):w).applyMatrix4(m.matrixWorld)}for(let C=p;C+2<S&&f>0;C+=y){f--,v(i,C),v(r,C+1),v(o,C+2);const w=Math.min(i.y,r.y,o.y),E=Math.max(i.y,r.y,o.y);for(let P=0;P<n.length;P++){const R=n[P],A=e.min.y+u*(P+.45)/n.length;if(!(A>=w&&A<E)||(i.y>A==r.y>A?(h(a,i,o,A),h(c,r,o,A)):(h(a,i,r,A),i.y>A==o.y>A?h(c,r,o,A):h(c,i,o,A)),a.distanceToSquared(c)<4e-4))continue;const z=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(z)&&(z<R.nearest&&(R.nearest=z,R.target.copy(l)),R.lines.length<48&&R.lines.push(a.clone(),c.clone()))}}}),n.filter(m=>m.lines.length)}function jp(s,e,t=()=>0,n=[],i=!0){const r=new tt;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new et},u={value:0},f={value:0},h=new AbortController,m={};function x(xe){typeof xe?.call=="boolean"&&(m.call=xe.call),typeof xe?.micMuted=="boolean"&&(m.micMuted=xe.micMuted),typeof xe?.speaking=="boolean"&&(m.speaking=xe.speaking)}x(window.__summerHints),window.addEventListener("summer:settings",xe=>{x(xe.detail)},{signal:h.signal});const _=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,g=new lt(new jo(1,40,26),new Fn({uniforms:{t:o,lid:a,eyes:l,smile:u,work:c},vertexShader:_,fragmentShader:`
      varying vec3 local, viewNormal;
      uniform float t, lid, smile, work;
      uniform vec2 eyes;
      void main() {
        vec3 n = normalize(local);
        float facing = max(0., normalize(viewNormal).z);
        float gleam = max(0., dot(n, normalize(vec3(-.32 + .1*sin(t),.6,1.))));
        vec3 body = mix(vec3(.54,.53,.51), vec3(1.,.982,.94), pow(facing,1.5));
        body += vec3(.03,.36,.9)*work*pow(1.-facing,1.8);
        body += .09*pow(gleam,8.) + .09*pow(1.-facing,4.);
        vec2 uv = vec2(atan(abs(n.x), n.z), asin(clamp(n.y,-1.,1.)));
        vec2 shift = eyes*vec2(.05,.035);
        shift.x *= n.x < 0. ? -1. : 1.;
        vec2 q = (uv-vec2(.4,.02)-shift)/vec2(.2,.28);
        q.x *= n.x < 0. ? -1. : 1.;
        float d = pow(pow(abs(q.x),2.6)+pow(abs(q.y),2.6),1./2.6);
        float aa = clamp(fwidth(d)*.62,.03,.35);
        float cover = 1.-smoothstep(1.-aa,1.+aa,d);
        float top = mix(-.92,1.22,lid) - .1*q.x*q.x;
        cover *= 1.-smoothstep(top-aa,top+aa,q.y);
        float low = -1.2 + smile*(1.25-.75*q.x*q.x);
        cover *= smoothstep(low-aa,low+aa,q.y);
        vec2 c = q - eyes*.28;
        float pool = 1.-smoothstep(0.,1.13,length((c+vec2(0.,.64))*vec2(.8,1.2)));
        vec3 eye = vec3(.012,.01,.009) + vec3(.36,.30,.23)*pool*pool;
        eye *= .25 + .75*smoothstep(.32,.55,length(c-vec2(0.,.12)));
        float glint = 1.-smoothstep(.29-aa,.29+aa,length((c-vec2(.36,.45))*vec2(1.,.85)));
        float fleck = 1.-smoothstep(.12-aa,.12+aa,length(c+vec2(.36,.27)));
        eye = mix(eye,vec3(1.),max(glint,fleck*.86));
        gl_FragColor = vec4(mix(body,eye,cover),1.);
        #include <colorspace_fragment>
      }
    `})),p=new lt(new Ys(2,2),new Fn({uniforms:{t:o,work:c,voice:f},vertexShader:_,transparent:!0,depthWrite:!1,blending:Ha,fragmentShader:`
      varying vec3 local, viewNormal;
      uniform float t, work, voice;
      void main() {
        vec2 p = local.xy;
        float r = length(p), a = atan(p.y,p.x);
        float rays = (.5+.5*sin(a*9.+t*.31))*(.5+.5*sin(a*14.-t*.23+1.7));
        float glow = .55*exp(-r*r*8.) + .45*exp(-r*r*23.) + .09*rays*exp(-r*3.);
        float fade = 1.-smoothstep(.79,1.,r);
        vec3 tint = mix(vec3(1.,.95,.86),vec3(.24,.58,1.),work);
        // Warm breath while speaking. Only committed changes cast blue light.
        glow += voice*.24*exp(-r*r*7.);
        gl_FragColor = vec4(tint*glow*(1.+work*(.9+.35*sin(5.*t))),fade);
      }
    `}));r.add(g,p),s.add(r);const S=new sn,y=new pn(new Float32Array(1024*3),3),v=new pn(new Float32Array(1024),1),C=new pn(new Float32Array(1024),1);S.setAttribute("opacityScale",C),S.setAttribute("position",y),S.setAttribute("power",v);const w=new rh(S,new Fn({transparent:!0,depthWrite:!1,vertexShader:`
      attribute float power, opacityScale;
      varying float intensity;
      void main() {
        intensity = opacityScale;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        gl_PointSize = clamp(190.*power/max(1.,gl_Position.w), 4., 112.);
      }
    `,fragmentShader:`
      varying float intensity;
      void main() {
        vec2 p = gl_PointCoord - .5;
        float d = dot(p,p);
        float hot = exp(-d * 70.);
        float a = (exp(-d*18.)*.60 + 1.-smoothstep(.016,.031,d))*intensity;
        gl_FragColor = vec4(mix(vec3(.03,.47,1.),vec3(.9,1.,1.),hot),min(1.,a));
      }
    `}));w.name="Summer • stardust",w.visible=!1,w.frustumCulled=!1,w.renderOrder=2,s.add(w);const E=new sh(new sn,new _l({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));E.name="Summer • survey",E.renderOrder=1,E.visible=!1,E.frustumCulled=!1,s.add(E);const P=new pn(new Float32Array(6*488),3);E.geometry.setAttribute("position",P);let R=0,A=0;function z(xe,Ce,it=1){R>=v.count||it<=0||Ce<=.001||(y.setXYZ(R,xe.x,xe.y,xe.z),v.setX(R,Ce),C.setX(R++,it))}function N(xe,Ce){A>=P.count||(P.setXYZ(A++,xe.x,xe.y,xe.z),P.setXYZ(A++,Ce.x,Ce.y,Ce.z))}const{clamp:k,smoothstep:H,damp:q}=ti,X=new O,$=new O,Y=new O,oe=new O,de=new O,pe=new O,Ue=new O,Be=new O,le=new O,Me=xe=>Math.max(-.75,t(xe.x,xe.z));let ee=!1,re=Number(i),b=0,Oe=0,D=0,Xe=0,ge=0,M=0,V=0,ve=0,ce=-10,Fe=0,Se=!1,Ke=!1;const ae=new O,U=new O,I=new O,Z=new O,me=new yt,Re=new yt;let we=-1/0;const je=new O,ze=new O;let be=!1,Ge=0;const K=[];let _e=[];const W=Array.from({length:28},()=>({at:new O,time:-1/0}));let Q=-1,he=!1,Ne=0,He=6,Ze=0,j=!1,De=0,fe=-10;const Pe=new O,Qe=new ws;let $e=!1;function ut(){if($e)return!1;$e=!0;try{const xe="summer-world-first-flight";if(localStorage.getItem(xe))return!1;localStorage.setItem(xe,"1")}catch{}return!0}const At=[];let $t=0,Pt=0,Et=0;const Nt=new Map;let yi=0,rn=0,yn;const An=new WeakMap,ni=[];let Ri=!1,Rn;window.addEventListener("summer:locomotion",xe=>{Ri=!!xe.detail?.riding},{signal:h.signal});const _n=new Ur,qn=new O,Cn=new O;let Ci=!0;const Vn=()=>{Ci=!0};s.addEventListener("childadded",Vn),s.addEventListener("childremoved",Vn),window.addEventListener("summer:terrain-ready",Vn,{signal:h.signal});function Gn(){if(Ci){Ci=!1,ni.length=0,Rn=void 0;for(const xe of n)ni.push(xe);for(const xe of s.children){if(xe.userData.summerPart==="boat"&&xe.name==="Rowboat"&&(Rn=xe),!xe.visible||typeof xe.userData.summerLevelId!="string")continue;let Ce=An.get(xe);Ce||(Ce=new Un().setFromObject(xe).expandByScalar(.42),An.set(xe,Ce)),Ce.isEmpty()||ni.push(Ce)}}}function Pi(xe){for(const Ce of ni){if(!Ce.containsPoint(xe))continue;const{min:it,max:rt}=Ce,ht=xe.x-it.x<rt.x-xe.x?it.x-.35:rt.x+.35,bt=xe.z-it.z<rt.z-xe.z?it.z-.35:rt.z+.35;Math.abs(xe.x-ht)<Math.abs(xe.z-bt)?xe.x=ht:xe.z=bt}xe.y=Math.max(xe.y,Me(xe)+.78)}function mn(xe){Pi(xe);const Ce=r.position;_n.direction.subVectors(xe,Ce).setY(0);const it=_n.direction.length();if(it<.001)return;_n.direction.divideScalar(it),_n.origin.copy(Ce);let rt=it;for(const ht of ni){if(ht.min.x>Ce.x+14||ht.max.x<Ce.x-14||ht.min.z>Ce.z+14||ht.max.z<Ce.z-14)continue;_n.origin.y=ht.max.y-.01;const bt=ht.containsPoint(_n.origin);if(!bt&&!_n.intersectBox(ht,qn))continue;const dt=bt?0:_n.origin.distanceTo(qn);dt>it||dt>14||bt&&Ce.y<ht.max.y||(xe.y=Math.max(xe.y,ht.max.y+.85),Ce.y<ht.max.y+.1&&(rt=Math.min(rt,Math.max(0,dt-.4))))}rt<it&&(xe.x=Ce.x+_n.direction.x*rt,xe.z=Ce.z+_n.direction.z*rt)}function Pn(){_n.origin.copy(Cn),_n.direction.subVectors(r.position,Cn);let xe=_n.direction.length();if(!(xe<1e-6)){_n.direction.divideScalar(xe);for(const Ce of ni){if(Ce.min.x>Cn.x+xe||Ce.max.x<Cn.x-xe||Ce.min.z>Cn.z+xe||Ce.max.z<Cn.z-xe||Ce.containsPoint(Cn)||!_n.intersectBox(Ce,qn))continue;const it=qn.distanceTo(Cn);if(!(it>xe)){xe=Math.max(0,it-.015),_n.at(xe,r.position);for(const rt of["x","y","z"])Math.min(Math.abs(qn[rt]-Ce.min[rt]),Math.abs(qn[rt]-Ce.max[rt]))<.001&&($[rt]=0)}}}}function is(){e.getWorldDirection(pe).setY(0).normalize(),Be.set(-pe.z,0,pe.x),X.copy(e.position).addScaledVector(pe,5).addScaledVector(Be,1.7),X.y=k(e.position.y-.37,Me(X)+1.25,Me(X)+2.8),Gn(),Pi(X),r.position.copy(X),U.copy(X),pe.subVectors(e.position,X),b=Math.atan2(pe.x,pe.z),ee=!0}function B(xe,Ce){ee||is(),Xe=0,$t=0,Pt=0,K.length=0,Y.copy(xe),Ce?oe.copy(Ce).multiplyScalar(.5).clampScalar(.25,20):(oe.set(1.6,1,1.6),Y.y+=oe.y),Ue.subVectors(e.position,Y).setY(0),Ue.length()<.3&&Ue.set(1,0,0),Ue.normalize(),Be.set(-Ue.z,0,Ue.x);const it=Be.dot(pe.subVectors(r.position,Y))>=0?1:-1,rt=Math.min(12,Math.max(oe.x,oe.z))+1.4;X.copy(Y).addScaledVector(Ue,.88*rt).addScaledVector(Be,.47*it*rt),X.y=Math.max(Me(X),Y.y-oe.y)+1.1+Math.min(oe.y*.6,1.5),Gn(),Pi(X);const ht=X.distanceTo(r.position);he=ht>4&&Nt.size===0&&ut(),be=ht>3&&Nt.size===0,Ge=0,he?(e.getWorldDirection(Z),le.copy(e.position).addScaledVector(Z,4.2),le.y=Math.max(le.y-.2,Me(le)+1.25),Pi(le)):be&&(le.lerpVectors(r.position,X,.52).addScaledVector(Be,it*Math.min(ht*.15,2.4)),le.y=Math.max(Me(le)+1.6,le.y+Math.min(2.9,.32*ht)))}function se(xe,Ce){ae.copy(xe),ve=Et+1.7}function J(){ve=0}function Ae(xe){ee||is(),!Se&&(X.copy(xe),Gn(),Pi(X),U.copy(X),Fe=Et+2)}function ue(xe,Ce){const it=e.position;if(Ri&&Rn?.visible){const dt=Rn.rotation.y;return X.copy(Rn.position),X.x+=1.31*Math.cos(dt)-.85*Math.sin(dt),X.z-=1.31*Math.sin(dt)+.85*Math.cos(dt),X.y+=1.52+.065*Math.sin(1.6*xe),6}const rt=Ce&&!Ke&&it.distanceToSquared(U)>625;if(Ke=Ce,(Et>=Fe||rt)&&(Fe=Et+.3,I.subVectors(it,U),rt||Math.abs(I.y)<1.65&&I.setY(0).lengthSq()<1.12)){e.getWorldDirection(Z).setY(0).normalize();const dt=Z.z*I.x-Z.x*I.z>0?1:-1;Be.set(-Z.z,0,Z.x),U.copy(it).addScaledVector(Z,rt?6:.9).addScaledVector(Be,dt*(rt?1.6:1.5)),U.y=k(it.y-.37,Me(U)+1.25,Me(U)+2.8),Pi(U),Fe=Et+1.3}const ht=.54-.4*Math.max(V,De);X.copy(U),X.x+=ht*(.52*Math.sin(.62*xe)+.18*Math.cos(1.22*xe)),X.z+=ht*.4*Math.sin(.88*xe),X.y+=.1*Math.sin(xe*1.6)+.11*V;const bt=2.4+1.35*V;return ti.lerp(bt,5.4,H(X.distanceTo(r.position),1.8,8))}function Je(xe){xe.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const Ce=new O;let it,rt=1/0;return xe.traverseVisible(ht=>{if(!(ht instanceof lt)||ht instanceof Wi||ht instanceof Za)return;const bt=ht.geometry;if(!bt.attributes.position||!bt.drawRange.count)return;bt.boundingSphere||bt.computeBoundingSphere();const dt=bt.boundingSphere;if(!dt)return;Ce.copy(dt.center).applyMatrix4(ht.matrixWorld);const Ut=Ce.distanceTo(e.position),gn=dt.radius*ht.matrixWorld.getMaxScaleOnAxis();if(Ut>80||gn<.01*Ut||gn>Math.min(12,.72*Ut)||(Ce.project(e),Math.abs(Ce.x)>1||Math.abs(Ce.y)>1||Math.abs(Ce.z)>1))return;const rs=Ce.x**2+Ce.y**2+.005*Ut;rs<rt&&(it=ht,rt=rs)}),it}function st(xe){if(!(!xe||xe===r||xe===E||xe===w)){if(xe.userData.summerPart==="game"){const Ce=Je(xe);if(!Ce)return;xe=Ce}An.delete(xe),Vn(),Nt.set(xe.userData.summerLevelId??xe.uuid,xe),rn=Math.min(.16,3/Nt.size)}}function ct(xe){for(let Ce=xe;Ce;Ce=Ce.parent){if(!Ce.visible)return!1;if(Ce===s)return!0}return!1}function pt(){const xe=yn?Y:r.position;let Ce=1/0,it="";for(const[bt,dt]of Nt){if(!ct(dt)){Nt.delete(bt);continue}const Ut=dt.getWorldPosition(de).distanceToSquared(xe);if(!Number.isFinite(Ut)){Nt.delete(bt);continue}if(Ut<Ce&&(Ce=Ut,it=bt),Nt.size>240)break}const rt=Nt.get(it);if(!rt)return;Nt.delete(it),rt.updateWorldMatrix(!0,!0);const ht=new Un().setFromObject(rt);if(!(ht.isEmpty()||!Number.isFinite(ht.getSize(de).lengthSq()))){yn=rt,me.copy(rt.matrixWorld),ve=0,B(ht.getCenter(de),ht.getSize(new O)),_e=Nt.size?[]:jM(rt,ht,e.position);for(const bt of _e)K.push(bt.target);if(!K.length){const dt=new Ur(e.position,new O().subVectors(Y,e.position).normalize()).intersectBox(ht,new O);K.push(dt??Y.clone())}we=Et,ge=Math.max(1.45,.15*K.length+.66)+k(r.position.distanceTo(X)*.035,0,.82),he&&(ge+=.86),Nt.size&&(X.copy(Y),X.y+=oe.y+1.7),Nt.size?Vt():$t=he?.64:Math.min(.34,r.position.distanceTo(X)*.04)}}const vt=new O;function Mt(xe){if(xe.updateWorldMatrix(!0,!1),!xe.matrixWorld.equals(me)&&!(Math.abs(me.determinant())<1e-9||!Number.isFinite(xe.matrixWorld.determinant()))){Re.copy(me).invert().premultiply(xe.matrixWorld),me.copy(xe.matrixWorld),vt.copy(Y),Y.applyMatrix4(Re),je.subVectors(Y,vt),X.add(je),le.add(je);for(const Ce of _e)for(const it of Ce.lines)it.applyMatrix4(Re);for(const Ce of K)Ce.applyMatrix4(Re);for(const Ce of At)Ce.sent>=we&&Ce.goal.applyMatrix4(Re)}}const gt=new O,Tt=new O;function zt(xe,Ce){return xe.copy(Ce).addScaledVector(pe.subVectors(e.position,Ce).normalize(),.018)}function on(){const xe=Xe/Math.max(.1,ge-.28);for(let Ce=0;Ce<_e.length;Ce++){const it=_e[Ce],rt=(xe-.58*Ce/_e.length)/.38;if(rt<0||rt>=1)continue;const ht=H(rt,0,.45),bt=H(rt,.55,1),dt=Math.sin(Math.PI*rt);for(let Ut=0;Ut<it.lines.length;Ut+=2){const gn=it.lines[Ut],rs=it.lines[Ut+1];zt(gt,gn),zt(Tt,rs),de.lerpVectors(gt,Tt,ht),N(gt.lerp(Tt,bt),de),Ut%4===0&&z(de,.52,dt)}z(zt(de,it.target),1.1,dt)}Xe>=$t&&!Nt.size&&Xe+.32<ge&&Vt()}function an(xe){if(xe&&(Q<0||Et-W[Q].time>.018)&&(Q=(Q+1)%W.length,W[Q].at.copy(r.position),W[Q].time=Et),Q<0)return;let Ce;for(let it=0;it<W.length;it++){const rt=W[(Q+W.length-it)%W.length],ht=1-(Et-rt.time)/.42;if(ht<=0)break;Ce&&Ce.distanceToSquared(rt.at)>.001&&(ht>.5&&N(rt.at,Ce),z(rt.at,.24+.58*ht,ht*ht*.85)),Ce=rt.at}}function Vt(){const xe=K[Pt%K.length]??Y;At.length>=16&&At.shift(),At.push({goal:xe.clone(),sent:Et}),Pt++,$t=Xe+(Pt<K.length?.16:.36)}function _t(){for(;At.length&&Et-At[0].sent>1.25;)At.shift();for(const{goal:xe,sent:Ce}of At){const it=Et-Ce,rt=Math.min(1,it/.35),ht=k((it-.35*.55)/(.35*1.2),0,1);if(ht<1){const dt=k(r.position.distanceTo(xe)*.28,.25,9);for(let Ut=0;Ut<=18;Ut++){const gn=ht+(rt-ht)*Ut/18;de.lerpVectors(r.position,xe,gn),de.y+=2*dt*gn*(1-gn),Ut&&N(gt,de),gt.copy(de),z(de,(.22+.61*(Ut/18)**5)*(1-ht),.7)}}const bt=(it-.28)/.9;if(!(bt<=0||bt>=1)){z(xe,2.8*(1-bt),1-H(bt,.18,.8));for(let dt=0;dt<12;dt++){const Ut=(.2+.75*bt)*(.6+.18*Math.sin(dt*13));de.copy(xe),de.x+=Ut*Math.sin(2.4*dt),de.z+=Ut*Math.cos(2.4*dt),de.y+=Ut*(.55+Math.sin(3.8*dt))-bt*bt*.35,z(de,.45,1-bt)}}}}const Ln=xe=>Math.atan2(Math.sin(xe),Math.cos(xe));let Kt=-10;window.addEventListener("summer:walk",xe=>{const Ce=xe.detail;if(Ce?.code!=="MouseLeft"||!Ce.down||!ee||!r.visible||Se||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(Z),I.subVectors(r.position,e.position);const it=Z.dot(I);it>0&&it<14&&I.lengthSq()-it*it<.31**2&&(Kt=fe=Et)},{signal:h.signal});function hi(xe,Ce,it){if(it&&!re){Nt.clear();return}if(ee||is(),Ce=k(Ce,0,.05),Xe+=Ce,Et+=Ce,it){Nt.clear(),re=Math.max(0,re-5*Ce),r.scale.setScalar(.225*re),r.visible=re>0,E.visible=w.visible=!1,Se&&U.copy(r.position),yn=void 0,Se=be=!1,ge=c.value=0,ce=-10,At.length=0,$.setScalar(0);for(const Ft of W)Ft.time=-1/0;return}if(yn&&!ct(yn)){yn=void 0,ge=0,K.length=0,_e.length=0,At.length=0,c.value=0;for(const Ft of W)Ft.time=-1/0;ce=-10,Se=be=!1,U.copy(r.position)}for(let Ft=0;Ft<4&&Nt.size&&Et>=yi;Ft++)pt(),yi=Math.max(yi,Et-Ce)+rn;const rt=Xe<ge;rt&&yn&&Mt(yn);const ht=!!m.call&&!!m.speaking,bt=!!m.call&&!m.micMuted;V=q(V,ht||bt?1:0,4,Ce),e.getWorldDirection(Z),I.subVectors(r.position,e.position);const dt=I.length(),Ut=!rt&&dt<14&&Z.dot(I)>.974*dt;Ut&&!j&&Et-fe>3&&(fe=Et),j=Ut,De=q(De,Ut?1:0,7,Ce),u.value=1-H(Et-fe,.08,1.16),f.value=q(f.value,ht?(.3+.5*Math.abs(Math.sin(xe*9.1)*Math.sin(xe*2.7+1)))*(.6+.4*Math.abs(Math.sin(xe*.9))):0,15,Ce),c.value=q(c.value,rt?1:0,6,Ce),Se&&!rt&&(ce=Et,ze.copy(r.position),U.copy(X).addScaledVector(Be,X.dot(Be)>Y.dot(Be)?.78:-.78),U.y=k(U.y,Me(U)+1.21,Me(U)+2.76),Fe=Et+2.2,yn=void 0,be=!1),Se=rt,re=Math.min(1,re+Ce*4),r.visible=!0;const gn=Et-ce,rs=gn<.64?Math.sin(gn*Math.PI/.32)*Math.exp(-3*gn):0,$s=Et-Kt,Or=!rt&&$s<.52?Math.sin($s*Math.PI/.52):0;Gn();let Br=rt?he?3.65:5.8:ue(xe,bt||ht);if(de.copy(X),be&&(Ge+=Ce,r.position.distanceTo(le)<.72||Ge>(he?.78:.34)?be=!1:(de.copy(le),Br=he?4.2:7)),rt&&!be&&!Nt.size){const Ft=Math.max(oe.x,oe.z);Ft>7?(de.set(Y.x+Math.cos(Xe*1.5)*Ft*.5,0,Y.z+Math.sin(Xe*1.5)*Ft*.5),de.y=Math.max(Me(de)+3.2+Ft*.07,Y.y+oe.y+.78)):(de.addScaledVector(Be,Math.min(1,Ft*.35)*Math.sin(Xe*1.5)),de.y+=.18*Math.sin(Xe*2.6))}if(de.y+=.055*Math.sin(xe*1.45)+.02*Math.sin(xe*2.7)+.28*rs+.42*Or,Cn.copy(r.position),mn(de),$.multiplyScalar(1-2*Br*Ce).addScaledVector(pe.subVectors(de,r.position),Br*Br*Ce),r.position.addScaledVector($,Ce),r.position.y=Math.max(r.position.y,Me(r.position)+.78),pe.subVectors(r.position,e.position),Math.abs(pe.y)<.7){const Ft=pe.setY(0).length();Ft<.66&&(Ft<.001&&pe.set(1,0,0),pe.normalize(),r.position.addScaledVector(pe,.66-Ft),$.addScaledVector(pe,-Math.min(0,$.dot(pe))))}Pn();const As=$.length();pe.subVectors(rt?Y:Et<ve?ae:e.position,r.position),Ut||rt||ht||bt||dt>8||As>1.5?Ne=0:Et>He&&(Ne=Math.sin(xe*1.9)>0?.88:-.91,Ze=Et+1.6+.4*Math.sin(xe),He=Et+7+2*Math.sin(.6*xe));const di=Math.atan2(pe.x,pe.z)+Ne*(1-H(Et-Ze,-.4,0)),pi=di+Ln(Math.atan2($.x,$.z)-di)*H(As,3,5),Li=Ln(pi-b)*(1-Math.exp(-7*Ce));b+=Li;const Hr=k(-Math.atan2(pe.y,Math.hypot(pe.x,pe.z)),-.65,.68);Oe=q(Oe,Hr*(1-H(As,1,7))+.34*H(As,1,12)+.03*Math.sin(xe*1.1)+.38*rs+.06*f.value,9,Ce),D=q(D,.045*Math.sin(xe*.9)+.14*V*Math.sin(.74*xe+1)-k(Li/Math.max(Ce,.001)*.05,-.3,.3),5,Ce),g.rotation.set(Oe,b,D,"YXZ"),Pe.copy(pe).normalize().applyQuaternion(Qe.copy(g.quaternion).invert()),l.value.x=q(l.value.x,k(Pe.x*1.7,-1,1),11,Ce),l.value.y=q(l.value.y,k(Pe.y*1.7,-1,1),11,Ce),p.quaternion.copy(e.quaternion);const Ks=.1*Or*Math.cos($s*Math.PI*4);r.scale.set(1-Ks*.5,1+Ks,1-Ks*.5).multiplyScalar(.262*.86*re*(1+.012*Math.sin(2.3*xe))),p.scale.setScalar(3.25+.8*Or+.15*Math.sin(xe*1.69)+.26*f.value+.64*Math.max(rs,0)),o.value=xe;const Vr=Math.min(Math.abs(xe%7.6-2.4),Math.abs(xe%7.6-6.65));if(a.value=H(Vr,.018,.1),R=A=0,rt&&on(),an(rt),_t(),M+=Ce*(1+2.5*c.value),gn<.62){const Ft=gn/.62;for(let Rs=0;Rs<16;Rs++){const Ii=Rs*Math.PI/8,Qo=.24+.68*Ft;de.copy(ze),de.x+=Math.cos(Ii)*Qo,de.y+=(.28+.24*Math.sin(Ii*3))*Ft-.46*Ft*Ft,de.z+=Math.sin(Ii)*Qo,z(de,.48*(1-Ft),re*(1-Ft))}}for(let Ft=0;Ft<Math.floor(28*c.value);Ft++){const Rs=Ft*2.4+M*(.4+.2*Math.cos(Ft*5))*(Ft%2?1:-1),Ii=(.48+.16*Math.cos(Ft*7))*(1+.5*c.value);de.set(Math.cos(Rs)*Ii,.35*Math.sin(Ft*2.8)+.1*Math.sin(xe*.8+Ft),Math.sin(Rs)*Ii),de.addScaledVector($,-Math.min(.03+.16*(Ft/28),1.6/Math.max(.1,As))),de.add(r.position),z(de,.17+.29*c.value,re*(.55+.42*Math.sin(Ft*9+xe*2.4)))}E.visible=A>0,E.material.opacity=re*(.67+.12*Math.sin(xe*5)),E.geometry.setDrawRange(0,A),A&&(P.needsUpdate=!0),w.visible=R>0,S.setDrawRange(0,R),R&&(y.needsUpdate=v.needsUpdate=C.needsUpdate=!0)}function ss(){h.abort(),s.removeEventListener("childadded",Vn),s.removeEventListener("childremoved",Vn),E.removeFromParent(),E.geometry.dispose(),E.material.dispose(),w.removeFromParent(),S.dispose(),w.material.dispose(),r.removeFromParent(),g.geometry.dispose(),g.material.dispose(),p.geometry.dispose(),p.material.dispose()}return{update:hi,begin:se,finish:J,build:st,flyTo:Ae,building:()=>Nt.size>0||Xe<ge,dispose:ss,snapshot:()=>({placed:ee,welcomed:$e,riding:Ri,yaw:b,pitch:Oe,roll:D,pos:r.position.clone(),home:(Se?X:U).clone()}),restore(xe){ee=xe.placed,$e=xe.welcomed,Ri=xe.riding??!1,b=xe.yaw,Oe=xe.pitch,D=xe.roll,r.position.copy(xe.pos),U.copy(xe.home)}}}function $M(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=ti,u=1.75*.28,f=1.75*.55,h=1.3,m=r-h,x=r+.24,_=new O(0,Math.max(n(0,0),m),0),g=()=>Math.max(0,r-_.y);let p=!1,S=0;const y=()=>!p&&ee===void 0&&_.y<=m+.001,v=()=>y()&&e.position.y<r;let C=1.62,w=0,E=0,P=-1;const R=new Set,A=new AbortController,z={signal:A.signal};let N=!1,k=0,H=-.15,q=k,X=H,$=0,Y=0,oe=0,de=0,pe=0,Ue=0,Be=0,le=0,Me=!1,ee,re=!1,b,Oe=!1;const D=()=>document.pointerLockElement===t,Xe=()=>re||D(),ge=()=>R.size>0||Me||pe>0||de>0||Math.abs(E)>.001||Math.abs($)+Math.abs(oe)+Math.abs(Y)>.01,M=document.createElement("div");M.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",M.hidden=!0,t.parentElement?.append(M);function V(W,Q){if(!Number.isFinite(W)||!Number.isFinite(Q))return;const he=t.parentElement?.dataset,Ne=.0025*o(Number(he?.sensitivity)||1,.1,5);q-=W*Ne,X=o(X+Q*Ne*(he?.invertY==="true"?1:-1),-1.38,1.38)}function ve(){b&&t.hasPointerCapture(b.pointerId)&&t.releasePointerCapture(b.pointerId),b=void 0,Oe=!1}function ce(){R.clear(),$=Y=pe=0,(p||y())&&(oe=0),Me=!1,re=!1,M.hidden=!0,ve(),k=q,H=X,je()}function Fe(){ce(),D()&&document.exitPointerLock()}function Se(W,Q){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(W)?(Q?R.has(W)||(R.add(W),W==="Space"&&!p&&!y()&&ee===void 0&&(pe=.13),W==="KeyE"&&!p&&(Me=!0),W==="KeyG"&&!N&&ee===void 0&&!v()&&(p=!p,oe=pe=0,p||(de=Math.max(0,_.y-n(_.x,_.z))))):R.delete(W),!0):!1}window.addEventListener("summer:walk",W=>{const Q=W.detail;if(!Q||Q.captured===!1)return Fe();Q.captured===!0&&(re=!0,M.hidden=!1),re&&V(Q.dx??0,Q.dy??0),typeof Q.code=="string"&&typeof Q.down=="boolean"&&Se(Q.code,Q.down)},z);const Ke=W=>W.code||(W.key===" "?"Space":W.key.length===1?"Key"+W.key.toUpperCase():W.key);window.addEventListener("blur",Fe,z),window.addEventListener("focusin",W=>{W.target!==t&&Fe()},z),window.addEventListener("keydown",W=>{if(!N&&!Xe()||W.defaultPrevented||W.isComposing||W.metaKey||W.ctrlKey||W.altKey)return;const Q=W.target===window?document.activeElement:W.target;if(!(Q!==t&&Q!==document.body&&Q!==document.documentElement)){if(W.key==="Tab"||W.key==="Escape"){Xe()&&(W.preventDefault(),Fe());return}Se(Ke(W),!0)&&W.preventDefault()}},z),window.addEventListener("keyup",W=>Se(Ke(W),!1),z),document.addEventListener("pointerlockchange",()=>{if(!D())return ce();if(!N)return Fe();ve(),M.hidden=!1},z),document.addEventListener("mousemove",W=>{D()&&V(W.movementX,W.movementY)},z),t.addEventListener("pointerdown",W=>{if(!(!N||Xe()||!W.isPrimary||W.button!==0||b)&&(b=W,t.setPointerCapture(W.pointerId),W.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},z),t.addEventListener("pointermove",W=>{if(!b||b.pointerId!==W.pointerId||Xe())return;const Q=W.clientX-b.clientX,he=W.clientY-b.clientY;!Oe&&Math.hypot(Q,he)<=6||(Oe=!0,V(Q*1.6,he*1.6),b=W)},z),t.addEventListener("lostpointercapture",W=>{b?.pointerId===W.pointerId&&ve()},z);const ae=(W,Q)=>n(W,Q,_.y+C);function U(W,Q){return W*W+Q*Q<=10816&&!i(W,Q,_.y,C)&&ae(W,Q)<=_.y+.45}function I(W,Q,he){if(he<=_.y||W*W+Q*Q>10816||ae(W,Q)>he||i(W,Q,he,C)||i(_.x,_.z,_.y,C+he-_.y))return!1;let Ne=_.y,He=he;for(let Ze=0;Ze<7;Ze++){const j=(Ne+He)*.5;i(W,Q,j,C)?Ne=j:He=j}return E-=He-_.y,_.y=He,!0}function Z(W,Q,he){const Ne=_.x,He=_.z;if(U(Ne+W,He+Q)||I(Ne+W,He+Q,he)){_.x+=W,_.z+=Q;return}let Ze=0,j=0;for(let ut=0;ut<12;ut++){const At=ut*Math.PI/6,$t=Math.cos(At),Pt=Math.sin(At);U(Ne+.13*$t,He+.13*Pt)||(Ze+=$t,j+=Pt)}const De=Ze*Ze+j*j;if(De<.01)return;const fe=W*Ze+Q*j;if(fe>0&&fe*fe>.955*De*(W*W+Q*Q))return;const Pe=Math.max(0,fe)/De,Qe=W-Pe*Ze,$e=Q-Pe*j;U(Ne+Qe,He+$e)?(_.x+=Qe,_.z+=$e):U(Ne+W,He)?_.x+=W:U(Ne,He+Q)&&(_.z+=Q)}let me=0;function Re(W){if(me-=W,me>0)return;me=.2;const{x:Q,y:he,z:Ne}=_,He=ae(Q,Ne);if(!i(Q,Ne,he,C)&&He<=he+.45)return!p&&!y()&&!ge()&&!N&&!Xe()&&Math.abs(he-He)>.005&&!i(Q,Ne,he-.025,C);for(let Ze=0;Ze<=8;Ze+=.2){const j=Ze?24:1;for(let De=0;De<j;De++){const fe=k+De*Math.PI*2/j,Pe=Q+Ze*Math.sin(fe),Qe=Ne+Ze*Math.cos(fe);if(Pe*Pe+Qe*Qe>10816)continue;const $e=ae(Pe,Qe),ut=p||y()||de>0?Math.max(he,$e):Math.max(m,$e);if(!i(Pe,Qe,ut,C)){_.set(Pe,ut,Qe),$=oe=Y=pe=E=0,de=p?0:Math.max(0,ut-Math.max($e,m)),je();return}}}}function we(W,Q){const{x:he,z:Ne}=_,He=_.y-W,Ze=C-Q,j=Math.ceil(Math.max(Math.abs(He),Math.abs(He+Ze))/.18);for(let De=1;De<=j;De++){if(!i(he,Ne,W+He*De/j,Q+Ze*De/j))continue;let fe=(De-1)/j,Pe=De/j;for(let Qe=0;Qe<7;Qe++){const $e=(fe+Pe)*.5;i(he,Ne,W+He*$e,Q+Ze*$e)?Pe=$e:fe=$e}_.y=W+He*fe,C=Q+Ze*fe,oe=0,He<0?de=0:E=0;break}}function je(){e.position.copy(_);const W=E>0&&i(_.x,_.z,_.y,C+E)?0:E;e.position.y+=(ee===void 0?C+W:1.06)+Be,e.rotation.set(H+le,k,0,"YXZ");const Q=Number(y())|Number(v())<<1|Number(p)<<2|+(ee!==void 0)<<3;P!==Q&&(P=Q,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:y(),underwater:v(),flying:p,riding:ee!==void 0}})))}je();const ze=(W,Q)=>Number(R.has(W))-Number(R.has(Q));function be(W,Q,he){N&&!Q&&Fe(),N=Q,N&&p&&(p=!1,oe=0,de=Math.max(0,_.y-n(_.x,_.z))),W=o(W,0,.065);const Ne=ze("KeyD","KeyA"),He=ze("KeyS","KeyW"),Ze=he?.({position:_,active:N||Xe(),interact:Me,throttle:-He,steer:Ne,dt:W});Me=!1;const j=ee;if(ee=Ze,!(Ze===void 0&&Re(W))&&!N&&!Xe()&&!ge()&&!y()&&j===void 0&&Ze===void 0)return;if(Ze!==void 0&&(j===void 0?(k=q=Ze,H=X=-.23):(k+=Ze-j,q+=Ze-j)),q+=ze("ArrowLeft","ArrowRight")*2.2*W,X=o(X+ze("ArrowUp","ArrowDown")*1.6*W,-1.38,1.38),k=a(k,q,35,W),H=a(H,X,35,W),le=a(le,0,13,W),Ze!==void 0){$=Y=oe=de=pe=Be=E=0,je();return}j!==void 0&&(C=y()?1.54:1.62);const fe=R.has("ShiftLeft")||R.has("ShiftRight"),Pe=y(),Qe=ze("Space","KeyC"),$e=c(g(),u*.6,f),ut=p||Pe&&(v()||H<-.48)?H:0,At=Qe||-He*Math.sin(ut),$t=He*(Qe?1:Math.cos(ut)),Et=(p?fe?15:6:l(fe?5.2:2.25,fe?4:2.5,$e))/Math.max(1,Math.hypot(Ne,$t,At)),Nt=Math.cos(k),yi=Math.sin(k),rn=p?9:Pe?7:14;$=a($,(Nt*Ne+yi*$t)*Et,rn,W),Y=a(Y,(Nt*$t-yi*Ne)*Et,rn,W);const yn=_.x,An=_.z,ni=Math.ceil(Math.hypot($,Y)*W/.075),Ri=!p&&!Pe&&!de&&!oe?_.y+.32:_.y;for(let mn=0;mn<ni;mn++)Z($*W/ni,Y*W/ni,Ri);const Rn=_.y,_n=C;let qn=!1;const Cn=ae(_.x,_.z);if(p){oe=a(oe,At*Et,10,W);const mn=Math.max(Cn,m),Pn=Rn+oe*W;_.y=o(Pn,mn,Math.max(70,mn)),Pn!==_.y&&(oe=0),C=a(C,1.62,8,W),de=E=pe=0}else if(Pe&&Cn<=m){const mn=r-Cn,Pn=l(1.54,.48,c(mn,h,h+.88)),is=Rn+C>r-.16?.68:.055;oe=a(oe,At?At*Et:is,8,W);const B=Rn+C+oe*W,se=o(B,Cn+Pn,x);se!==B&&(oe=0),_.y=Math.max(Cn,se-1.54),C=se-_.y,de=E=pe=0}else{const mn=Math.max(Cn,m);Pe&&(oe=0),pe>0&&de===0&&!Pe&&(oe=6.8,pe=0),pe=Math.max(0,pe-W),oe<=0&&de===0&&Math.abs(Rn-mn)<=.45?(_.y=mn,qn=!Pe):(_.y=Math.max(mn,Rn+(oe-12*W)*W),oe=_.y>mn?oe-24*W:0),de=Math.max(0,_.y-mn),C=a(C,y()?1.54:1.62,8,W)}we(Rn,_n);const Ci=Rn-_.y;qn&&Math.abs(Ci)>.12&&(E+=Ci),E=a(o(E,-.35,.35),0,16,W);const Vn=Math.hypot(_.x-yn,_.z-An);if(p||y()||de>0)S=0;else{S+=Vn;const mn=fe?1.12:.76;S>=mn&&(S%=mn,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:g()>.02,sprint:fe}})))}Ue+=Vn;const Gn=p||de>0?0:Math.min(1,Vn/Math.max(1e-5,W*5.2));w+=W*2.3+Vn*.85;const Pi=(Math.sin(w)*.02+Math.sin(w*.57)*.014)*c(_.y+C-r,.04,.22);Be=a(Be,y()?Pi:Math.sin(5*Ue)*.035*Gn,18,W),je()}function Ge(){return{position:_.toArray(),eye:C,stroke:w,stepOffset:E,yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:Ue,bob:Be,kick:le,vx:$,vz:Y,vy:oe,lift:de,jump:pe,nativeCapture:re,playing:N,rideHeading:ee,flight:p,keys:[...R]}}function K(W){_.fromArray(W.position),p=W.flight??!1,me=S=0,C=W.eye??1.62,w=W.stroke??0,E=W.stepOffset??0,{yaw:k,pitch:H,targetYaw:q,targetPitch:X,distance:Ue,bob:Be,kick:le,vx:$,vz:Y,vy:oe,lift:de,jump:pe,nativeCapture:re,playing:N,rideHeading:ee}=W,R.clear();for(const Q of W.keys)R.add(Q);M.hidden=!Xe(),je()}function _e(){p=Me=!1,S=0,ee=void 0,R.clear(),$=Y=oe=de=pe=Ue=E=Be=le=w=0,_.set(0,Math.max(n(0,0),m),0),k=q=0,H=X=-.15,C=y()?1.54:1.62,me=0,Re(0),je()}return{position:_,update:be,captured:Xe,walking:ge,swimming:y,waterDepth:g,underwater:v,flying:()=>p,riding:()=>ee!==void 0,snapshot:Ge,restore:K,reset:_e,cast(){N&&(le=.019)},dispose(W=!1){A.abort(),ve(),!W&&D()&&document.exitPointerLock(),M.remove()}}}const{sin:Ro,cos:Hf,PI:Na,hypot:Vf}=Math,{clamp:KM}=ti;function tl(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?KM(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function ZM(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new O),u=(x,_)=>x*x+_*_<1e4&&e(x,_)>n+.14&&!t(x,_),f=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function h(x,_,g,p){if(!u(x,_))return!1;l[0].set(x,e(x,_),_);for(let S=1;S<=o;S++){const y=a==="circuit"?(S-1)*2*Na/o:a==="slalom"?S===1?0:S%2?-.58:.58:.37*Ro((S-1)*1.2),v=Ro(g+y),C=Hf(g+y),w=l[S-1],E=S===1&&a!=="circuit"?4:p,P=l[S].set(w.x+E*v,0,w.z+E*C);if(!u(P.x,P.z))return!1;P.y=e(P.x,P.z);for(const A of[-c,c]){const z=P.x+C*A,N=P.z-v*A;if(!u(z,N)||Math.abs(e(z,N)-P.y)>.8)return!1}let R=w.y;for(let A=.21;A<E;A+=.21){const z=w.x+A*v,N=w.z+A*C,k=e(z,N);if(Math.abs(k-R)>.31||k<=n+.14||t(z,N))return!1;R=k}}return!0}const m=Math.atan2(r.x,r.z);for(const x of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const _ of[5.6,4.3,3.5])if(h(i.x,i.z,m+x*Na/8,_))return l;f.sort(([x,_],[g,p])=>Vf(x-i.x,_-i.z)-Vf(g-i.x,p-i.z));for(const x of[5.6,4.3,3.5])for(const[_,g]of f)for(let p=0;p<16;p++)if(h(_,g,Na*.5+p*Na/8,x))return l;return[]}function JM(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),u=new tt;u.name="Sun run";const f=new Tn({color:16755991}),h=new Tn({color:16776160}),m=new Tn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),x=new Tn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),_=new Io(1,.055,8,56),g=new Io(.97,.019,6,56),p=new Io(1,.108,6,56),S=new Qa(1),y=new tt;y.add(new lt(_,f),new lt(g,h),new lt(p,x));const v=new lt(_,m),C=new tt;for(const be of[!0,!1]){const Ge=new lt(S,h);Ge.scale.set(be?.105:.25,be?.32:.085,.1),C.add(Ge)}y.add(C);const w=new fn,E=new Wi(S,h,26);E.frustumCulled=!1;const P=new Wi(S,f,9);P.frustumCulled=!1,u.add(y,v,E,P);const R=document.createElement("div");R.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const A=document.createElement("div");A.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const z=document.createElement("span"),N=document.createElement("span");z.style.color="#ffe095",A.append(z,N);const k=document.createElement("div");k.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",R.append(A,k);let H;function q(){if(!(document.hidden||!window.AudioContext))try{H??=new AudioContext,H.state==="suspended"&&H.resume().catch(()=>{})}catch{}}function X(be,Ge=0){if(!H||H.state!=="running")return;const K=H.currentTime+Ge,_e=H.createOscillator(),W=H.createGain();_e.frequency.value=329.63*2**(be/12),W.gain.setValueAtTime(1e-4,K),W.gain.exponentialRampToValueAtTime(.085,K+.009),W.gain.exponentialRampToValueAtTime(1e-4,K+.42),_e.connect(W),W.connect(H.destination),_e.onended=()=>{_e.disconnect(),W.disconnect()},_e.start(K),_e.stop(K+.43)}let $=tl(!0),Y,oe=!1,de=0;const pe=be=>a.toggleAttribute("data-racing",be);let Ue=[],Be="idle",le="",Me=0,ee=0,re=0,b=-10,Oe=0,D;const Xe=be=>Math.max(0,be).toFixed(2)+"s",ge={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},M=new O,V=new O;function ve(be,Ge){const K=Ue[Ge-1],_e=Ue[Ge];be.position.copy(_e),be.position.y+=Math.max(1.1,$.radius),be.rotation.y=Math.atan2(K.x-_e.x,K.z-_e.z),be.scale.setScalar($.radius)}function ce(){const be=Ue[Oe],Ge=Ue[Oe+1];ve(y,Oe+1),v.visible=Oe+1<$.count,v.visible&&ve(v,Oe+2);for(let K=0;K<P.count;K++)V.lerpVectors(be,Ge,(K+1)/(P.count+1)),w.position.set(V.x,i(V.x,V.z)+.15,V.z),w.rotation.set(0,y.rotation.y,0),w.scale.set(.045,.06,.135),w.updateMatrix(),P.setMatrixAt(K,w.matrix);P.instanceMatrix.needsUpdate=!0}function Fe(){if(!(!Ue.length||c()||l())){if(oe){const[be,Ge]=Ue,K=Math.atan2(be.x-Ge.x,be.z-Ge.z);n.restore({...n.snapshot(),position:be.toArray(),yaw:K,targetYaw:K,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Se()}}function Se(){Be="ready",ee=Oe=re=0,b=-10,y.visible=P.visible=!0,E.visible=!1,ce(),pe(!1),N.style.color="white",z.textContent=ge[$.layout],N.textContent="Run through the gold ring to start",k.textContent=""}function Ke(){D?.abort(),D=void 0,u.removeFromParent(),R.remove(),pe(!1),Be="idle",Ue=[],Y=void 0,Oe=ee=Me=0}function ae(be,Ge){if(Y=be,$=tl(be),e.getWorldDirection(M),Ue=Ge??ZM($,i,r,o,n.position,M),a.append(R),re=0,!Ue.length){Be="blocked",pe(!1),u.removeFromParent(),z.textContent="No clear route",N.textContent="Try fewer rings",k.textContent="";return}le="summer.run."+JSON.stringify([$,Ue.map(W=>[W.x.toFixed(1),W.z.toFixed(1)])]);try{Me=Number(Xo.getItem(le))||0}catch{Me=0}if(u.parent||s.add(u),Se(),D)return;D=new AbortController;const{signal:K}=D,_e=()=>{(oe||Be!=="ready")&&Fe()};window.addEventListener("keydown",W=>{W.repeat||W.isComposing||W.ctrlKey||W.altKey||W.metaKey||W.defaultPrevented||W.target instanceof HTMLElement&&W.target.matches("textarea,input,[contenteditable=true]")||!oe&&!n.captured()||(q(),W.code==="KeyR"&&_e())},{signal:K}),window.addEventListener("summer:walk",W=>{const Q=W.detail;Q?.code==="KeyR"&&Q.down&&_e(),Q?.down&&q()},{signal:K}),window.addEventListener("summer:restart",Fe,{signal:K}),t.addEventListener("pointerdown",q,{signal:K})}function U(be){Be=be?"expired":"finished",de=re,pe(!1),y.visible=v.visible=P.visible=!1;const Ge=!be&&(!Me||ee<Me);if(Ge){Me=ee;try{Xo.setItem(le,String(Me))}catch{}}z.textContent=be?"Time up":Ge?"Personal best":"Finished",N.textContent=Xe(ee),k.textContent=(Me&&!Ge?"Best "+Xe(Me)+" · ":"")+"R to retry",be?(X(3),X(-2,.15)):(X(12,.09),X(16,.19),X(19,.3),X(24,.46))}function I(be,Ge){return be.layout===Ge.layout&&be.count===Ge.count&&be.seconds===Ge.seconds&&be.radius===Ge.radius}function Z(be){return be.length&&be.every((Ge,K)=>{if(r(Ge.x,Ge.z))return!1;if(K===0)return!0;for(let _e=.05;_e<1;_e+=.05)if(V.lerpVectors(be[K-1],Ge,_e),r(V.x,V.z))return!1;return!0})}function me(){if(Ue.length)return{rules:$,route:Ue,phase:Be,index:Oe,elapsed:ee,time:re,finishedAt:de,progress:z.textContent,guide:k.textContent}}function Re(be,Ge){if(I(tl(Ge),be.rules)){if(!Z(be.route))return ae(Ge);Ue!==be.route&&ae(Ge,be.route),{phase:Be,index:Oe,elapsed:ee,time:re,finishedAt:de}=be,Be==="running"?(pe(!0),z.textContent=be.progress,ce()):(Be==="finished"||Be==="expired")&&(y.visible=v.visible=P.visible=!1,z.textContent=be.progress,N.textContent=Xe(ee),k.textContent=be.guide)}}function we(be,Ge,K=!1){const _e=K!==oe;if(oe=K,!Ge){Be!=="idle"&&Ke();return}if(Y!==Ge){const he=tl(Ge);I(he,$)&&Z(Ue)?Y=Ge:ae(Ge)}re+=be;const W=l()||c()||!oe&&(n.flying()||n.swimming());if(Be==="blocked"){R.hidden=W||re>5;return}if(_e){if(oe&&!c())Fe();else if(Se(),!oe&&!be)return}if(W){R.hidden=!0,Be==="running"&&!l()&&Se(),pe(!1);return}if((Be==="expired"||Be==="finished")&&!oe&&re-de>5&&(Se(),re=12),Be==="running"&&!a.hasAttribute("data-racing")&&pe(!0),R.hidden=!1,Be==="running"||Be==="ready"){if(C.rotation.z=re*.84,C.position.y=.09*Ro(re*3),x.opacity=.23+.08*Hf(re*4),Be==="running"){ee+=be;const De=$.seconds-ee;if(N.textContent=Xe($.seconds?De:ee),N.style.color=$.seconds&&De<3?"#ffb99b":"white",$.seconds&&De<=0){U(!0);return}}const he=Ue[Oe+1],Ne=he.x-n.position.x,He=he.z-n.position.z,Ze=Vf(Ne,He);e.getWorldDirection(M);const j=Math.atan2(M.x*He-M.z*Ne,M.x*Ne+M.z*He);Be==="ready"&&!oe&&re>9&&(Ze>6||Math.abs(j)>1)&&(R.hidden=!0),Math.abs(j)>.78?k.textContent=j<0?"← Turn left":"Turn right →":Be==="running"?k.textContent="Shift to sprint · R to retry":k.textContent="WASD to move · Shift to sprint"+(Me?" · Best "+Xe(Me):""),Ze<=$.radius*.92&&Math.abs(n.position.y-he.y)<1.6&&(b=re,E.position.copy(y.position),E.rotation.copy(y.rotation),X([0,2,4,7,9,12,14,16][Oe%8]),n.cast(),Be="running",pe(!0),z.textContent=++Oe+" / "+$.count,N.textContent=Xe($.seconds?$.seconds-ee:ee),Oe===$.count?U(!1):ce())}const Q=re-b;if(E.visible=Q<.54,E.visible){const he=Q/.54;for(let Ne=0;Ne<E.count;Ne++){const He=Ne*Na*2/E.count,Ze=$.radius*(.8+he*(.8+.3*Ro(Ne*3)));w.position.set(Hf(He)*Ze,Ro(He)*Ze-he*he*.7,Ro(Ne)*he),w.rotation.set(he,He,He+he),w.scale.set(.17,.035,.06).multiplyScalar(1-he),w.updateMatrix(),E.setMatrixAt(Ne,w.matrix)}E.instanceMatrix.needsUpdate=!0}}function je(){Ke(),H&&H.close().catch(()=>{}),E.dispose(),P.dispose();for(const be of[_,g,p,S,h,f,m,x])be.dispose()}function ze(){return{phase:Be,gate:Oe,total:$.count,elapsed:ee,best:Me}}return{update:we,state:ze,save:me,resume:Re,dispose:je}}const Pa=new O;function Fi(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Pa.copy(e),Pa[n]=0,Pa.normalize();const l=.5*o/(o+a),u=1-Pa.angleTo(s)/c;return Math.sign(Pa[t])===1?u*l:a/(o+a)+l+l*(1-u)}class QM extends js{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new O,c=new O,l=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,m=u.length/6,x=new O,_=.5/i;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[g+0]=l.x*Math.sign(a.x)+c.x*r,u[g+1]=l.y*Math.sign(a.y)+c.y*r,u[g+2]=l.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),h[p+0]=Fi(x,c,"z","y",r,n),h[p+1]=1-Fi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),h[p+0]=1-Fi(x,c,"z","y",r,n),h[p+1]=1-Fi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),h[p+0]=1-Fi(x,c,"x","z",r,e),h[p+1]=Fi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),h[p+0]=1-Fi(x,c,"x","z",r,e),h[p+1]=1-Fi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),h[p+0]=1-Fi(x,c,"x","y",r,e),h[p+1]=1-Fi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),h[p+0]=Fi(x,c,"x","y",r,e),h[p+1]=1-Fi(x,c,"y","x",r,t);break}}}const $p={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},Gf=Math.PI/180;function ew([s,e,t,n,i,r,o,a,c=0],l){const u=s==="box",f=u?new QM(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new jo(.5,20,12):new Gi(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:h,normal:m,uv:x}=f.attributes,_=new xt(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),g=new Float32Array(h.count*3),p=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let S=0;S<h.count;S++){let y=x.getX(S),v=x.getY(S);if(u){const w=Math.floor(S*3/h.count),E=w===0?o:i,P=w===1?o:r;y*=E/l,v*=P/l,a==="planks"&&P>E&&([y,v]=[v,-y])}else s!=="ball"&&Math.abs(m.getY(S))>.9999?(y*=i/l,v*=o/l):(y*=p,v*=r/l);x.setXY(S,y+e*.317,v+n*.413);const C=.88+.12*(h.getY(S)/r+.5);g[3*S]=_.r*C,g[3*S+1]=_.g*C,g[3*S+2]=_.b*C}return f.setAttribute("color",new pn(g,3)),f.clearGroups(),f.rotateY(c*Gf).translate(e,t,n)}function tw(s){const e=new tt;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new tt;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn($p,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(ew(a,c==="paint"?1:$p[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new On({roughness:.7}):AM(a);l.vertexColors=!0;const u=new lt(c.length===1?c[0]:Ab(c),l);u.name=a,u.castShadow=u.receiveShadow=!0,r.add(u)}e.add(r)}return Wf.delete(s),e}function nw(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,u=0,f]of s){const h=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),f!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:h,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(u*Gf),cos:Math.cos(u*Gf)})}return{radius:e,bodies:t}}const Wf=new WeakMap;function im(s){let e=Wf.get(s);return e||(e=nw(s),Wf.set(s,e)),e}function iw(s){return im(s).radius}function sw(s,e,t,n,i=0,r=1.62){for(const o of im(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const S=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-S*S))}const u=e-o.x,f=t-o.z,{sin:h,cos:m}=o,x=o.a*l,_=o.b*l,g=Math.abs(u*m-f*h),p=Math.abs(u*h+f*m);if(!(g>x+n||p>_+n)){if(o.box){if(g<=x&&p<=_||Math.max(0,g-x)**2+Math.max(0,p-_)**2<n*n)return!0}else if(x===_){if(g*g+p*p<=(x+n)**2)return!0}else if((g/(x+n))**2+(p/(_+n))**2<=1)return!0}}return!1}function rw(s,e,t,n,i=-.75,r){const o=RM(),a=new Map;new O,new O,new O,new O,new O;const c=new Fx;c.camera=e;let l;const u=()=>{};window.addEventListener("summer:terrain-ready",u),s.addEventListener("childadded",u),s.addEventListener("childremoved",u);function f(g,p,S,y,v=!1){let C=1/0,w=-1/0;const E=v?12:2;for(let A=-E;A<=E;A++){const z=2.76*A/E;for(let N=-E;N<=E;N++){const k=2.15*N/E,H=t(g+y*z+S*k,p-S*z+y*k);C=Math.min(C,H),w=Math.max(w,H)}}const P=t(g+3.14*S,p+3.14*y),R=Math.max(P,w-.2);return{lo:C,hi:w,entry:P,base:R}}function h(g,p,S=p){}function m(g){g.removeFromParent(),g.traverse(p=>{if(p instanceof lt){p.geometry.dispose();for(const S of[p.material].flat())S.dispose()}})}function x(g,p,S,y){if(g!=="bridge"&&g!=="house"&&g!=="tower")return{y:g==="water"||g==="boat"?i:t(p,S),depth:0,drop:0};const v=Math.sin(y),C=Math.cos(y),{lo:w,hi:E,base:P,entry:R}=f(p,S,v,C,!0);let A=P,z=w;if(g==="bridge"){const N=[-5,5].map(k=>t(p+k*v,S+k*C));A=Math.max(i+.06,...N.map(k=>k-.11)),z=Math.min(...N);for(const k of[-1.48,1.48])for(const H of[-5.39,-4.61,4.61,5.39])z=Math.min(z,t(p+k*C+H*v,S-k*v+H*C))}else g==="tower"&&(A=Math.max(t(p,S),E-.5));return{y:A,depth:A-z,drop:P-R}}function _(g=[],p=!0){if(!Array.isArray(g))return;const S=new Set;for(const v of g){if(!(v?.kind==="prop"?Array.isArray(v.pieces)&&v.pieces.length&&v.pieces.every(w=>Array.isArray(w)&&["box","ball","cylinder","cone"].includes(w[0])&&w.length>=8&&w.slice(1,7).every(Number.isFinite)&&Math.min(w[4],w[5],w[6])>0&&typeof w[7]=="string"&&Number.isFinite(w[8]??0)):["house","tower","bridge"].includes(v?.kind))||!v.id||S.has(v.id)||![v.x,v.z,v.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");S.add(v.id)}const y=new Set(a.keys());for(const v of g){y.delete(v.id);const C=JSON.stringify(v),w=a.get(v.id);if(w?.key===C)continue;const E=JSON.stringify([v.kind,v.x,v.z,v.yaw,v.color,v.pieces,v.anchor]);if(w?.structure===E){WM(w.group,v.style,v.finishes),Object.assign(w.group.userData,{style:v.style,finishes:v.finishes}),p&&n.build(w.group),w.key=C;continue}const{x:P,z:R}=v,A=v.yaw??0,z=v.kind==="prop"?v.pieces:void 0,{y:N,depth:k,drop:H}=x(z&&v.anchor==="water"?"water":v.kind,P,R,A),q=z?tw(z):XM(v.kind,v.color,v.style,v.finishes,k,H);q.userData.summerPart=v.kind,q.userData.summerLevelId=v.id,Object.assign(q.userData,{style:v.style,finishes:v.finishes,stepDrop:H}),z&&(q.userData.pieces=z,q.userData.radius=Math.max(.6,iw(z)+.28)),q.position.set(P,N,R),q.rotation.y=A,w&&m(w.group),s.add(q),a.set(v.id,{key:C,structure:E,group:q}),p&&n.build(q)}for(const v of y)m(a.get(v).group),a.delete(v)}return{sync:_,look:h,foundation:x,target:()=>l,baseHeight:(g,p,S,y=0)=>x(g,p,S,y).y,ids:()=>[...a.keys()],object:g=>a.get(g)?.group,floor(g,p,S){let y;for(const{group:v}of a.values()){const C=g-v.position.x,w=p-v.position.z;if(C*C+w*w>36)continue;const E=Math.sin(v.rotation.y),P=Math.cos(v.rotation.y),R=S===void 0?void 0:S-v.position.y,A=GM(v.name,C*P-w*E,C*E+w*P,v.userData.stepDrop,R);A!==void 0&&(y=Math.max(y??-1/0,v.position.y+A))}return y},update(g){let p=!1;for(const{group:S}of a.values())HM(S,e.position,g)&&(p=!0);return p},blocks(g,p,S,y){for(const{group:v}of a.values()){const C=g-v.position.x,w=p-v.position.z;if(C*C+w*w>(v.userData.radius??6)**2)continue;const E=Math.sin(v.rotation.y),P=Math.cos(v.rotation.y),R=S===void 0?void 0:S-v.position.y;if(v.userData.pieces){if(sw(v.userData.pieces,C*P-w*E,C*E+w*P,.28,R,y))return!0}else if(VM(v.name,C*P-w*E,C*E+w*P,.28,v,R,y))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",u),s.removeEventListener("childadded",u),s.removeEventListener("childremoved",u);for(const{group:g}of a.values())m(g)}}}const ow=!1,aw=!1,cw="day",lw=[],uw={rings:ow,swing:aw,mood:cw,builds:lw};document.documentElement.dataset.summerSketch="true";const{view:vn,part:ei,commit:Kp,current:Zp}=Tb(),{scene:jn,renderer:Mo,canvas:cr,camera:oi}=vn,nl=ei("sound",YM,cr.parentElement),wo="levels/main.level.json",Jp=lM,Qp=void 0;if(Jp!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),nl.update(a,!0),n.update(vn.time+=o,o,a||!n.building())},e=function(o){if(!Zp())return;vn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=ei("game",hM,Jp,vn),n=ei("gameCompanion",jp,jn,oi,void 0,void 0,!1);vn.ground=()=>0,vn.collisions=()=>!1,Mo.shadowMap.enabled=Mo.shadowMap.autoUpdate=!0;const i=Kp(void 0,{activeScene:wo,getState:()=>({game:t.state(),eye:oi.position.toArray(),direction:oi.getWorldDirection(new O).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),nl.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(){return{player:h.snapshot(),boat:c.snapshot(),rowing:l.snapshot(),relay:x.save(),race:m.save()}},e=function(E){c.restore(E.boat),l.restore(E.rowing);const P=E.relay&&!p.swing?E.relay.home:E.player;h.restore({...P,keys:[],playing:!1,nativeCapture:vn.nativeCapture}),p.swing&&E.relay&&x.resume(E.relay),!p.swing&&p.rings&&E.race&&m.resume(E.race,p.rings)},t=function(E,P){const R=vn.time+=E;h.update(E,P,c.control),x.update(E,P,p.swing),f.update(E)&&(Mo.shadowMap.needsUpdate=!0),f.look(R,P||h.captured()||h.walking(),h.captured()),g.update(P),nl.update(P),m.update(E,!p.swing&&p.rings,P),i.update(R),o.update(R),u.update(R,E,P),c.update(R,P),l.update(R,E,P,h.position,p.rowing),_.update(P,p.mood),r.update(oi.position),a.update(R);const A=new Set(p.builds?.map(H=>H.id)??[]),z=new Set([]);if(Qp?.previousLevel!==p.activeScene||!A.equals(z)||Qp?.irrigationCached===!1){p.irrigation={};for(const H of p.builds??[])if(H.kind==="plot"&&H.x!==void 0&&H.z!==void 0){const X=Math.hypot(H.x,H.z)<30&&Math.abs((H.y??0)-S)<5;p.irrigation[H.id]=X;const $=f.object(H.id);$&&($.traverse(Y=>{Y.userData&&Y.userData.waterDrop&&(Y.userData.waterDrop.visible=X),Y.userData&&Y.userData.glowMat&&(Y.material.opacity=X?1:.7,Y.material.needsUpdate=!0)}),H.watered=X)}}},n=function(E){if(!Zp())return;vn.frame=requestAnimationFrame(n);const P=v.getMode()==="play";if(!P&&!h.captured()&&!h.walking()&&E>w&&E-w<32.333333333333336)return;const R=Math.min(.06,(E-w)/1e3);w=E,P||t(R,!1),v.tick(R,A=>t(A,!0))};vn.parts.has("game")&&(oi.copy(new Xn(68,oi.aspect,.08,1200),!1),jn.background=jn.environment=jn.fog=null);const i=ei("mountains",_M,jn),r=ei("valley",pM,jn,Mo),o=ei("grass",DM,jn,r.ground),a=ei("water",bM,jn,Mo,oi),c=ei("boat",PM,jn,a.level,cr.parentElement,r.ground,vn.blocks),l=ei("rowingChallenge",SM,jn,cr.parentElement,a.level,c),u=ei("summer",jp,jn,oi,r.ground,r.avoidance),f=ei("site",rw,jn,oi,r.ground,u,a.level,r.clearSite);vn.ground=(E,P,R)=>f.floor(E,P,R)??r.ground(E,P);const h=ei("player",$M,jn,oi,cr,vn.support,vn.blocks,a.level),m=ei("pulse",JM,jn,oi,cr,h,vn.support,vn.blocks,a.level),x=ei("swing",OM,jn,oi,cr,h),_=ei("direction",FM,jn,cr),g=ei("hand",qM,jn,oi,cr,f,vn.place,vn.finish);let p=uw;const S=-.75;f.sync(p.builds,!1),p.irrigation=p.irrigation??{};let y;vn.bridge?.getMode()==="play"&&(y=s());const v=Kp(h,{activeScene:wo,getState:()=>({swimming:h.swimming(),underwater:h.underwater(),flying:h.flying(),swing:x.state(),mood:_.state(),rowing:l.state(),race:m.state(),player:h.position.toArray(),boat:c.state(),rings:p.rings,builds:f.ids(),eye:oi.position.toArray(),direction:oi.getWorldDirection(new O).toArray(),target:f.target()}),setMode(E){const P=E==="play";nl.update(P),g.update(P),P&&(y&&(m.update(0,!p.swing&&p.rings,!1),x.update(0,!1,p.swing)),y??=s(),c.reset(),l.reset(),h.reset()),m.update(0,!p.swing&&p.rings,P),x.update(0,P,p.swing),P||(h.update(0,!1),y&&(e(y),y=void 0),f.look(vn.time,!1))},loadScene:C},u.build,t);window.addEventListener("summer:water-plot",E=>{const P=p.builds?.filter(R=>R.kind==="plot")??[];for(const R of P){p.irrigation||(p.irrigation={}),p.irrigation[R.id]=!0;const A=f.object(R.id);A&&A.traverse(z=>{z instanceof lt&&(z.userData&&z.userData.glowMat&&(z.userData.glowMat.opacity=1),z.material&&(z.material.needsUpdate=!0))})}});async function C(E){const P=++vn.levelVersion;if(E.replace(/^\.\//,"")!==wo)throw new Error("Unknown level "+E);const R=await fetch("./"+wo,{cache:"no-store"});if(!R.ok)throw new Error("Cannot load "+wo);const A=await R.json();if(P===vn.levelVersion){if(!Array.isArray(A?.builds))throw new Error("Incomplete level. Kept the current world.");if(vn.options.loadScene!==C)return vn.options.loadScene?.(wo);f.sync(A.builds),Mo.shadowMap.needsUpdate=!0,p=A}}let w=performance.now();n(w)}document.querySelector("#summer-loader")?.remove();const fw=document.getElementById("loader-overlay"),hw=document.getElementById("loader-percent");document.getElementById("loader-subtext");const dw=document.getElementById("loader-progress-fill");setTimeout(()=>{fw.classList.add("is-hidden")},1e3);let La=0;const pw=setInterval(()=>{La+=Math.random()*15,La>=95&&(La=95,clearInterval(pw)),hw.textContent=Math.round(La)+"%",dw.style.width=La+"%"},200);
