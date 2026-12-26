(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fh="172",g1=0,yp=1,x1=2,mm=1,zh=2,rr=3,zs=0,Mi=1,Bi=2,Ur=0,Ko=1,fc=2,_p=3,bp=4,v1=5,Jr=100,y1=101,_1=102,b1=103,M1=104,w1=200,S1=201,E1=202,T1=203,zu=204,Ou=205,A1=206,R1=207,C1=208,P1=209,L1=210,I1=211,D1=212,N1=213,U1=214,Bu=0,Hu=1,Vu=2,ia=3,Gu=4,Wu=5,Xu=6,qu=7,gm=0,k1=1,F1=2,kr=0,z1=1,O1=2,B1=3,xm=4,H1=5,V1=6,G1=7,Yu="attached",W1="detached",vm=300,sa=301,ra=302,ju=303,$u=304,$l=306,Os=1e3,Dr=1001,Wl=1002,wi=1003,ym=1004,tc=1005,Ii=1006,Ul=1007,ar=1008,Bs=1009,_m=1010,bm=1011,uc=1012,Oh=1013,io=1014,gs=1015,pa=1016,Bh=1017,Hh=1018,oa=1020,Mm=35902,wm=1021,Sm=1022,Zi=1023,Em=1024,Tm=1025,Zo=1026,aa=1027,Kl=1028,Vh=1029,Am=1030,Gh=1031,Wh=1033,kl=33776,Fl=33777,zl=33778,Ol=33779,Ku=35840,Zu=35841,Ju=35842,Qu=35843,eh=36196,th=37492,nh=37496,ih=37808,sh=37809,rh=37810,oh=37811,ah=37812,ch=37813,lh=37814,fh=37815,uh=37816,hh=37817,dh=37818,ph=37819,mh=37820,gh=37821,Bl=36492,xh=36494,vh=36495,Rm=36283,yh=36284,_h=36285,bh=36286,hc=2300,dc=2301,Xf=2302,Mp=2400,wp=2401,Sp=2402,X1=2500,q1=0,Cm=1,Mh=2,Y1=3200,j1=3201,Pm=0,$1=1,Ir="",un="srgb",Si="srgb-linear",Xl="linear",_n="srgb",Mo=7680,Ep=519,K1=512,Z1=513,J1=514,Lm=515,Q1=516,ex=517,tx=518,nx=519,wh=35044,ix=35048,Tp="300 es",cr=2e3,ql=2001;class ma{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const hi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ap=1234567;const sc=Math.PI/180,ca=180/Math.PI;function Ji(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hi[s&255]+hi[s>>8&255]+hi[s>>16&255]+hi[s>>24&255]+"-"+hi[e&255]+hi[e>>8&255]+"-"+hi[e>>16&15|64]+hi[e>>24&255]+"-"+hi[t&63|128]+hi[t>>8&255]+"-"+hi[t>>16&255]+hi[t>>24&255]+hi[n&255]+hi[n>>8&255]+hi[n>>16&255]+hi[n>>24&255]).toLowerCase()}function Bt(s,e,t){return Math.max(e,Math.min(t,s))}function Xh(s,e){return(s%e+e)%e}function sx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function rx(s,e,t){return s!==e?(t-s)/(e-s):0}function rc(s,e,t){return(1-t)*s+t*e}function ox(s,e,t,n){return rc(s,e,1-Math.exp(-t*n))}function ax(s,e=1){return e-Math.abs(Xh(s,e*2)-e)}function cx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function lx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function fx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ux(s,e){return s+Math.random()*(e-s)}function hx(s){return s*(.5-Math.random())}function dx(s){s!==void 0&&(Ap=s);let e=Ap+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function px(s){return s*sc}function mx(s){return s*ca}function gx(s){return(s&s-1)===0&&s!==0}function xx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yx(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),f=o((e+n)/2),h=r((e-n)/2),p=o((e-n)/2),m=r((n-e)/2),v=o((n-e)/2);switch(i){case"XYX":s.set(a*f,c*h,c*p,a*l);break;case"YZY":s.set(c*p,a*f,c*h,a*l);break;case"ZXZ":s.set(c*h,c*p,a*f,a*l);break;case"XZX":s.set(a*f,c*v,c*m,a*l);break;case"YXY":s.set(c*m,a*f,c*v,a*l);break;case"ZYZ":s.set(c*v,c*m,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ms(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const mi={DEG2RAD:sc,RAD2DEG:ca,generateUUID:Ji,clamp:Bt,euclideanModulo:Xh,mapLinear:sx,inverseLerp:rx,lerp:rc,damp:ox,pingpong:ax,smoothstep:cx,smootherstep:lx,randInt:fx,randFloat:ux,randFloatSpread:hx,seededRandom:dx,degToRad:px,radToDeg:mx,isPowerOfTwo:gx,ceilPowerOfTwo:xx,floorPowerOfTwo:vx,setQuaternionFromProperEuler:yx,normalize:pn,denormalize:ms};class rt{constructor(e=0,t=0){rt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(e,t,n,i,r,o,a,c,l){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=i,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],p=n[2],m=n[5],v=n[8],M=i[0],x=i[3],g=i[6],S=i[1],w=i[4],y=i[7],R=i[2],T=i[5],C=i[8];return r[0]=o*M+a*S+c*R,r[3]=o*x+a*w+c*T,r[6]=o*g+a*y+c*C,r[1]=l*M+f*S+h*R,r[4]=l*x+f*w+h*T,r[7]=l*g+f*y+h*C,r[2]=p*M+m*S+v*R,r[5]=p*x+m*w+v*T,r[8]=p*g+m*y+v*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*o-a*l,p=a*c-f*r,m=l*r-o*c,v=t*h+n*p+i*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/v;return e[0]=h*M,e[1]=(i*l-f*n)*M,e[2]=(a*n-i*o)*M,e[3]=p*M,e[4]=(f*t-i*c)*M,e[5]=(i*r-a*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qf.makeScale(e,t)),this}rotate(e){return this.premultiply(qf.makeRotation(-e)),this}translate(e,t){return this.premultiply(qf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qf=new zt;function Im(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function pc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _x(){const s=pc("canvas");return s.style.display="block",s}const Rp={};function Xo(s){s in Rp||(Rp[s]=!0,console.warn(s))}function bx(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Mx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Cp=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pp=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sx(){const s={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_n&&(i.r=lr(i.r),i.g=lr(i.g),i.b=lr(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_n&&(i.r=Jo(i.r),i.g=Jo(i.g),i.b=Jo(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ir?Xl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Si]:{primaries:e,whitePoint:n,transfer:Xl,toXYZ:Cp,fromXYZ:Pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:_n,toXYZ:Cp,fromXYZ:Pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}const sn=Sx();function lr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Jo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let wo;class Ex{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wo===void 0&&(wo=pc("canvas")),wo.width=e.width,wo.height=e.height;const n=wo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=lr(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(lr(t[n]/255)*255):t[n]=lr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tx=0;class Dm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yf(i[o].image)):r.push(Yf(i[o]))}else r=Yf(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Yf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ex.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ax=0;class Fn extends ma{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,n=Dr,i=Dr,r=Ii,o=ar,a=Zi,c=Bs,l=Fn.DEFAULT_ANISOTROPY,f=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Ji(),this.name="",this.source=new Dm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case Dr:e.x=e.x<0?0:1;break;case Wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case Dr:e.y=e.y<0?0:1;break;case Wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=vm;Fn.DEFAULT_ANISOTROPY=1;class Zt{constructor(e=0,t=0,n=0,i=1){Zt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],f=c[4],h=c[8],p=c[1],m=c[5],v=c[9],M=c[2],x=c[6],g=c[10];if(Math.abs(f-p)<.01&&Math.abs(h-M)<.01&&Math.abs(v-x)<.01){if(Math.abs(f+p)<.1&&Math.abs(h+M)<.1&&Math.abs(v+x)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(l+1)/2,y=(m+1)/2,R=(g+1)/2,T=(f+p)/4,C=(h+M)/4,I=(v+x)/4;return w>y&&w>R?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=T/n,r=C/n):y>R?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=T/i,r=I/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=C/r,i=I/r),this.set(n,i,r,t),this}let S=Math.sqrt((x-v)*(x-v)+(h-M)*(h-M)+(p-f)*(p-f));return Math.abs(S)<.001&&(S=1),this.x=(x-v)/S,this.y=(h-M)/S,this.z=(p-f)/S,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rx extends ma{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Fn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Dm(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zr extends Rx{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Nm extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wi,this.minFilter=wi,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cx extends Fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wi,this.minFilter=wi,this.wrapR=Dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hs{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],f=n[i+2],h=n[i+3];const p=r[o+0],m=r[o+1],v=r[o+2],M=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=m,e[t+2]=v,e[t+3]=M;return}if(h!==M||c!==p||l!==m||f!==v){let x=1-a;const g=c*p+l*m+f*v+h*M,S=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){const R=Math.sqrt(w),T=Math.atan2(R,g*S);x=Math.sin(x*T)/R,a=Math.sin(a*T)/R}const y=a*S;if(c=c*x+p*y,l=l*x+m*y,f=f*x+v*y,h=h*x+M*y,x===1-a){const R=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=R,l*=R,f*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],f=n[i+3],h=r[o],p=r[o+1],m=r[o+2],v=r[o+3];return e[t]=a*v+f*h+c*m-l*p,e[t+1]=c*v+f*p+l*h-a*m,e[t+2]=l*v+f*m+a*p-c*h,e[t+3]=f*v-a*h-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(i/2),h=a(r/2),p=c(n/2),m=c(i/2),v=c(r/2);switch(o){case"XYZ":this._x=p*f*h+l*m*v,this._y=l*m*h-p*f*v,this._z=l*f*v+p*m*h,this._w=l*f*h-p*m*v;break;case"YXZ":this._x=p*f*h+l*m*v,this._y=l*m*h-p*f*v,this._z=l*f*v-p*m*h,this._w=l*f*h+p*m*v;break;case"ZXY":this._x=p*f*h-l*m*v,this._y=l*m*h+p*f*v,this._z=l*f*v+p*m*h,this._w=l*f*h-p*m*v;break;case"ZYX":this._x=p*f*h-l*m*v,this._y=l*m*h+p*f*v,this._z=l*f*v-p*m*h,this._w=l*f*h+p*m*v;break;case"YZX":this._x=p*f*h+l*m*v,this._y=l*m*h+p*f*v,this._z=l*f*v-p*m*h,this._w=l*f*h-p*m*v;break;case"XZY":this._x=p*f*h-l*m*v,this._y=l*m*h-p*f*v,this._z=l*f*v+p*m*h,this._w=l*f*h+p*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],p=n+a+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(f-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(f-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+f)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+i*l-r*c,this._y=i*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-i*a,this._w=o*f-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-t)*f)/l,p=Math.sin(t*f)/l;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=i*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lp.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),f=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*f,this.y=n+c*f+a*l-r*h,this.z=i+c*h+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jf.copy(this).projectOnVector(e),this.sub(jf)}reflect(e){return this.sub(jf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jf=new z,Lp=new Hs;class Zn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(us.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(us.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=us.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,us):us.fromBufferAttribute(r,o),us.applyMatrix4(e.matrixWorld),this.expandByPoint(us);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jc.copy(n.boundingBox)),Jc.applyMatrix4(e.matrixWorld),this.union(Jc)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,us),us.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),Qc.subVectors(this.max,Fa),So.subVectors(e.a,Fa),Eo.subVectors(e.b,Fa),To.subVectors(e.c,Fa),_r.subVectors(Eo,So),br.subVectors(To,Eo),Vr.subVectors(So,To);let t=[0,-_r.z,_r.y,0,-br.z,br.y,0,-Vr.z,Vr.y,_r.z,0,-_r.x,br.z,0,-br.x,Vr.z,0,-Vr.x,-_r.y,_r.x,0,-br.y,br.x,0,-Vr.y,Vr.x,0];return!$f(t,So,Eo,To,Qc)||(t=[1,0,0,0,1,0,0,0,1],!$f(t,So,Eo,To,Qc))?!1:(el.crossVectors(_r,br),t=[el.x,el.y,el.z],$f(t,So,Eo,To,Qc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,us).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(us).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Qs=[new z,new z,new z,new z,new z,new z,new z,new z],us=new z,Jc=new Zn,So=new z,Eo=new z,To=new z,_r=new z,br=new z,Vr=new z,Fa=new z,Qc=new z,el=new z,Gr=new z;function $f(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Gr.fromArray(s,r);const a=i.x*Math.abs(Gr.x)+i.y*Math.abs(Gr.y)+i.z*Math.abs(Gr.z),c=e.dot(Gr),l=t.dot(Gr),f=n.dot(Gr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Px=new Zn,za=new z,Kf=new z;class vs{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Px.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);const t=za.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(za,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(Kf)),this.expandByPoint(za.copy(e.center).sub(Kf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const er=new z,Zf=new z,tl=new z,Mr=new z,Jf=new z,nl=new z,Qf=new z;class so{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zf.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Zf);const r=e.distanceTo(t)*.5,o=-this.direction.dot(tl),a=Mr.dot(this.direction),c=-Mr.dot(tl),l=Mr.lengthSq(),f=Math.abs(1-o*o);let h,p,m,v;if(f>0)if(h=o*c-a,p=o*a-c,v=r*f,h>=0)if(p>=-v)if(p<=v){const M=1/f;h*=M,p*=M,m=h*(h+o*p+2*a)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+l;else p<=-v?(h=Math.max(0,-(-o*r+a)),p=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+l):p<=v?(h=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+l):(h=Math.max(0,-(o*r+a)),p=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+a)),m=-h*h+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Zf).addScaledVector(tl,p),m}intersectSphere(e,t){er.subVectors(e.center,this.origin);const n=er.dot(this.direction),i=er.dot(er)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),f>=0?(r=(e.min.y-p.y)*f,o=(e.max.y-p.y)*f):(r=(e.max.y-p.y)*f,o=(e.min.y-p.y)*f),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,n,i,r){Jf.subVectors(t,e),nl.subVectors(n,e),Qf.crossVectors(Jf,nl);let o=this.direction.dot(Qf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mr.subVectors(this.origin,e);const c=a*this.direction.dot(nl.crossVectors(Mr,nl));if(c<0)return null;const l=a*this.direction.dot(Jf.cross(Mr));if(l<0||c+l>o)return null;const f=-a*Mr.dot(Qf);return f<0?null:this.at(f/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,n,i,r,o,a,c,l,f,h,p,m,v,M,x){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,f,h,p,m,v,M,x)}set(e,t,n,i,r,o,a,c,l,f,h,p,m,v,M,x){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=f,g[10]=h,g[14]=p,g[3]=m,g[7]=v,g[11]=M,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ao.setFromMatrixColumn(e,0).length(),r=1/Ao.setFromMatrixColumn(e,1).length(),o=1/Ao.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),f=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const p=o*f,m=o*h,v=a*f,M=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=m+v*l,t[5]=p-M*l,t[9]=-a*c,t[2]=M-p*l,t[6]=v+m*l,t[10]=o*c}else if(e.order==="YXZ"){const p=c*f,m=c*h,v=l*f,M=l*h;t[0]=p+M*a,t[4]=v*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=m*a-v,t[6]=M+p*a,t[10]=o*c}else if(e.order==="ZXY"){const p=c*f,m=c*h,v=l*f,M=l*h;t[0]=p-M*a,t[4]=-o*h,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*f,t[9]=M-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const p=o*f,m=o*h,v=a*f,M=a*h;t[0]=c*f,t[4]=v*l-m,t[8]=p*l+M,t[1]=c*h,t[5]=M*l+p,t[9]=m*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const p=o*c,m=o*l,v=a*c,M=a*l;t[0]=c*f,t[4]=M-p*h,t[8]=v*h+m,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=m*h+v,t[10]=p-M*h}else if(e.order==="XZY"){const p=o*c,m=o*l,v=a*c,M=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=p*h+M,t[5]=o*f,t[9]=m*h-v,t[2]=v*h-m,t[6]=a*f,t[10]=M*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lx,e,Ix)}lookAt(e,t,n){const i=this.elements;return ki.subVectors(e,t),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),wr.crossVectors(n,ki),wr.lengthSq()===0&&(Math.abs(n.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),wr.crossVectors(n,ki)),wr.normalize(),il.crossVectors(ki,wr),i[0]=wr.x,i[4]=il.x,i[8]=ki.x,i[1]=wr.y,i[5]=il.y,i[9]=ki.y,i[2]=wr.z,i[6]=il.z,i[10]=ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],p=n[9],m=n[13],v=n[2],M=n[6],x=n[10],g=n[14],S=n[3],w=n[7],y=n[11],R=n[15],T=i[0],C=i[4],I=i[8],P=i[12],A=i[1],N=i[5],D=i[9],U=i[13],B=i[2],X=i[6],W=i[10],q=i[14],j=i[3],oe=i[7],ce=i[11],de=i[15];return r[0]=o*T+a*A+c*B+l*j,r[4]=o*C+a*N+c*X+l*oe,r[8]=o*I+a*D+c*W+l*ce,r[12]=o*P+a*U+c*q+l*de,r[1]=f*T+h*A+p*B+m*j,r[5]=f*C+h*N+p*X+m*oe,r[9]=f*I+h*D+p*W+m*ce,r[13]=f*P+h*U+p*q+m*de,r[2]=v*T+M*A+x*B+g*j,r[6]=v*C+M*N+x*X+g*oe,r[10]=v*I+M*D+x*W+g*ce,r[14]=v*P+M*U+x*q+g*de,r[3]=S*T+w*A+y*B+R*j,r[7]=S*C+w*N+y*X+R*oe,r[11]=S*I+w*D+y*W+R*ce,r[15]=S*P+w*U+y*q+R*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],p=e[10],m=e[14],v=e[3],M=e[7],x=e[11],g=e[15];return v*(+r*c*h-i*l*h-r*a*p+n*l*p+i*a*m-n*c*m)+M*(+t*c*m-t*l*p+r*o*p-i*o*m+i*l*f-r*c*f)+x*(+t*l*h-t*a*m-r*o*h+n*o*m+r*a*f-n*l*f)+g*(-i*a*f-t*c*h+t*a*p+i*o*h-n*o*p+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],p=e[10],m=e[11],v=e[12],M=e[13],x=e[14],g=e[15],S=h*x*l-M*p*l+M*c*m-a*x*m-h*c*g+a*p*g,w=v*p*l-f*x*l-v*c*m+o*x*m+f*c*g-o*p*g,y=f*M*l-v*h*l+v*a*m-o*M*m-f*a*g+o*h*g,R=v*h*c-f*M*c-v*a*p+o*M*p+f*a*x-o*h*x,T=t*S+n*w+i*y+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=S*C,e[1]=(M*p*r-h*x*r-M*i*m+n*x*m+h*i*g-n*p*g)*C,e[2]=(a*x*r-M*c*r+M*i*l-n*x*l-a*i*g+n*c*g)*C,e[3]=(h*c*r-a*p*r-h*i*l+n*p*l+a*i*m-n*c*m)*C,e[4]=w*C,e[5]=(f*x*r-v*p*r+v*i*m-t*x*m-f*i*g+t*p*g)*C,e[6]=(v*c*r-o*x*r-v*i*l+t*x*l+o*i*g-t*c*g)*C,e[7]=(o*p*r-f*c*r+f*i*l-t*p*l-o*i*m+t*c*m)*C,e[8]=y*C,e[9]=(v*h*r-f*M*r-v*n*m+t*M*m+f*n*g-t*h*g)*C,e[10]=(o*M*r-v*a*r+v*n*l-t*M*l-o*n*g+t*a*g)*C,e[11]=(f*a*r-o*h*r-f*n*l+t*h*l+o*n*m-t*a*m)*C,e[12]=R*C,e[13]=(f*M*i-v*h*i+v*n*p-t*M*p-f*n*x+t*h*x)*C,e[14]=(v*a*i-o*M*i-v*n*c+t*M*c+o*n*x-t*a*x)*C,e[15]=(o*h*i-f*a*i+f*n*c-t*h*c-o*n*p+t*a*p)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,f*a+n,f*c-i*o,0,l*c-i*a,f*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,h=a+a,p=r*l,m=r*f,v=r*h,M=o*f,x=o*h,g=a*h,S=c*l,w=c*f,y=c*h,R=n.x,T=n.y,C=n.z;return i[0]=(1-(M+g))*R,i[1]=(m+y)*R,i[2]=(v-w)*R,i[3]=0,i[4]=(m-y)*T,i[5]=(1-(p+g))*T,i[6]=(x+S)*T,i[7]=0,i[8]=(v+w)*C,i[9]=(x-S)*C,i[10]=(1-(p+M))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ao.set(i[0],i[1],i[2]).length();const o=Ao.set(i[4],i[5],i[6]).length(),a=Ao.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],hs.copy(this);const l=1/r,f=1/o,h=1/a;return hs.elements[0]*=l,hs.elements[1]*=l,hs.elements[2]*=l,hs.elements[4]*=f,hs.elements[5]*=f,hs.elements[6]*=f,hs.elements[8]*=h,hs.elements[9]*=h,hs.elements[10]*=h,t.setFromRotationMatrix(hs),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=cr){const c=this.elements,l=2*r/(t-e),f=2*r/(n-i),h=(t+e)/(t-e),p=(n+i)/(n-i);let m,v;if(a===cr)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ql)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=cr){const c=this.elements,l=1/(t-e),f=1/(n-i),h=1/(o-r),p=(t+e)*l,m=(n+i)*f;let v,M;if(a===cr)v=(o+r)*h,M=-2*h;else if(a===ql)v=r*h,M=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=M,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ao=new z,hs=new St,Lx=new z(0,0,0),Ix=new z(1,1,1),wr=new z,il=new z,ki=new z,Ip=new St,Dp=new Hs;class xs{constructor(e=0,t=0,n=0,i=xs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],f=i[9],h=i[2],p=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ip,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dp.setFromEuler(this),this.setFromQuaternion(Dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xs.DEFAULT_ORDER="XYZ";class qh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dx=0;const Np=new z,Ro=new Hs,tr=new St,sl=new z,Oa=new z,Nx=new z,Ux=new Hs,Up=new z(1,0,0),kp=new z(0,1,0),Fp=new z(0,0,1),zp={type:"added"},kx={type:"removed"},Co={type:"childadded",child:null},eu={type:"childremoved",child:null};class gn extends ma{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new z,t=new xs,n=new Hs,i=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new St},normalMatrix:{value:new zt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ro.setFromAxisAngle(e,t),this.quaternion.multiply(Ro),this}rotateOnWorldAxis(e,t){return Ro.setFromAxisAngle(e,t),this.quaternion.premultiply(Ro),this}rotateX(e){return this.rotateOnAxis(Up,e)}rotateY(e){return this.rotateOnAxis(kp,e)}rotateZ(e){return this.rotateOnAxis(Fp,e)}translateOnAxis(e,t){return Np.copy(e).applyQuaternion(this.quaternion),this.position.add(Np.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Up,e)}translateY(e){return this.translateOnAxis(kp,e)}translateZ(e){return this.translateOnAxis(Fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sl.copy(e):sl.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(Oa,sl,this.up):tr.lookAt(sl,Oa,this.up),this.quaternion.setFromRotationMatrix(tr),i&&(tr.extractRotation(i.matrixWorld),Ro.setFromRotationMatrix(tr),this.quaternion.premultiply(Ro.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zp),Co.child=e,this.dispatchEvent(Co),Co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kx),eu.child=e,this.dispatchEvent(eu),eu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zp),Co.child=e,this.dispatchEvent(Co),Co.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,Nx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,Ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),h=o(e.shapes),p=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}gn.DEFAULT_UP=new z(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ds=new z,nr=new z,tu=new z,ir=new z,Po=new z,Lo=new z,Op=new z,nu=new z,iu=new z,su=new z,ru=new Zt,ou=new Zt,au=new Zt;class Hi{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ds.subVectors(e,t),i.cross(ds);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ds.subVectors(i,t),nr.subVectors(n,t),tu.subVectors(e,t);const o=ds.dot(ds),a=ds.dot(nr),c=ds.dot(tu),l=nr.dot(nr),f=nr.dot(tu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const p=1/h,m=(l*c-a*f)*p,v=(o*f-a*c)*p;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,ir)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ir.x),c.addScaledVector(o,ir.y),c.addScaledVector(a,ir.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ru.setScalar(0),ou.setScalar(0),au.setScalar(0),ru.fromBufferAttribute(e,t),ou.fromBufferAttribute(e,n),au.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ru,r.x),o.addScaledVector(ou,r.y),o.addScaledVector(au,r.z),o}static isFrontFacing(e,t,n,i){return ds.subVectors(n,t),nr.subVectors(e,t),ds.cross(nr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ds.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),ds.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Hi.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Hi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Po.subVectors(i,n),Lo.subVectors(r,n),nu.subVectors(e,n);const c=Po.dot(nu),l=Lo.dot(nu);if(c<=0&&l<=0)return t.copy(n);iu.subVectors(e,i);const f=Po.dot(iu),h=Lo.dot(iu);if(f>=0&&h<=f)return t.copy(i);const p=c*h-f*l;if(p<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(Po,o);su.subVectors(e,r);const m=Po.dot(su),v=Lo.dot(su);if(v>=0&&m<=v)return t.copy(r);const M=m*l-c*v;if(M<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(Lo,a);const x=f*v-m*h;if(x<=0&&h-f>=0&&m-v>=0)return Op.subVectors(r,i),a=(h-f)/(h-f+(m-v)),t.copy(i).addScaledVector(Op,a);const g=1/(x+M+p);return o=M*g,a=p*g,t.copy(n).addScaledVector(Po,o).addScaledVector(Lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},rl={h:0,s:0,l:0};function cu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class ft{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,sn.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,sn.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=sn.workingColorSpace){if(e=Xh(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=cu(o,r,e+1/3),this.g=cu(o,r,e),this.b=cu(o,r,e-1/3)}return sn.toWorkingColorSpace(this,i),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const n=Um[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=Jo(e.r),this.g=Jo(e.g),this.b=Jo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return sn.fromWorkingColorSpace(di.copy(this),e),Math.round(Bt(di.r*255,0,255))*65536+Math.round(Bt(di.g*255,0,255))*256+Math.round(Bt(di.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=sn.workingColorSpace){sn.fromWorkingColorSpace(di.copy(this),t);const n=di.r,i=di.g,r=di.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=sn.workingColorSpace){return sn.fromWorkingColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=un){sn.fromWorkingColorSpace(di.copy(this),e);const t=di.r,n=di.g,i=di.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(rl);const n=rc(Sr.h,rl.h,t),i=rc(Sr.s,rl.s,t),r=rc(Sr.l,rl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const di=new ft;ft.NAMES=Um;let Fx=0;class Qi extends ma{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ko,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=Ou,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ko&&(n.blending=this.blending),this.side!==zs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zu&&(n.blendSrc=this.blendSrc),this.blendDst!==Ou&&(n.blendDst=this.blendDst),this.blendEquation!==Jr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ia&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ep&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pn extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=gm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Kn=new z,ol=new rt;class Sn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wh,this.updateRanges=[],this.gpuType=gs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ms(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),i=pn(i,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wh&&(e.usage=this.usage),e}}class km extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fm extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Jt extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let zx=0;const Xi=new St,lu=new gn,Io=new z,Fi=new Zn,Ba=new Zn,si=new z;class hn extends ma{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Im(e)?Fm:km)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new zt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xi.makeRotationFromQuaternion(e),this.applyMatrix4(Xi),this}rotateX(e){return Xi.makeRotationX(e),this.applyMatrix4(Xi),this}rotateY(e){return Xi.makeRotationY(e),this.applyMatrix4(Xi),this}rotateZ(e){return Xi.makeRotationZ(e),this.applyMatrix4(Xi),this}translate(e,t,n){return Xi.makeTranslation(e,t,n),this.applyMatrix4(Xi),this}scale(e,t,n){return Xi.makeScale(e,t,n),this.applyMatrix4(Xi),this}lookAt(e){return lu.lookAt(e),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Io).negate(),this.translate(Io.x,Io.y,Io.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Fi.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ba.setFromBufferAttribute(a),this.morphTargetsRelative?(si.addVectors(Fi.min,Ba.min),Fi.expandByPoint(si),si.addVectors(Fi.max,Ba.max),Fi.expandByPoint(si)):(Fi.expandByPoint(Ba.min),Fi.expandByPoint(Ba.max))}Fi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)si.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(si));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)si.fromBufferAttribute(a,l),c&&(Io.fromBufferAttribute(e,l),si.add(Io)),i=Math.max(i,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new z,c[I]=new z;const l=new z,f=new z,h=new z,p=new rt,m=new rt,v=new rt,M=new z,x=new z;function g(I,P,A){l.fromBufferAttribute(n,I),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,A),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,P),v.fromBufferAttribute(r,A),f.sub(l),h.sub(l),m.sub(p),v.sub(p);const N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(M.copy(f).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(N),x.copy(h).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(N),a[I].add(M),a[P].add(M),a[A].add(M),c[I].add(x),c[P].add(x),c[A].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,P=S.length;I<P;++I){const A=S[I],N=A.start,D=A.count;for(let U=N,B=N+D;U<B;U+=3)g(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const w=new z,y=new z,R=new z,T=new z;function C(I){R.fromBufferAttribute(i,I),T.copy(R);const P=a[I];w.copy(P),w.sub(R.multiplyScalar(R.dot(P))).normalize(),y.crossVectors(T,P);const N=y.dot(c[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,N)}for(let I=0,P=S.length;I<P;++I){const A=S[I],N=A.start,D=A.count;for(let U=N,B=N+D;U<B;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,f=new z,h=new z;if(e)for(let p=0,m=e.count;p<m;p+=3){const v=e.getX(p+0),M=e.getX(p+1),x=e.getX(p+2);i.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,x),f.subVectors(o,r),h.subVectors(i,r),f.cross(h),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,x),a.add(f),c.add(f),l.add(f),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),f.subVectors(o,r),h.subVectors(i,r),f.cross(h),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,h=a.normalized,p=new l.constructor(c.length*f);let m=0,v=0;for(let M=0,x=c.length;M<x;M++){a.isInterleavedBufferAttribute?m=c[M]*a.data.stride+a.offset:m=c[M]*f;for(let g=0;g<f;g++)p[v++]=l[m++]}return new Sn(p,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,h=l.length;f<h;f++){const p=l[f],m=e(p,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,p=l.length;h<p;h++){const m=l[h];f.push(m.toJSON(e.data))}f.length>0&&(i[c]=f,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const f=i[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],h=r[l];for(let p=0,m=h.length;p<m;p++)f.push(h[p].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bp=new St,Wr=new so,al=new vs,Hp=new z,cl=new z,ll=new z,fl=new z,fu=new z,ul=new z,Vp=new z,hl=new z;class ct extends gn{constructor(e=new hn,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){ul.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],h=r[c];f!==0&&(fu.fromBufferAttribute(h,e),o?ul.addScaledVector(fu,f):ul.addScaledVector(fu.sub(t),f))}t.add(ul)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),Wr.copy(e.ray).recast(e.near),!(al.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(al,Hp)===null||Wr.origin.distanceToSquared(Hp)>(e.far-e.near)**2))&&(Bp.copy(r).invert(),Wr.copy(e.ray).applyMatrix4(Bp),!(n.boundingBox!==null&&Wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wr)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=p.length;v<M;v++){const x=p[v],g=o[x.materialIndex],S=Math.max(x.start,m.start),w=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let y=S,R=w;y<R;y+=3){const T=a.getX(y),C=a.getX(y+1),I=a.getX(y+2);i=dl(this,g,e,n,l,f,h,T,C,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{const v=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let x=v,g=M;x<g;x+=3){const S=a.getX(x),w=a.getX(x+1),y=a.getX(x+2);i=dl(this,o,e,n,l,f,h,S,w,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,M=p.length;v<M;v++){const x=p[v],g=o[x.materialIndex],S=Math.max(x.start,m.start),w=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let y=S,R=w;y<R;y+=3){const T=y,C=y+1,I=y+2;i=dl(this,g,e,n,l,f,h,T,C,I),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{const v=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let x=v,g=M;x<g;x+=3){const S=x,w=x+1,y=x+2;i=dl(this,o,e,n,l,f,h,S,w,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}}function Ox(s,e,t,n,i,r,o,a){let c;if(e.side===Mi?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===zs,a),c===null)return null;hl.copy(a),hl.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(hl);return l<t.near||l>t.far?null:{distance:l,point:hl.clone(),object:s}}function dl(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,cl),s.getVertexPosition(c,ll),s.getVertexPosition(l,fl);const f=Ox(s,e,t,n,cl,ll,fl,Vp);if(f){const h=new z;Hi.getBarycoord(Vp,cl,ll,fl,h),i&&(f.uv=Hi.getInterpolatedAttribute(i,a,c,l,h,new rt)),r&&(f.uv1=Hi.getInterpolatedAttribute(r,a,c,l,h,new rt)),o&&(f.normal=Hi.getInterpolatedAttribute(o,a,c,l,h,new z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const p={a,b:c,c:l,normal:new z,materialIndex:0};Hi.getNormal(cl,ll,fl,p.normal),f.face=p,f.barycoord=h}return f}class ur extends hn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],h=[];let p=0,m=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,i,o,2),v("x","z","y",1,-1,e,n,-t,i,o,3),v("x","y","z",1,-1,e,t,n,i,r,4),v("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(h,2));function v(M,x,g,S,w,y,R,T,C,I,P){const A=y/C,N=R/I,D=y/2,U=R/2,B=T/2,X=C+1,W=I+1;let q=0,j=0;const oe=new z;for(let ce=0;ce<W;ce++){const de=ce*N-U;for(let Ne=0;Ne<X;Ne++){const We=Ne*A-D;oe[M]=We*S,oe[x]=de*w,oe[g]=B,l.push(oe.x,oe.y,oe.z),oe[M]=0,oe[x]=0,oe[g]=T>0?1:-1,f.push(oe.x,oe.y,oe.z),h.push(Ne/C),h.push(1-ce/I),q+=1}}for(let ce=0;ce<I;ce++)for(let de=0;de<C;de++){const Ne=p+de+X*ce,We=p+de+X*(ce+1),se=p+(de+1)+X*(ce+1),me=p+(de+1)+X*ce;c.push(Ne,We,me),c.push(We,se,me),j+=6}a.addGroup(m,j,P),m+=j,p+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function la(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function _i(s){const e={};for(let t=0;t<s.length;t++){const n=la(s[t]);for(const i in n)e[i]=n[i]}return e}function Bx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function zm(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:sn.workingColorSpace}const Hx={clone:la,merge:_i};var Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends Qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=Gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=Bx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Om extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=cr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Er=new z,Gp=new rt,Wp=new rt;class ri extends Om{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,Gp,Wp),t.subVectors(Wp,Gp)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sc*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Do=-90,No=1;class Wx extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ri(Do,No,e,t);i.layers=this.layers,this.add(i);const r=new ri(Do,No,e,t);r.layers=this.layers,this.add(r);const o=new ri(Do,No,e,t);o.layers=this.layers,this.add(o);const a=new ri(Do,No,e,t);a.layers=this.layers,this.add(a);const c=new ri(Do,No,e,t);c.layers=this.layers,this.add(c);const l=new ri(Do,No,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===cr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ql)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(h,p,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Bm extends Fn{constructor(e,t,n,i,r,o,a,c,l,f){e=e!==void 0?e:[],t=t!==void 0?t:sa,super(e,t,n,i,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xx extends zr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bm(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ur(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:la(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mi,blending:Ur});r.uniforms.tEquirect.value=t;const o=new ct(i,r),a=t.minFilter;return t.minFilter===ar&&(t.minFilter=Ii),new Wx(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class ga{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ft(e),this.near=t,this.far=n}clone(){return new ga(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hm extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Yh{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wh,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const vi=new z;class ro{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyMatrix4(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.applyNormalMatrix(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vi.fromBufferAttribute(this,t),vi.transformDirection(e),this.setXYZ(t,vi.x,vi.y,vi.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ms(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ms(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ms(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ms(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ms(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),i=pn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),i=pn(i,this.array),r=pn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ro(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Vm extends Qi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Uo;const Ha=new z,ko=new z,Fo=new z,zo=new rt,Va=new rt,Gm=new St,pl=new z,Ga=new z,ml=new z,Xp=new rt,uu=new rt,qp=new rt;class qx extends gn{constructor(e=new Vm){if(super(),this.isSprite=!0,this.type="Sprite",Uo===void 0){Uo=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yh(t,5);Uo.setIndex([0,1,2,0,2,3]),Uo.setAttribute("position",new ro(n,3,0,!1)),Uo.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=Uo,this.material=e,this.center=new rt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ko.setFromMatrixScale(this.matrixWorld),Gm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ko.multiplyScalar(-Fo.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;gl(pl.set(-.5,-.5,0),Fo,o,ko,i,r),gl(Ga.set(.5,-.5,0),Fo,o,ko,i,r),gl(ml.set(.5,.5,0),Fo,o,ko,i,r),Xp.set(0,0),uu.set(1,0),qp.set(1,1);let a=e.ray.intersectTriangle(pl,Ga,ml,!1,Ha);if(a===null&&(gl(Ga.set(-.5,.5,0),Fo,o,ko,i,r),uu.set(0,1),a=e.ray.intersectTriangle(pl,ml,Ga,!1,Ha),a===null))return;const c=e.ray.origin.distanceTo(Ha);c<e.near||c>e.far||t.push({distance:c,point:Ha.clone(),uv:Hi.getInterpolation(Ha,pl,Ga,ml,Xp,uu,qp,new rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function gl(s,e,t,n,i,r){zo.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Va.x=r*zo.x-i*zo.y,Va.y=i*zo.x+r*zo.y):Va.copy(zo),s.copy(e),s.x+=Va.x,s.y+=Va.y,s.applyMatrix4(Gm)}const Yp=new z,jp=new Zt,$p=new Zt,Yx=new z,Kp=new St,xl=new z,hu=new vs,Zp=new St,du=new so;class _c extends ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Yu,this.bindMatrix=new St,this.bindMatrixInverse=new St,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingBox.expandByPoint(xl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vs),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xl),this.boundingSphere.expandByPoint(xl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hu.copy(this.boundingSphere),hu.applyMatrix4(i),e.ray.intersectsSphere(hu)!==!1&&(Zp.copy(i).invert(),du.copy(e.ray).applyMatrix4(Zp),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,du)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Zt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Yu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===W1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;jp.fromBufferAttribute(i.attributes.skinIndex,e),$p.fromBufferAttribute(i.attributes.skinWeight,e),Yp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=$p.getComponent(r);if(o!==0){const a=jp.getComponent(r);Kp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Yx.copy(Yp).applyMatrix4(Kp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Wm extends gn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class jh extends Fn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=wi,f=wi,h,p){super(null,o,a,c,l,f,i,r,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jp=new St,jx=new St;class $h{constructor(e=[],t=[]){this.uuid=Ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new St)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new St;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:jx;Jp.multiplyMatrices(a,t[r]),Jp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new $h(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new jh(t,e,e,Zi,gs);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Wm),this.bones.push(o),this.boneInverses.push(new St().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Sh extends Sn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Oo=new St,Qp=new St,vl=[],e0=new Zn,$x=new St,Wa=new ct,Xa=new vs;class ts extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$x)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oo),e0.copy(e.boundingBox).applyMatrix4(Oo),this.boundingBox.union(e0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oo),Xa.copy(e.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(Xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Wa.geometry=this.geometry,Wa.material=this.material,Wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xa.copy(this.boundingSphere),Xa.applyMatrix4(n),e.ray.intersectsSphere(Xa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Oo),Qp.multiplyMatrices(n,Oo),Wa.matrixWorld=Qp,Wa.raycast(e,vl);for(let o=0,a=vl.length;o<a;o++){const c=vl[o];c.instanceId=r,c.object=this,t.push(c)}vl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new jh(new Float32Array(i*this.count),i,this.count,Kl,gs));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const pu=new z,Kx=new z,Zx=new zt;class Cr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=pu.subVectors(n,t).cross(Kx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(pu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zx.getNormalMatrix(e),i=this.coplanarPoint(pu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xr=new vs,yl=new z;class Zl{constructor(e=new Cr,t=new Cr,n=new Cr,i=new Cr,r=new Cr,o=new Cr){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cr){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],f=i[5],h=i[6],p=i[7],m=i[8],v=i[9],M=i[10],x=i[11],g=i[12],S=i[13],w=i[14],y=i[15];if(n[0].setComponents(c-r,p-l,x-m,y-g).normalize(),n[1].setComponents(c+r,p+l,x+m,y+g).normalize(),n[2].setComponents(c+o,p+f,x+v,y+S).normalize(),n[3].setComponents(c-o,p-f,x-v,y-S).normalize(),n[4].setComponents(c-a,p-h,x-M,y-w).normalize(),t===cr)n[5].setComponents(c+a,p+h,x+M,y+w).normalize();else if(t===ql)n[5].setComponents(a,h,M,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(yl.x=i.normal.x>0?e.max.x:e.min.x,yl.y=i.normal.y>0?e.max.y:e.min.y,yl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Jl extends Qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Yl=new z,jl=new z,t0=new St,qa=new so,_l=new vs,mu=new z,n0=new z;class Kh extends gn{constructor(e=new hn,t=new Jl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Yl.fromBufferAttribute(t,i-1),jl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yl.distanceTo(jl);e.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(i),_l.radius+=r,e.ray.intersectsSphere(_l)===!1)return;t0.copy(i).invert(),qa.copy(e.ray).applyMatrix4(t0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,p=n.attributes.position;if(f!==null){const m=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let M=m,x=v-1;M<x;M+=l){const g=f.getX(M),S=f.getX(M+1),w=bl(this,e,qa,c,g,S);w&&t.push(w)}if(this.isLineLoop){const M=f.getX(v-1),x=f.getX(m),g=bl(this,e,qa,c,M,x);g&&t.push(g)}}else{const m=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let M=m,x=v-1;M<x;M+=l){const g=bl(this,e,qa,c,M,M+1);g&&t.push(g)}if(this.isLineLoop){const M=bl(this,e,qa,c,v-1,m);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bl(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Yl.fromBufferAttribute(o,i),jl.fromBufferAttribute(o,r),t.distanceSqToSegment(Yl,jl,mu,n0)>n)return;mu.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(mu);if(!(c<e.near||c>e.far))return{distance:c,point:n0.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const i0=new z,s0=new z;class Zh extends Kh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)i0.fromBufferAttribute(t,i),s0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+i0.distanceTo(s0);e.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jx extends Kh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Xm extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const r0=new St,Eh=new so,Ml=new vs,wl=new z;class Jh extends gn{constructor(e=new hn,t=new Xm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(i),Ml.radius+=r,e.ray.intersectsSphere(Ml)===!1)return;r0.copy(i).invert(),Eh.copy(e.ray).applyMatrix4(r0);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const p=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let v=p,M=m;v<M;v++){const x=l.getX(v);wl.fromBufferAttribute(h,x),o0(wl,x,c,i,e,t,this)}}else{const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=p,M=m;v<M;v++)wl.fromBufferAttribute(h,v),o0(wl,v,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function o0(s,e,t,n,i,r,o){const a=Eh.distanceSqToPoint(s);if(a<t){const c=new z;Eh.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class it extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Qo extends Fn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qm extends Fn{constructor(e,t,n,i,r,o,a,c,l,f=Zo){if(f!==Zo&&f!==aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Zo&&(n=io),n===void 0&&f===aa&&(n=oa),super(null,i,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:wi,this.minFilter=c!==void 0?c:wi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Vs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const f=n[i],p=n[i+1]-f,m=(o-f)/p;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new rt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new z,i=[],r=[],o=[],a=new z,c=new St;for(let m=0;m<=e;m++){const v=m/e;i[m]=this.getTangentAt(v,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE;const f=Math.abs(i[0].x),h=Math.abs(i[0].y),p=Math.abs(i[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(i[m-1],i[m]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Bt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,v))}o[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(Bt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(i[v],m*v)),o[v].crossVectors(i[v],r[v])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Qh extends Vs{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new rt){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,m=l-this.aY;c=p*f-m*h+this.aX,l=p*h+m*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Qx extends Qh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ed(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,f,h){let p=(o-r)/l-(a-r)/(l+f)+(a-o)/f,m=(a-o)/f-(c-o)/(f+h)+(c-a)/h;p*=f,m*=f,i(o,a,p,m)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Sl=new z,gu=new ed,xu=new ed,vu=new ed;class ev extends Vs{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new z){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,f;this.closed||a>0?l=i[(a-1)%r]:(Sl.subVectors(i[0],i[1]).add(i[0]),l=Sl);const h=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?f=i[(a+2)%r]:(Sl.subVectors(i[r-1],i[r-2]).add(i[r-1]),f=Sl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(h),m),M=Math.pow(h.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(f),m);M<1e-4&&(M=1),v<1e-4&&(v=M),x<1e-4&&(x=M),gu.initNonuniformCatmullRom(l.x,h.x,p.x,f.x,v,M,x),xu.initNonuniformCatmullRom(l.y,h.y,p.y,f.y,v,M,x),vu.initNonuniformCatmullRom(l.z,h.z,p.z,f.z,v,M,x)}else this.curveType==="catmullrom"&&(gu.initCatmullRom(l.x,h.x,p.x,f.x,this.tension),xu.initCatmullRom(l.y,h.y,p.y,f.y,this.tension),vu.initCatmullRom(l.z,h.z,p.z,f.z,this.tension));return n.set(gu.calc(c),xu.calc(c),vu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new z().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function a0(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function tv(s,e){const t=1-s;return t*t*e}function nv(s,e){return 2*(1-s)*s*e}function iv(s,e){return s*s*e}function oc(s,e,t,n){return tv(s,e)+nv(s,t)+iv(s,n)}function sv(s,e){const t=1-s;return t*t*t*e}function rv(s,e){const t=1-s;return 3*t*t*s*e}function ov(s,e){return 3*(1-s)*s*s*e}function av(s,e){return s*s*s*e}function ac(s,e,t,n,i){return sv(s,e)+rv(s,t)+ov(s,n)+av(s,i)}class Ym extends Vs{constructor(e=new rt,t=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new rt){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ac(e,i.x,r.x,o.x,a.x),ac(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cv extends Vs{constructor(e=new z,t=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ac(e,i.x,r.x,o.x,a.x),ac(e,i.y,r.y,o.y,a.y),ac(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jm extends Vs{constructor(e=new rt,t=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new rt){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new rt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lv extends Vs{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $m extends Vs{constructor(e=new rt,t=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new rt){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(oc(e,i.x,r.x,o.x),oc(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fv extends Vs{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(oc(e,i.x,r.x,o.x),oc(e,i.y,r.y,o.y),oc(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Km extends Vs{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new rt){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],f=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(a0(a,c.x,l.x,f.x,h.x),a0(a,c.y,l.y,f.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new rt().fromArray(i))}return this}}var Th=Object.freeze({__proto__:null,ArcCurve:Qx,CatmullRomCurve3:ev,CubicBezierCurve:Ym,CubicBezierCurve3:cv,EllipseCurve:Qh,LineCurve:jm,LineCurve3:lv,QuadraticBezierCurve:$m,QuadraticBezierCurve3:fv,SplineCurve:Km});class uv extends Vs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Th[i.type]().fromJSON(i))}return this}}class c0 extends uv{constructor(e){super(),this.type="Path",this.currentPoint=new rt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new jm(this.currentPoint.clone(),new rt(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new $m(this.currentPoint.clone(),new rt(e,t),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Ym(this.currentPoint.clone(),new rt(e,t),new rt(n,i),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Km(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Qh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class td extends hn{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new z,f=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){const m=n+h/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[p]/e+1)/2,f.y=(o[p+1]/e+1)/2,c.push(f.x,f.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new td(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class es extends hn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const f=[],h=[],p=[],m=[];let v=0;const M=[],x=n/2;let g=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(p,3)),this.setAttribute("uv",new Jt(m,2));function S(){const y=new z,R=new z;let T=0;const C=(t-e)/n;for(let I=0;I<=r;I++){const P=[],A=I/r,N=A*(t-e)+e;for(let D=0;D<=i;D++){const U=D/i,B=U*c+a,X=Math.sin(B),W=Math.cos(B);R.x=N*X,R.y=-A*n+x,R.z=N*W,h.push(R.x,R.y,R.z),y.set(X,C,W).normalize(),p.push(y.x,y.y,y.z),m.push(U,1-A),P.push(v++)}M.push(P)}for(let I=0;I<i;I++)for(let P=0;P<r;P++){const A=M[P][I],N=M[P+1][I],D=M[P+1][I+1],U=M[P][I+1];(e>0||P!==0)&&(f.push(A,N,U),T+=3),(t>0||P!==r-1)&&(f.push(N,D,U),T+=3)}l.addGroup(g,T,0),g+=T}function w(y){const R=v,T=new rt,C=new z;let I=0;const P=y===!0?e:t,A=y===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,x*A,0),p.push(0,A,0),m.push(.5,.5),v++;const N=v;for(let D=0;D<=i;D++){const B=D/i*c+a,X=Math.cos(B),W=Math.sin(B);C.x=P*W,C.y=x*A,C.z=P*X,h.push(C.x,C.y,C.z),p.push(0,A,0),T.x=X*.5+.5,T.y=W*.5*A+.5,m.push(T.x,T.y),v++}for(let D=0;D<i;D++){const U=R+D,B=N+D;y===!0?f.push(B,B+1,U):f.push(B+1,B,U),I+=3}l.addGroup(g,I,y===!0?1:2),g+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ql extends es{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ql(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ef extends hn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),f(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const w=new z,y=new z,R=new z;for(let T=0;T<t.length;T+=3)m(t[T+0],w),m(t[T+1],y),m(t[T+2],R),c(w,y,R,S)}function c(S,w,y,R){const T=R+1,C=[];for(let I=0;I<=T;I++){C[I]=[];const P=S.clone().lerp(y,I/T),A=w.clone().lerp(y,I/T),N=T-I;for(let D=0;D<=N;D++)D===0&&I===T?C[I][D]=P:C[I][D]=P.clone().lerp(A,D/N)}for(let I=0;I<T;I++)for(let P=0;P<2*(T-I)-1;P++){const A=Math.floor(P/2);P%2===0?(p(C[I][A+1]),p(C[I+1][A]),p(C[I][A])):(p(C[I][A+1]),p(C[I+1][A+1]),p(C[I+1][A]))}}function l(S){const w=new z;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(S),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function f(){const S=new z;for(let w=0;w<r.length;w+=3){S.x=r[w+0],S.y=r[w+1],S.z=r[w+2];const y=x(S)/2/Math.PI+.5,R=g(S)/Math.PI+.5;o.push(y,1-R)}v(),h()}function h(){for(let S=0;S<o.length;S+=6){const w=o[S+0],y=o[S+2],R=o[S+4],T=Math.max(w,y,R),C=Math.min(w,y,R);T>.9&&C<.1&&(w<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function p(S){r.push(S.x,S.y,S.z)}function m(S,w){const y=S*3;w.x=e[y+0],w.y=e[y+1],w.z=e[y+2]}function v(){const S=new z,w=new z,y=new z,R=new z,T=new rt,C=new rt,I=new rt;for(let P=0,A=0;P<r.length;P+=9,A+=6){S.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),T.set(o[A+0],o[A+1]),C.set(o[A+2],o[A+3]),I.set(o[A+4],o[A+5]),R.copy(S).add(w).add(y).divideScalar(3);const N=x(R);M(T,A+0,S,N),M(C,A+2,w,N),M(I,A+4,y,N)}}function M(S,w,y,R){R<0&&S.x===1&&(o[w]=S.x-1),y.x===0&&y.z===0&&(o[w]=R/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ef(e.vertices,e.indices,e.radius,e.details)}}class tf extends c0{constructor(e){super(e),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new c0().fromJSON(i))}return this}}const hv={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Zm(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,f,h,p,m;if(n&&(r=xv(s,e,r,t)),s.length>80*t){a=l=s[0],c=f=s[1];for(let v=t;v<i;v+=t)h=s[v],p=s[v+1],h<a&&(a=h),p<c&&(c=p),h>l&&(l=h),p>f&&(f=p);m=Math.max(l-a,f-c),m=m!==0?32767/m:0}return mc(r,o,t,a,c,m,0),o}};function Zm(s,e,t,n,i){let r,o;if(i===Rv(s,e,t,n)>0)for(r=e;r<t;r+=n)o=l0(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=l0(r,s[r],s[r+1],o);return o&&nf(o,o.next)&&(xc(o),o=o.next),o}function oo(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(nf(t,t.next)||kn(t.prev,t,t.next)===0)){if(xc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function mc(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Mv(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?pv(s,n,i,r):dv(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),xc(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=mv(oo(s),e,t),mc(s,e,t,n,i,r,2)):o===2&&gv(s,e,t,n,i,r):mc(oo(s),e,t,n,i,r,1);break}}}function dv(s){const e=s.prev,t=s,n=s.next;if(kn(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,f=i<r?i<o?i:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,p=i>r?i>o?i:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l;let v=n.next;for(;v!==e;){if(v.x>=f&&v.x<=p&&v.y>=h&&v.y<=m&&qo(i,a,r,c,o,l,v.x,v.y)&&kn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function pv(s,e,t,n){const i=s.prev,r=s,o=s.next;if(kn(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,f=i.y,h=r.y,p=o.y,m=a<c?a<l?a:l:c<l?c:l,v=f<h?f<p?f:p:h<p?h:p,M=a>c?a>l?a:l:c>l?c:l,x=f>h?f>p?f:p:h>p?h:p,g=Ah(m,v,e,t,n),S=Ah(M,x,e,t,n);let w=s.prevZ,y=s.nextZ;for(;w&&w.z>=g&&y&&y.z<=S;){if(w.x>=m&&w.x<=M&&w.y>=v&&w.y<=x&&w!==i&&w!==o&&qo(a,f,c,h,l,p,w.x,w.y)&&kn(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=m&&y.x<=M&&y.y>=v&&y.y<=x&&y!==i&&y!==o&&qo(a,f,c,h,l,p,y.x,y.y)&&kn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=g;){if(w.x>=m&&w.x<=M&&w.y>=v&&w.y<=x&&w!==i&&w!==o&&qo(a,f,c,h,l,p,w.x,w.y)&&kn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=S;){if(y.x>=m&&y.x<=M&&y.y>=v&&y.y<=x&&y!==i&&y!==o&&qo(a,f,c,h,l,p,y.x,y.y)&&kn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function mv(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!nf(i,r)&&Jm(i,n,n.next,r)&&gc(i,r)&&gc(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),xc(n),xc(n.next),n=s=r),n=n.next}while(n!==s);return oo(n)}function gv(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ev(o,a)){let c=Qm(o,a);o=oo(o,o.next),c=oo(c,c.next),mc(o,e,t,n,i,r,0),mc(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function xv(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Zm(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Sv(l));for(i.sort(vv),r=0;r<i.length;r++)t=yv(i[r],t);return t}function vv(s,e){return s.x-e.x}function yv(s,e){const t=_v(s,e);if(!t)return e;const n=Qm(t,s);return oo(n,n.next),oo(t,t.next)}function _v(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const p=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>n&&(n=p,i=t.x<t.next.x?t:t.next,p===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let f=1/0,h;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&qo(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),gc(t,s)&&(h<f||h===f&&(t.x>i.x||t.x===i.x&&bv(i,t)))&&(i=t,f=h)),t=t.next;while(t!==a);return i}function bv(s,e){return kn(s.prev,s,e.prev)<0&&kn(e.next,s,s.next)<0}function Mv(s,e,t,n){let i=s;do i.z===0&&(i.z=Ah(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,wv(i)}function wv(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Ah(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Sv(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function qo(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ev(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Tv(s,e)&&(gc(s,e)&&gc(e,s)&&Av(s,e)&&(kn(s.prev,s,e.prev)||kn(s,e.prev,e))||nf(s,e)&&kn(s.prev,s,s.next)>0&&kn(e.prev,e,e.next)>0)}function kn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function nf(s,e){return s.x===e.x&&s.y===e.y}function Jm(s,e,t,n){const i=Tl(kn(s,e,t)),r=Tl(kn(s,e,n)),o=Tl(kn(t,n,s)),a=Tl(kn(t,n,e));return!!(i!==r&&o!==a||i===0&&El(s,t,e)||r===0&&El(s,n,e)||o===0&&El(t,s,n)||a===0&&El(t,e,n))}function El(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Tl(s){return s>0?1:s<0?-1:0}function Tv(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Jm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function gc(s,e){return kn(s.prev,s,s.next)<0?kn(s,e,s.next)>=0&&kn(s,s.prev,e)>=0:kn(s,e,s.prev)<0||kn(s,s.next,e)<0}function Av(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Qm(s,e){const t=new Rh(s.i,s.x,s.y),n=new Rh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function l0(s,e,t,n){const i=new Rh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function xc(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Rh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Rv(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class cc{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return cc.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];f0(e),u0(n,e);let o=e.length;t.forEach(f0);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,u0(n,t[c]);const a=hv.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function f0(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function u0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class bc extends hn{constructor(e=new tf([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Cv;let w,y=!1,R,T,C,I;g&&(w=g.getSpacedPoints(f),y=!0,p=!1,R=g.computeFrenetFrames(f,!1),T=new z,C=new z,I=new z),p||(x=0,m=0,v=0,M=0);const P=a.extractPoints(l);let A=P.shape;const N=P.holes;if(!cc.isClockWise(A)){A=A.reverse();for(let he=0,Ae=N.length;he<Ae;he++){const H=N[he];cc.isClockWise(H)&&(N[he]=H.reverse())}}const U=cc.triangulateShape(A,N),B=A;for(let he=0,Ae=N.length;he<Ae;he++){const H=N[he];A=A.concat(H)}function X(he,Ae,H){return Ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Ae,H)}const W=A.length,q=U.length;function j(he,Ae,H){let ge,_,ke;const Se=he.x-Ae.x,L=he.y-Ae.y,re=H.x-he.x,k=H.y-he.y,d=Se*Se+L*L,J=Se*k-L*re;if(Math.abs(J)>Number.EPSILON){const le=Math.sqrt(d),Re=Math.sqrt(re*re+k*k),_e=Ae.x-L/le,Ke=Ae.y+Se/le,Be=H.x-k/Re,be=H.y+re/Re,Ze=((Be-_e)*k-(be-Ke)*re)/(Se*k-L*re);ge=_e+Se*Ze-he.x,_=Ke+L*Ze-he.y;const Z=ge*ge+_*_;if(Z<=2)return new rt(ge,_);ke=Math.sqrt(Z/2)}else{let le=!1;Se>Number.EPSILON?re>Number.EPSILON&&(le=!0):Se<-Number.EPSILON?re<-Number.EPSILON&&(le=!0):Math.sign(L)===Math.sign(k)&&(le=!0),le?(ge=-L,_=Se,ke=Math.sqrt(d)):(ge=Se,_=L,ke=Math.sqrt(d/2))}return new rt(ge/ke,_/ke)}const oe=[];for(let he=0,Ae=B.length,H=Ae-1,ge=he+1;he<Ae;he++,H++,ge++)H===Ae&&(H=0),ge===Ae&&(ge=0),oe[he]=j(B[he],B[H],B[ge]);const ce=[];let de,Ne=oe.concat();for(let he=0,Ae=N.length;he<Ae;he++){const H=N[he];de=[];for(let ge=0,_=H.length,ke=_-1,Se=ge+1;ge<_;ge++,ke++,Se++)ke===_&&(ke=0),Se===_&&(Se=0),de[ge]=j(H[ge],H[ke],H[Se]);ce.push(de),Ne=Ne.concat(de)}for(let he=0;he<x;he++){const Ae=he/x,H=m*Math.cos(Ae*Math.PI/2),ge=v*Math.sin(Ae*Math.PI/2)+M;for(let _=0,ke=B.length;_<ke;_++){const Se=X(B[_],oe[_],ge);te(Se.x,Se.y,-H)}for(let _=0,ke=N.length;_<ke;_++){const Se=N[_];de=ce[_];for(let L=0,re=Se.length;L<re;L++){const k=X(Se[L],de[L],ge);te(k.x,k.y,-H)}}}const We=v+M;for(let he=0;he<W;he++){const Ae=p?X(A[he],Ne[he],We):A[he];y?(C.copy(R.normals[0]).multiplyScalar(Ae.x),T.copy(R.binormals[0]).multiplyScalar(Ae.y),I.copy(w[0]).add(C).add(T),te(I.x,I.y,I.z)):te(Ae.x,Ae.y,0)}for(let he=1;he<=f;he++)for(let Ae=0;Ae<W;Ae++){const H=p?X(A[Ae],Ne[Ae],We):A[Ae];y?(C.copy(R.normals[he]).multiplyScalar(H.x),T.copy(R.binormals[he]).multiplyScalar(H.y),I.copy(w[he]).add(C).add(T),te(I.x,I.y,I.z)):te(H.x,H.y,h/f*he)}for(let he=x-1;he>=0;he--){const Ae=he/x,H=m*Math.cos(Ae*Math.PI/2),ge=v*Math.sin(Ae*Math.PI/2)+M;for(let _=0,ke=B.length;_<ke;_++){const Se=X(B[_],oe[_],ge);te(Se.x,Se.y,h+H)}for(let _=0,ke=N.length;_<ke;_++){const Se=N[_];de=ce[_];for(let L=0,re=Se.length;L<re;L++){const k=X(Se[L],de[L],ge);y?te(k.x,k.y+w[f-1].y,w[f-1].x+H):te(k.x,k.y,h+H)}}}se(),me();function se(){const he=i.length/3;if(p){let Ae=0,H=W*Ae;for(let ge=0;ge<q;ge++){const _=U[ge];ye(_[2]+H,_[1]+H,_[0]+H)}Ae=f+x*2,H=W*Ae;for(let ge=0;ge<q;ge++){const _=U[ge];ye(_[0]+H,_[1]+H,_[2]+H)}}else{for(let Ae=0;Ae<q;Ae++){const H=U[Ae];ye(H[2],H[1],H[0])}for(let Ae=0;Ae<q;Ae++){const H=U[Ae];ye(H[0]+W*f,H[1]+W*f,H[2]+W*f)}}n.addGroup(he,i.length/3-he,0)}function me(){const he=i.length/3;let Ae=0;ee(B,Ae),Ae+=B.length;for(let H=0,ge=N.length;H<ge;H++){const _=N[H];ee(_,Ae),Ae+=_.length}n.addGroup(he,i.length/3-he,1)}function ee(he,Ae){let H=he.length;for(;--H>=0;){const ge=H;let _=H-1;_<0&&(_=he.length-1);for(let ke=0,Se=f+x*2;ke<Se;ke++){const L=W*ke,re=W*(ke+1),k=Ae+ge+L,d=Ae+_+L,J=Ae+_+re,le=Ae+ge+re;De(k,d,J,le)}}}function te(he,Ae,H){c.push(he),c.push(Ae),c.push(H)}function ye(he,Ae,H){Ge(he),Ge(Ae),Ge(H);const ge=i.length/3,_=S.generateTopUV(n,i,ge-3,ge-2,ge-1);qe(_[0]),qe(_[1]),qe(_[2])}function De(he,Ae,H,ge){Ge(he),Ge(Ae),Ge(ge),Ge(Ae),Ge(H),Ge(ge);const _=i.length/3,ke=S.generateSideWallUV(n,i,_-6,_-3,_-2,_-1);qe(ke[0]),qe(ke[1]),qe(ke[3]),qe(ke[1]),qe(ke[2]),qe(ke[3])}function Ge(he){i.push(c[he*3+0]),i.push(c[he*3+1]),i.push(c[he*3+2])}function qe(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Pv(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Th[i.type]().fromJSON(i)),new bc(n,e.options)}}const Cv={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],f=e[i*3+1];return[new rt(r,o),new rt(a,c),new rt(l,f)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],f=e[n*3+1],h=e[n*3+2],p=e[i*3],m=e[i*3+1],v=e[i*3+2],M=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new rt(o,1-c),new rt(l,1-h),new rt(p,1-v),new rt(M,1-g)]:[new rt(a,1-c),new rt(f,1-h),new rt(m,1-v),new rt(x,1-g)]}};function Pv(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class nd extends ef{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nd(e.radius,e.detail)}}class Mc extends ef{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mc(e.radius,e.detail)}}class fr extends hn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,f=c+1,h=e/a,p=t/c,m=[],v=[],M=[],x=[];for(let g=0;g<f;g++){const S=g*p-o;for(let w=0;w<l;w++){const y=w*h-r;v.push(y,-S,0),M.push(0,0,1),x.push(w/a),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let S=0;S<a;S++){const w=S+l*g,y=S+l*(g+1),R=S+1+l*(g+1),T=S+1+l*g;m.push(w,y,T),m.push(y,R,T)}this.setIndex(m),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(M,3)),this.setAttribute("uv",new Jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.width,e.height,e.widthSegments,e.heightSegments)}}class wc extends hn{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],f=[];let h=e;const p=(t-e)/i,m=new z,v=new rt;for(let M=0;M<=i;M++){for(let x=0;x<=n;x++){const g=r+x/n*o;m.x=h*Math.cos(g),m.y=h*Math.sin(g),c.push(m.x,m.y,m.z),l.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,f.push(v.x,v.y)}h+=p}for(let M=0;M<i;M++){const x=M*(n+1);for(let g=0;g<n;g++){const S=g+x,w=S,y=S+n+1,R=S+n+2,T=S+1;a.push(w,y,T),a.push(y,R,T)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ao extends hn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],h=new z,p=new z,m=[],v=[],M=[],x=[];for(let g=0;g<=n;g++){const S=[],w=g/n;let y=0;g===0&&o===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){const T=R/t;h.x=-e*Math.cos(i+T*r)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(i+T*r)*Math.sin(o+w*a),v.push(h.x,h.y,h.z),p.copy(h).normalize(),M.push(p.x,p.y,p.z),x.push(T+y,1-w),S.push(l++)}f.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){const w=f[g][S+1],y=f[g][S],R=f[g+1][S],T=f[g+1][S+1];(g!==0||o>0)&&m.push(w,y,T),(g!==n-1||c<Math.PI)&&m.push(y,R,T)}this.setIndex(m),this.setAttribute("position",new Jt(v,3)),this.setAttribute("normal",new Jt(M,3)),this.setAttribute("uv",new Jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ea extends hn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],f=new z,h=new z,p=new z;for(let m=0;m<=n;m++)for(let v=0;v<=i;v++){const M=v/i*r,x=m/n*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(M),h.y=(e+t*Math.cos(x))*Math.sin(M),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),p.subVectors(h,f).normalize(),c.push(p.x,p.y,p.z),l.push(v/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=i;v++){const M=(i+1)*m+v-1,x=(i+1)*(m-1)+v-1,g=(i+1)*(m-1)+v,S=(i+1)*m+v;o.push(M,x,S),o.push(x,g,S)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Yn extends Qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pm,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gs extends Yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lv extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Iv extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Al(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Dv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Nv(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function h0(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function eg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Sc{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Uv extends Sc{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mp,endingEnd:Mp}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case wp:r=e,a=2*t-n;break;case Sp:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wp:o=e,c=2*n-t;break;case Sp:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,m=this._weightNext,v=(n-t)/(i-t),M=v*v,x=M*v,g=-p*x+2*p*M-p*v,S=(1+p)*x+(-1.5-2*p)*M+(-.5+p)*v+1,w=(-1-m)*x+(1.5+m)*M+.5*v,y=m*x-m*M;for(let R=0;R!==a;++R)r[R]=g*o[f+R]+S*o[l+R]+w*o[c+R]+y*o[h+R];return r}}class kv extends Sc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(i-t),h=1-f;for(let p=0;p!==a;++p)r[p]=o[l+p]*h+o[c+p]*f;return r}}class Fv extends Sc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ws{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Al(t,this.TimeBufferType),this.values=Al(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Al(e.times,Array),values:Al(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hc:t=this.InterpolantFactoryMethodDiscrete;break;case dc:t=this.InterpolantFactoryMethodLinear;break;case Xf:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hc;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return Xf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Dv(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xf,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,p=h-n,m=h+n;for(let v=0;v!==n;++v){const M=t[h+v];if(M!==t[p+v]||M!==t[m+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Ws.prototype.TimeBufferType=Float32Array;Ws.prototype.ValueBufferType=Float32Array;Ws.prototype.DefaultInterpolation=dc;class xa extends Ws{constructor(e,t,n){super(e,t,n)}}xa.prototype.ValueTypeName="bool";xa.prototype.ValueBufferType=Array;xa.prototype.DefaultInterpolation=hc;xa.prototype.InterpolantFactoryMethodLinear=void 0;xa.prototype.InterpolantFactoryMethodSmooth=void 0;class tg extends Ws{}tg.prototype.ValueTypeName="color";class fa extends Ws{}fa.prototype.ValueTypeName="number";class zv extends Sc{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let f=l+a;l!==f;l+=4)Hs.slerpFlat(r,0,o,l-a,o,l,c);return r}}class ua extends Ws{InterpolantFactoryMethodLinear(e){return new zv(this.times,this.values,this.getValueSize(),e)}}ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;class va extends Ws{constructor(e,t,n){super(e,t,n)}}va.prototype.ValueTypeName="string";va.prototype.ValueBufferType=Array;va.prototype.DefaultInterpolation=hc;va.prototype.InterpolantFactoryMethodLinear=void 0;va.prototype.InterpolantFactoryMethodSmooth=void 0;class ha extends Ws{}ha.prototype.ValueTypeName="vector";class Ov{constructor(e="",t=-1,n=[],i=X1){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ji(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Hv(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ws.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const f=Nv(c);c=h0(c,1,f),l=h0(l,1,f),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new fa(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],f=l.name.match(r);if(f&&f.length>1){const h=f[1];let p=i[h];p||(i[h]=p=[]),p.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,p,m,v,M){if(m.length!==0){const x=[],g=[];eg(m,x,g,v),x.length!==0&&M.push(new h(p,x,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const p=l[h].keys;if(!(!p||p.length===0))if(p[0].morphTargets){const m={};let v;for(v=0;v<p.length;v++)if(p[v].morphTargets)for(let M=0;M<p[v].morphTargets.length;M++)m[p[v].morphTargets[M]]=-1;for(const M in m){const x=[],g=[];for(let S=0;S!==p[v].morphTargets.length;++S){const w=p[v];x.push(w.time),g.push(w.morphTarget===M?1:0)}i.push(new fa(".morphTargetInfluence["+M+"]",x,g))}c=m.length*o}else{const m=".bones["+t[h].name+"]";n(ha,m+".position",p,"pos",i),n(ua,m+".quaternion",p,"rot",i),n(ha,m+".scale",p,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Bv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fa;case"vector":case"vector2":case"vector3":case"vector4":return ha;case"color":return tg;case"quaternion":return ua;case"bool":case"boolean":return xa;case"string":return va}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Hv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Bv(s.type);if(s.times===void 0){const t=[],n=[];eg(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Nr={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Vv{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){a++,r===!1&&i.onStart!==void 0&&i.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){const h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,p=l.length;h<p;h+=2){const m=l[h],v=l[h+1];if(m.global&&(m.lastIndex=0),m.test(f))return v}return null}}}const Gv=new Vv;class ya{constructor(e){this.manager=e!==void 0?e:Gv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ya.DEFAULT_MATERIAL_NAME="__DEFAULT";const sr={};class Wv extends Error{constructor(e,t){super(e),this.response=t}}class ng extends ya{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Nr.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(sr[e]!==void 0){sr[e].push({onLoad:t,onProgress:n,onError:i});return}sr[e]=[],sr[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const f=sr[e],h=l.body.getReader(),p=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=p?parseInt(p):0,v=m!==0;let M=0;const x=new ReadableStream({start(g){S();function S(){h.read().then(({done:w,value:y})=>{if(w)g.close();else{M+=y.byteLength;const R=new ProgressEvent("progress",{lengthComputable:v,loaded:M,total:m});for(let T=0,C=f.length;T<C;T++){const I=f[T];I.onProgress&&I.onProgress(R)}g.enqueue(y),S()}},w=>{g.error(w)})}}});return new Response(x)}else throw new Wv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return l.json();default:if(a===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),p=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(p);return l.arrayBuffer().then(v=>m.decode(v))}}}).then(l=>{Nr.add(e,l);const f=sr[e];delete sr[e];for(let h=0,p=f.length;h<p;h++){const m=f[h];m.onLoad&&m.onLoad(l)}}).catch(l=>{const f=sr[e];if(f===void 0)throw this.manager.itemError(e),l;delete sr[e];for(let h=0,p=f.length;h<p;h++){const m=f[h];m.onError&&m.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Xv extends ya{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Nr.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=pc("img");function c(){f(),Nr.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){f(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class id extends ya{constructor(e){super(e)}load(e,t,n,i){const r=new Fn,o=new Xv(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Ec extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class vc extends Ec{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const yu=new St,d0=new z,p0=new z;class sd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zl,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;d0.setFromMatrixPosition(e.matrixWorld),t.position.copy(d0),p0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(p0),t.updateMatrixWorld(),yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qv extends sd{constructor(){super(new ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ca*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Yv extends Ec{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new qv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const m0=new St,Ya=new z,_u=new z;class jv extends sd{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new Zt(2,1,1,1),new Zt(0,1,1,1),new Zt(3,1,1,1),new Zt(1,1,1,1),new Zt(3,0,1,1),new Zt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ya.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ya),_u.copy(n.position),_u.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(_u),n.updateMatrixWorld(),i.makeTranslation(-Ya.x,-Ya.y,-Ya.z),m0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(m0)}}class ig extends Ec{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class rd extends Om{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $v extends sd{constructor(){super(new rd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fr extends Ec{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new $v}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class lc{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Kv extends hn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Zv extends ya{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Nr.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Nr.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Nr.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Nr.add(e,c),r.manager.itemStart(e)}}class Jv extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const od="\\[\\]\\.:\\/",Qv=new RegExp("["+od+"]","g"),ad="[^"+od+"]",ey="[^"+od.replace("\\.","")+"]",ty=/((?:WC+[\/:])*)/.source.replace("WC",ad),ny=/(WCOD+)?/.source.replace("WCOD",ey),iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ad),sy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ad),ry=new RegExp("^"+ty+ny+iy+sy+"$"),oy=["material","materials","bones","map"];class ay{constructor(e,t,n){const i=n||mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mn{constructor(e,t,n){this.path=t,this.parsedPath=n||mn.parseTrackName(t),this.node=mn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mn.Composite(e,t,n):new mn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qv,"")}static parseTrackName(e){const t=ry.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);oy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=mn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mn.Composite=ay;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class cy extends Yh{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const g0=new St;class ly{constructor(e,t,n=0,i=1/0){this.ray=new so(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new qh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return g0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(g0),this}intersectObject(e,t=!0,n=[]){return Ch(e,this,n,t),n.sort(x0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ch(e[i],this,n,t);return n.sort(x0),n}}function x0(s,e){return s.distance-e.distance}function Ch(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)Ch(r[o],e,t,!0)}}function v0(s,e,t,n){const i=fy(n);switch(t){case wm:return s*e;case Em:return s*e;case Tm:return s*e*2;case Kl:return s*e/i.components*i.byteLength;case Vh:return s*e/i.components*i.byteLength;case Am:return s*e*2/i.components*i.byteLength;case Gh:return s*e*2/i.components*i.byteLength;case Sm:return s*e*3/i.components*i.byteLength;case Zi:return s*e*4/i.components*i.byteLength;case Wh:return s*e*4/i.components*i.byteLength;case kl:case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zl:case Ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zu:case Qu:return Math.max(s,16)*Math.max(e,8)/4;case Ku:case Ju:return Math.max(s,8)*Math.max(e,8)/2;case eh:case th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case rh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case oh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ah:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ch:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case lh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case fh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case dh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ph:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Bl:case xh:case vh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Rm:case yh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case _h:case bh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fy(s){switch(s){case Bs:case _m:return{byteLength:1,components:1};case uc:case bm:case pa:return{byteLength:2,components:1};case Bh:case Hh:return{byteLength:2,components:4};case io:case Oh:case gs:return{byteLength:4,components:1};case Mm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fh);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sg(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function uy(s){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,h=l.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,l,f),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const f=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,f);else{h.sort((m,v)=>m.start-v.start);let p=0;for(let m=1;m<h.length;m++){const v=h[p],M=h[m];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++p,h[p]=M)}h.length=p+1;for(let m=0,v=h.length;m<v;m++){const M=h[m];s.bufferSubData(l,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var hy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dy=`#ifdef USE_ALPHAHASH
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
#endif`,py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,my=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vy=`#ifdef USE_AOMAP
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
#endif`,yy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_y=`#ifdef USE_BATCHING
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
#endif`,by=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,My=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ey=`#ifdef USE_IRIDESCENCE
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
#endif`,Ty=`#ifdef USE_BUMPMAP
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
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uy=`#define PI 3.141592653589793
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
} // validated`,ky=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fy=`vec3 transformedNormal = objectNormal;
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
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,By=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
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
#endif`,$y=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ky=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qy=`#ifdef USE_GRADIENTMAP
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
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,f_=`struct PhysicalMaterial {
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
}`,u_=`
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,__=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,M_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,U_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e2=`#ifdef USE_SKINNING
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
#endif`,t2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r2=`#ifdef USE_TRANSMISSION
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
#endif`,o2=`#ifdef USE_TRANSMISSION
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h2=`uniform sampler2D t2D;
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
}`,d2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x2=`#include <common>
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
}`,v2=`#if DEPTH_PACKING == 3200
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
}`,y2=`#define DISTANCE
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
}`,_2=`#define DISTANCE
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
}`,b2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w2=`uniform float scale;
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
}`,S2=`uniform vec3 diffuse;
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
}`,E2=`#include <common>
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
}`,T2=`uniform vec3 diffuse;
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
}`,A2=`#define LAMBERT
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
}`,R2=`#define LAMBERT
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
}`,C2=`#define MATCAP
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
}`,P2=`#define MATCAP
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
}`,L2=`#define NORMAL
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
}`,I2=`#define NORMAL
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
}`,D2=`#define PHONG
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
}`,N2=`#define PHONG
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
}`,U2=`#define STANDARD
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
}`,k2=`#define STANDARD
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
}`,F2=`#define TOON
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
}`,z2=`#define TOON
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
}`,O2=`uniform float size;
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
}`,B2=`uniform vec3 diffuse;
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
}`,H2=`#include <common>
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
}`,V2=`uniform vec3 color;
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
}`,G2=`uniform float rotation;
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
}`,W2=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:hy,alphahash_pars_fragment:dy,alphamap_fragment:py,alphamap_pars_fragment:my,alphatest_fragment:gy,alphatest_pars_fragment:xy,aomap_fragment:vy,aomap_pars_fragment:yy,batching_pars_vertex:_y,batching_vertex:by,begin_vertex:My,beginnormal_vertex:wy,bsdfs:Sy,iridescence_fragment:Ey,bumpmap_pars_fragment:Ty,clipping_planes_fragment:Ay,clipping_planes_pars_fragment:Ry,clipping_planes_pars_vertex:Cy,clipping_planes_vertex:Py,color_fragment:Ly,color_pars_fragment:Iy,color_pars_vertex:Dy,color_vertex:Ny,common:Uy,cube_uv_reflection_fragment:ky,defaultnormal_vertex:Fy,displacementmap_pars_vertex:zy,displacementmap_vertex:Oy,emissivemap_fragment:By,emissivemap_pars_fragment:Hy,colorspace_fragment:Vy,colorspace_pars_fragment:Gy,envmap_fragment:Wy,envmap_common_pars_fragment:Xy,envmap_pars_fragment:qy,envmap_pars_vertex:Yy,envmap_physical_pars_fragment:s_,envmap_vertex:jy,fog_vertex:$y,fog_pars_vertex:Ky,fog_fragment:Zy,fog_pars_fragment:Jy,gradientmap_pars_fragment:Qy,lightmap_pars_fragment:e_,lights_lambert_fragment:t_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:o_,lights_phong_fragment:a_,lights_phong_pars_fragment:c_,lights_physical_fragment:l_,lights_physical_pars_fragment:f_,lights_fragment_begin:u_,lights_fragment_maps:h_,lights_fragment_end:d_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:x_,map_fragment:v_,map_pars_fragment:y_,map_particle_fragment:__,map_particle_pars_fragment:b_,metalnessmap_fragment:M_,metalnessmap_pars_fragment:w_,morphinstance_vertex:S_,morphcolor_vertex:E_,morphnormal_vertex:T_,morphtarget_pars_vertex:A_,morphtarget_vertex:R_,normal_fragment_begin:C_,normal_fragment_maps:P_,normal_pars_fragment:L_,normal_pars_vertex:I_,normal_vertex:D_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:U_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:F_,iridescence_pars_fragment:z_,opaque_fragment:O_,packing:B_,premultiplied_alpha_fragment:H_,project_vertex:V_,dithering_fragment:G_,dithering_pars_fragment:W_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:j_,shadowmap_vertex:$_,shadowmask_pars_fragment:K_,skinbase_vertex:Z_,skinning_pars_vertex:J_,skinning_vertex:Q_,skinnormal_vertex:e2,specularmap_fragment:t2,specularmap_pars_fragment:n2,tonemapping_fragment:i2,tonemapping_pars_fragment:s2,transmission_fragment:r2,transmission_pars_fragment:o2,uv_pars_fragment:a2,uv_pars_vertex:c2,uv_vertex:l2,worldpos_vertex:f2,background_vert:u2,background_frag:h2,backgroundCube_vert:d2,backgroundCube_frag:p2,cube_vert:m2,cube_frag:g2,depth_vert:x2,depth_frag:v2,distanceRGBA_vert:y2,distanceRGBA_frag:_2,equirect_vert:b2,equirect_frag:M2,linedashed_vert:w2,linedashed_frag:S2,meshbasic_vert:E2,meshbasic_frag:T2,meshlambert_vert:A2,meshlambert_frag:R2,meshmatcap_vert:C2,meshmatcap_frag:P2,meshnormal_vert:L2,meshnormal_frag:I2,meshphong_vert:D2,meshphong_frag:N2,meshphysical_vert:U2,meshphysical_frag:k2,meshtoon_vert:F2,meshtoon_frag:z2,points_vert:O2,points_frag:B2,shadow_vert:H2,shadow_frag:V2,sprite_vert:G2,sprite_frag:W2},lt={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Fs={basic:{uniforms:_i([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:_i([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:_i([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:_i([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:_i([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new ft(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:_i([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:_i([lt.points,lt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:_i([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:_i([lt.common,lt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:_i([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:_i([lt.sprite,lt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:_i([lt.common,lt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:_i([lt.lights,lt.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Fs.physical={uniforms:_i([Fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Rl={r:0,b:0,g:0},qr=new xs,X2=new St;function q2(s,e,t,n,i,r,o){const a=new ft(0);let c=r===!0?0:1,l,f,h=null,p=0,m=null;function v(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function M(w){let y=!1;const R=v(w);R===null?g(a,c):R&&R.isColor&&(g(R,1),y=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(w,y){const R=v(y);R&&(R.isCubeTexture||R.mapping===$l)?(f===void 0&&(f=new ct(new ur(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:la(Fs.backgroundCube.uniforms),vertexShader:Fs.backgroundCube.vertexShader,fragmentShader:Fs.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),qr.copy(y.backgroundRotation),qr.x*=-1,qr.y*=-1,qr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(qr.y*=-1,qr.z*=-1),f.material.uniforms.envMap.value=R,f.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(X2.makeRotationFromEuler(qr)),f.material.toneMapped=sn.getTransfer(R.colorSpace)!==_n,(h!==R||p!==R.version||m!==s.toneMapping)&&(f.material.needsUpdate=!0,h=R,p=R.version,m=s.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new ct(new fr(2,2),new Jn({name:"BackgroundMaterial",uniforms:la(Fs.background.uniforms),vertexShader:Fs.background.vertexShader,fragmentShader:Fs.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=sn.getTransfer(R.colorSpace)!==_n,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||p!==R.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,h=R,p=R.version,m=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,y){w.getRGB(Rl,zm(s)),n.buffers.color.setClear(Rl.r,Rl.g,Rl.b,y,o)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),c=y,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,g(a,c)},render:M,addToRenderList:x,dispose:S}}function Y2(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null);let r=i,o=!1;function a(A,N,D,U,B){let X=!1;const W=h(U,D,N);r!==W&&(r=W,l(r.object)),X=m(A,U,D,B),X&&v(A,U,D,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(A,N,D,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(A){return s.bindVertexArray(A)}function f(A){return s.deleteVertexArray(A)}function h(A,N,D){const U=D.wireframe===!0;let B=n[A.id];B===void 0&&(B={},n[A.id]=B);let X=B[N.id];X===void 0&&(X={},B[N.id]=X);let W=X[U];return W===void 0&&(W=p(c()),X[U]=W),W}function p(A){const N=[],D=[],U=[];for(let B=0;B<t;B++)N[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:U,object:A,attributes:{},index:null}}function m(A,N,D,U){const B=r.attributes,X=N.attributes;let W=0;const q=D.getAttributes();for(const j in q)if(q[j].location>=0){const ce=B[j];let de=X[j];if(de===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(de=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(de=A.instanceColor)),ce===void 0||ce.attribute!==de||de&&ce.data!==de.data)return!0;W++}return r.attributesNum!==W||r.index!==U}function v(A,N,D,U){const B={},X=N.attributes;let W=0;const q=D.getAttributes();for(const j in q)if(q[j].location>=0){let ce=X[j];ce===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor));const de={};de.attribute=ce,ce&&ce.data&&(de.data=ce.data),B[j]=de,W++}r.attributes=B,r.attributesNum=W,r.index=U}function M(){const A=r.newAttributes;for(let N=0,D=A.length;N<D;N++)A[N]=0}function x(A){g(A,0)}function g(A,N){const D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[A]=1,U[A]===0&&(s.enableVertexAttribArray(A),U[A]=1),B[A]!==N&&(s.vertexAttribDivisor(A,N),B[A]=N)}function S(){const A=r.newAttributes,N=r.enabledAttributes;for(let D=0,U=N.length;D<U;D++)N[D]!==A[D]&&(s.disableVertexAttribArray(D),N[D]=0)}function w(A,N,D,U,B,X,W){W===!0?s.vertexAttribIPointer(A,N,D,B,X):s.vertexAttribPointer(A,N,D,U,B,X)}function y(A,N,D,U){M();const B=U.attributes,X=D.getAttributes(),W=N.defaultAttributeValues;for(const q in X){const j=X[q];if(j.location>=0){let oe=B[q];if(oe===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(oe=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(oe=A.instanceColor)),oe!==void 0){const ce=oe.normalized,de=oe.itemSize,Ne=e.get(oe);if(Ne===void 0)continue;const We=Ne.buffer,se=Ne.type,me=Ne.bytesPerElement,ee=se===s.INT||se===s.UNSIGNED_INT||oe.gpuType===Oh;if(oe.isInterleavedBufferAttribute){const te=oe.data,ye=te.stride,De=oe.offset;if(te.isInstancedInterleavedBuffer){for(let Ge=0;Ge<j.locationSize;Ge++)g(j.location+Ge,te.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ge=0;Ge<j.locationSize;Ge++)x(j.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,We);for(let Ge=0;Ge<j.locationSize;Ge++)w(j.location+Ge,de/j.locationSize,se,ce,ye*me,(De+de/j.locationSize*Ge)*me,ee)}else{if(oe.isInstancedBufferAttribute){for(let te=0;te<j.locationSize;te++)g(j.location+te,oe.meshPerAttribute);A.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let te=0;te<j.locationSize;te++)x(j.location+te);s.bindBuffer(s.ARRAY_BUFFER,We);for(let te=0;te<j.locationSize;te++)w(j.location+te,de/j.locationSize,se,ce,de*me,de/j.locationSize*te*me,ee)}}else if(W!==void 0){const ce=W[q];if(ce!==void 0)switch(ce.length){case 2:s.vertexAttrib2fv(j.location,ce);break;case 3:s.vertexAttrib3fv(j.location,ce);break;case 4:s.vertexAttrib4fv(j.location,ce);break;default:s.vertexAttrib1fv(j.location,ce)}}}}S()}function R(){I();for(const A in n){const N=n[A];for(const D in N){const U=N[D];for(const B in U)f(U[B].object),delete U[B];delete N[D]}delete n[A]}}function T(A){if(n[A.id]===void 0)return;const N=n[A.id];for(const D in N){const U=N[D];for(const B in U)f(U[B].object),delete U[B];delete N[D]}delete n[A.id]}function C(A){for(const N in n){const D=n[N];if(D[A.id]===void 0)continue;const U=D[A.id];for(const B in U)f(U[B].object),delete U[B];delete D[A.id]}}function I(){P(),o=!0,r!==i&&(r=i,l(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:x,disableUnusedAttributes:S}}function j2(s,e,t){let n;function i(l){n=l}function r(l,f){s.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,h){h!==0&&(s.drawArraysInstanced(n,l,f,h),t.update(f,n,h))}function a(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let m=0;for(let v=0;v<h;v++)m+=f[v];t.update(m,n,1)}function c(l,f,h,p){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)o(l[v],f[v],p[v]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,f,0,p,0,h);let v=0;for(let M=0;M<h;M++)v+=f[M]*p[M];t.update(v,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $2(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Zi&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===pa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Bs&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==gs&&!I)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=v>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:R,maxSamples:T}}function K2(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Cr,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||n!==0||i;return i=p,n=h.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=f(h,p,0)},this.setState=function(h,p,m){const v=h.clippingPlanes,M=h.clipIntersection,x=h.clipShadows,g=s.get(h);if(!i||v===null||v.length===0||r&&!x)r?f(null):l();else{const S=r?0:n,w=S*4;let y=g.clippingState||null;c.value=y,y=f(v,p,w,m);for(let R=0;R!==w;++R)y[R]=t[R];g.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,p,m,v){const M=h!==null?h.length:0;let x=null;if(M!==0){if(x=c.value,v!==!0||x===null){const g=m+M*4,S=p.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<g)&&(x=new Float32Array(g));for(let w=0,y=m;w!==M;++w,y+=4)o.copy(h[w]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}function Z2(s){let e=new WeakMap;function t(o,a){return a===ju?o.mapping=sa:a===$u&&(o.mapping=ra),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ju||a===$u)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Xx(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Yo=4,y0=[.125,.215,.35,.446,.526,.582],Qr=20,bu=new rd,_0=new ft;let Mu=null,wu=0,Su=0,Eu=!1;const Zr=(1+Math.sqrt(5))/2,Bo=1/Zr,b0=[new z(-Zr,Bo,0),new z(Zr,Bo,0),new z(-Bo,0,Zr),new z(Bo,0,Zr),new z(0,Zr,-Bo),new z(0,Zr,Bo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class M0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Mu=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Su=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mu,wu,Su),this._renderer.xr.enabled=Eu,e.scissorTest=!1,Cl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sa||e.mapping===ra?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mu=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Su=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:pa,format:Zi,colorSpace:Si,depthBuffer:!1},i=w0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=w0(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J2(r)),this._blurMaterial=Q2(r,e,t)}return i}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,bu)}_sceneToCubeUV(e,t,n,i){const a=new ri(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(_0),f.toneMapping=kr,f.autoClear=!1;const m=new Pn({name:"PMREM.Background",side:Mi,depthWrite:!1,depthTest:!1}),v=new ct(new ur,m);let M=!1;const x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,M=!0):(m.color.copy(_0),M=!0);for(let g=0;g<6;g++){const S=g%3;S===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):S===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));const w=this._cubeSize;Cl(i,S*w,g>2?w:0,w,w),f.setRenderTarget(i),M&&f.render(v,a),f.render(e,a)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===sa||e.mapping===ra;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=E0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S0());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Cl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,bu)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=b0[(i-r-1)%b0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new ct(this._lodPlanes[i],l),p=l.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Qr-1),M=r/v,x=isFinite(r)?1+Math.floor(f*M):Qr;x>Qr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Qr}`);const g=[];let S=0;for(let C=0;C<Qr;++C){const I=C/M,P=Math.exp(-I*I/2);g.push(P),C===0?S+=P:C<x&&(S+=2*P)}for(let C=0;C<g.length;C++)g[C]=g[C]/S;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:w}=this;p.dTheta.value=v,p.mipInt.value=w-n;const y=this._sizeLods[i],R=3*y*(i>w-Yo?i-w+Yo:0),T=4*(this._cubeSize-y);Cl(t,R,T,3*y,2*y),c.setRenderTarget(t),c.render(h,bu)}}function J2(s){const e=[],t=[],n=[];let i=s;const r=s-Yo+1+y0.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Yo?c=y0[o-s+Yo-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,h=1+l,p=[f,f,h,f,h,h,f,f,h,h,f,h],m=6,v=6,M=3,x=2,g=1,S=new Float32Array(M*v*m),w=new Float32Array(x*v*m),y=new Float32Array(g*v*m);for(let T=0;T<m;T++){const C=T%3*2/3-1,I=T>2?0:-1,P=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];S.set(P,M*v*T),w.set(p,x*v*T);const A=[T,T,T,T,T,T];y.set(A,g*v*T)}const R=new hn;R.setAttribute("position",new Sn(S,M)),R.setAttribute("uv",new Sn(w,x)),R.setAttribute("faceIndex",new Sn(y,g)),e.push(R),i>Yo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function w0(s,e,t){const n=new zr(s,e,t);return n.texture.mapping=$l,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Q2(s,e,t){const n=new Float32Array(Qr),i=new z(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cd(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function S0(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cd(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function E0(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function cd(){return`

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
	`}function eb(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ju||c===$u,f=c===sa||c===ra;if(l||f){let h=e.get(a);const p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new M0(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return l&&m&&m.height>0||f&&m&&i(m)?(t===null&&(t=new M0(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tb(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Xo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nb(s,e,t,n){const i={},r=new WeakMap;function o(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete i[p.id];const m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return i[p.id]===!0||(p.addEventListener("dispose",o),i[p.id]=!0,t.memory.geometries++),p}function c(h){const p=h.attributes;for(const m in p)e.update(p[m],s.ARRAY_BUFFER)}function l(h){const p=[],m=h.index,v=h.attributes.position;let M=0;if(m!==null){const S=m.array;M=m.version;for(let w=0,y=S.length;w<y;w+=3){const R=S[w+0],T=S[w+1],C=S[w+2];p.push(R,T,T,C,C,R)}}else if(v!==void 0){const S=v.array;M=v.version;for(let w=0,y=S.length/3-1;w<y;w+=3){const R=w+0,T=w+1,C=w+2;p.push(R,T,T,C,C,R)}}else return;const x=new(Im(p)?Fm:km)(p,1);x.version=M;const g=r.get(h);g&&e.remove(g),r.set(h,x)}function f(h){const p=r.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function ib(s,e,t){let n;function i(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,m){s.drawElements(n,m,r,p*o),t.update(m,n,1)}function l(p,m,v){v!==0&&(s.drawElementsInstanced(n,m,r,p*o,v),t.update(m,n,v))}function f(p,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,v);let x=0;for(let g=0;g<v;g++)x+=m[g];t.update(x,n,1)}function h(p,m,v,M){if(v===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)l(p[g]/o,m[g],M[g]);else{x.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,M,0,v);let g=0;for(let S=0;S<v;S++)g+=m[S]*M[S];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function sb(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function rb(s,e,t){const n=new WeakMap,i=new Zt;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let p=n.get(a);if(p===void 0||p.count!==h){let A=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",A)};var m=A;p!==void 0&&p.texture.dispose();const v=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let y=0;v===!0&&(y=1),M===!0&&(y=2),x===!0&&(y=3);let R=a.attributes.position.count*y,T=1;R>e.maxTextureSize&&(T=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const C=new Float32Array(R*T*4*h),I=new Nm(C,R,T,h);I.type=gs,I.needsUpdate=!0;const P=y*4;for(let N=0;N<h;N++){const D=g[N],U=S[N],B=w[N],X=R*T*4*N;for(let W=0;W<D.count;W++){const q=W*P;v===!0&&(i.fromBufferAttribute(D,W),C[X+q+0]=i.x,C[X+q+1]=i.y,C[X+q+2]=i.z,C[X+q+3]=0),M===!0&&(i.fromBufferAttribute(U,W),C[X+q+4]=i.x,C[X+q+5]=i.y,C[X+q+6]=i.z,C[X+q+7]=0),x===!0&&(i.fromBufferAttribute(B,W),C[X+q+8]=i.x,C[X+q+9]=i.y,C[X+q+10]=i.z,C[X+q+11]=B.itemSize===4?i.w:1)}}p={count:h,texture:I,size:new rt(R,T)},n.set(a,p),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let v=0;for(let x=0;x<l.length;x++)v+=l[x];const M=a.morphTargetsRelative?1:1-v;c.getUniforms().setValue(s,"morphTargetBaseInfluence",M),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function ob(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,f=c.geometry,h=e.get(c,f);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;i.get(p)!==l&&(p.update(),i.set(p,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const rg=new Fn,T0=new qm(1,1),og=new Nm,ag=new Cx,cg=new Bm,A0=[],R0=[],C0=new Float32Array(16),P0=new Float32Array(9),L0=new Float32Array(4);function _a(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=A0[i];if(r===void 0&&(r=new Float32Array(i),A0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function ti(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function ni(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function sf(s,e){let t=R0[e];t===void 0&&(t=new Int32Array(e),R0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ab(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function cb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;s.uniform2fv(this.addr,e),ni(t,e)}}function lb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ti(t,e))return;s.uniform3fv(this.addr,e),ni(t,e)}}function fb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;s.uniform4fv(this.addr,e),ni(t,e)}}function ub(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ti(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,n))return;L0.set(n),s.uniformMatrix2fv(this.addr,!1,L0),ni(t,n)}}function hb(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ti(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,n))return;P0.set(n),s.uniformMatrix3fv(this.addr,!1,P0),ni(t,n)}}function db(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ti(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ni(t,e)}else{if(ti(t,n))return;C0.set(n),s.uniformMatrix4fv(this.addr,!1,C0),ni(t,n)}}function pb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function mb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;s.uniform2iv(this.addr,e),ni(t,e)}}function gb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;s.uniform3iv(this.addr,e),ni(t,e)}}function xb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;s.uniform4iv(this.addr,e),ni(t,e)}}function vb(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function yb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ti(t,e))return;s.uniform2uiv(this.addr,e),ni(t,e)}}function _b(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ti(t,e))return;s.uniform3uiv(this.addr,e),ni(t,e)}}function bb(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ti(t,e))return;s.uniform4uiv(this.addr,e),ni(t,e)}}function Mb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(T0.compareFunction=Lm,r=T0):r=rg,t.setTexture2D(e||r,i)}function wb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ag,i)}function Sb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||cg,i)}function Eb(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||og,i)}function Tb(s){switch(s){case 5126:return ab;case 35664:return cb;case 35665:return lb;case 35666:return fb;case 35674:return ub;case 35675:return hb;case 35676:return db;case 5124:case 35670:return pb;case 35667:case 35671:return mb;case 35668:case 35672:return gb;case 35669:case 35673:return xb;case 5125:return vb;case 36294:return yb;case 36295:return _b;case 36296:return bb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return Eb}}function Ab(s,e){s.uniform1fv(this.addr,e)}function Rb(s,e){const t=_a(e,this.size,2);s.uniform2fv(this.addr,t)}function Cb(s,e){const t=_a(e,this.size,3);s.uniform3fv(this.addr,t)}function Pb(s,e){const t=_a(e,this.size,4);s.uniform4fv(this.addr,t)}function Lb(s,e){const t=_a(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ib(s,e){const t=_a(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Db(s,e){const t=_a(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Nb(s,e){s.uniform1iv(this.addr,e)}function Ub(s,e){s.uniform2iv(this.addr,e)}function kb(s,e){s.uniform3iv(this.addr,e)}function Fb(s,e){s.uniform4iv(this.addr,e)}function zb(s,e){s.uniform1uiv(this.addr,e)}function Ob(s,e){s.uniform2uiv(this.addr,e)}function Bb(s,e){s.uniform3uiv(this.addr,e)}function Hb(s,e){s.uniform4uiv(this.addr,e)}function Vb(s,e,t){const n=this.cache,i=e.length,r=sf(t,i);ti(n,r)||(s.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||rg,r[o])}function Gb(s,e,t){const n=this.cache,i=e.length,r=sf(t,i);ti(n,r)||(s.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ag,r[o])}function Wb(s,e,t){const n=this.cache,i=e.length,r=sf(t,i);ti(n,r)||(s.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||cg,r[o])}function Xb(s,e,t){const n=this.cache,i=e.length,r=sf(t,i);ti(n,r)||(s.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||og,r[o])}function qb(s){switch(s){case 5126:return Ab;case 35664:return Rb;case 35665:return Cb;case 35666:return Pb;case 35674:return Lb;case 35675:return Ib;case 35676:return Db;case 5124:case 35670:return Nb;case 35667:case 35671:return Ub;case 35668:case 35672:return kb;case 35669:case 35673:return Fb;case 5125:return zb;case 36294:return Ob;case 36295:return Bb;case 36296:return Hb;case 35678:case 36198:case 36298:case 36306:case 35682:return Vb;case 35679:case 36299:case 36307:return Gb;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return Xb}}class Yb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tb(t.type)}}class jb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qb(t.type)}}class $b{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Tu=/(\w+)(\])?(\[|\.)?/g;function I0(s,e){s.seq.push(e),s.map[e.id]=e}function Kb(s,e,t){const n=s.name,i=n.length;for(Tu.lastIndex=0;;){const r=Tu.exec(n),o=Tu.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){I0(t,l===void 0?new Yb(a,s,e):new jb(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new $b(a),I0(t,h)),t=h}}}class Hl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Kb(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function D0(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Zb=37297;let Jb=0;function Qb(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const N0=new zt;function eM(s){sn._getMatrix(N0,sn.workingColorSpace,s);const e=`mat3( ${N0.elements.map(t=>t.toFixed(4))} )`;switch(sn.getTransfer(s)){case Xl:return[e,"LinearTransferOETF"];case _n:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function U0(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Qb(s.getShaderSource(e),o)}else return i}function tM(s,e){const t=eM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nM(s,e){let t;switch(e){case z1:t="Linear";break;case O1:t="Reinhard";break;case B1:t="Cineon";break;case xm:t="ACESFilmic";break;case V1:t="AgX";break;case G1:t="Neutral";break;case H1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pl=new z;function iM(){sn.getLuminanceCoefficients(Pl);const s=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nc).join(`
`)}function rM(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function oM(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function nc(s){return s!==""}function k0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function F0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(s){return s.replace(aM,lM)}const cM=new Map;function lM(s,e){let t=Ft[e];if(t===void 0){const n=cM.get(e);if(n!==void 0)t=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ph(t)}const fM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(s){return s.replace(fM,uM)}function uM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function O0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function hM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===mm?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===zh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===rr&&(e="SHADOWMAP_TYPE_VSM"),e}function dM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case sa:case ra:e="ENVMAP_TYPE_CUBE";break;case $l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ra:e="ENVMAP_MODE_REFRACTION";break}return e}function mM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case gm:e="ENVMAP_BLENDING_MULTIPLY";break;case k1:e="ENVMAP_BLENDING_MIX";break;case F1:e="ENVMAP_BLENDING_ADD";break}return e}function gM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function xM(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=hM(t),l=dM(t),f=pM(t),h=mM(t),p=gM(t),m=sM(t),v=rM(r),M=i.createProgram();let x,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(nc).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(nc).join(`
`),g.length>0&&(g+=`
`)):(x=[O0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nc).join(`
`),g=[O0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kr?"#define TONE_MAPPING":"",t.toneMapping!==kr?Ft.tonemapping_pars_fragment:"",t.toneMapping!==kr?nM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,tM("linearToOutputTexel",t.outputColorSpace),iM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nc).join(`
`)),o=Ph(o),o=k0(o,t),o=F0(o,t),a=Ph(a),a=k0(a,t),a=F0(a,t),o=z0(o),a=z0(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Tp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const w=S+x+o,y=S+g+a,R=D0(i,i.VERTEX_SHADER,w),T=D0(i,i.FRAGMENT_SHADER,y);i.attachShader(M,R),i.attachShader(M,T),t.index0AttributeName!==void 0?i.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(M,0,"position"),i.linkProgram(M);function C(N){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(M).trim(),U=i.getShaderInfoLog(R).trim(),B=i.getShaderInfoLog(T).trim();let X=!0,W=!0;if(i.getProgramParameter(M,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,M,R,T);else{const q=U0(i,R,"vertex"),j=U0(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(M,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+D+`
`+q+`
`+j)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||B==="")&&(W=!1);W&&(N.diagnostics={runnable:X,programLog:D,vertexShader:{log:U,prefix:x},fragmentShader:{log:B,prefix:g}})}i.deleteShader(R),i.deleteShader(T),I=new Hl(i,M),P=oM(i,M)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let P;this.getAttributes=function(){return P===void 0&&C(this),P};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(M,Zb)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jb++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=T,this}let vM=0;class yM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new _M(e),t.set(e,n)),n}}class _M{constructor(e){this.id=vM++,this.code=e,this.usedTimes=0}}function bM(s,e,t,n,i,r,o){const a=new qh,c=new yM,l=new Set,f=[],h=i.logarithmicDepthBuffer,p=i.vertexTextures;let m=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(P){return l.add(P),P===0?"uv":`uv${P}`}function x(P,A,N,D,U){const B=D.fog,X=U.geometry,W=P.isMeshStandardMaterial?D.environment:null,q=(P.isMeshStandardMaterial?t:e).get(P.envMap||W),j=q&&q.mapping===$l?q.image.height:null,oe=v[P.type];P.precision!==null&&(m=i.getMaxPrecision(P.precision),m!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",m,"instead."));const ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,de=ce!==void 0?ce.length:0;let Ne=0;X.morphAttributes.position!==void 0&&(Ne=1),X.morphAttributes.normal!==void 0&&(Ne=2),X.morphAttributes.color!==void 0&&(Ne=3);let We,se,me,ee;if(oe){const It=Fs[oe];We=It.vertexShader,se=It.fragmentShader}else We=P.vertexShader,se=P.fragmentShader,c.update(P),me=c.getVertexShaderID(P),ee=c.getFragmentShaderID(P);const te=s.getRenderTarget(),ye=s.state.buffers.depth.getReversed(),De=U.isInstancedMesh===!0,Ge=U.isBatchedMesh===!0,qe=!!P.map,he=!!P.matcap,Ae=!!q,H=!!P.aoMap,ge=!!P.lightMap,_=!!P.bumpMap,ke=!!P.normalMap,Se=!!P.displacementMap,L=!!P.emissiveMap,re=!!P.metalnessMap,k=!!P.roughnessMap,d=P.anisotropy>0,J=P.clearcoat>0,le=P.dispersion>0,Re=P.iridescence>0,_e=P.sheen>0,Ke=P.transmission>0,Be=d&&!!P.anisotropyMap,be=J&&!!P.clearcoatMap,Ze=J&&!!P.clearcoatNormalMap,Z=J&&!!P.clearcoatRoughnessMap,ve=Re&&!!P.iridescenceMap,G=Re&&!!P.iridescenceThicknessMap,Q=_e&&!!P.sheenColorMap,fe=_e&&!!P.sheenRoughnessMap,Ue=!!P.specularMap,Xe=!!P.specularColorMap,tt=!!P.specularIntensityMap,Y=Ke&&!!P.transmissionMap,ze=Ke&&!!P.thicknessMap,pe=!!P.gradientMap,Pe=!!P.alphaMap,nt=P.alphaTest>0,Qe=!!P.alphaHash,ht=!!P.extensions;let Et=kr;P.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Et=s.toneMapping);const Qt={shaderID:oe,shaderType:P.type,shaderName:P.name,vertexShader:We,fragmentShader:se,defines:P.defines,customVertexShaderID:me,customFragmentShaderID:ee,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:m,batching:Ge,batchingColor:Ge&&U._colorsTexture!==null,instancing:De,instancingColor:De&&U.instanceColor!==null,instancingMorph:De&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:te===null?s.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Si,alphaToCoverage:!!P.alphaToCoverage,map:qe,matcap:he,envMap:Ae,envMapMode:Ae&&q.mapping,envMapCubeUVHeight:j,aoMap:H,lightMap:ge,bumpMap:_,normalMap:ke,displacementMap:p&&Se,emissiveMap:L,normalMapObjectSpace:ke&&P.normalMapType===$1,normalMapTangentSpace:ke&&P.normalMapType===Pm,metalnessMap:re,roughnessMap:k,anisotropy:d,anisotropyMap:Be,clearcoat:J,clearcoatMap:be,clearcoatNormalMap:Ze,clearcoatRoughnessMap:Z,dispersion:le,iridescence:Re,iridescenceMap:ve,iridescenceThicknessMap:G,sheen:_e,sheenColorMap:Q,sheenRoughnessMap:fe,specularMap:Ue,specularColorMap:Xe,specularIntensityMap:tt,transmission:Ke,transmissionMap:Y,thicknessMap:ze,gradientMap:pe,opaque:P.transparent===!1&&P.blending===Ko&&P.alphaToCoverage===!1,alphaMap:Pe,alphaTest:nt,alphaHash:Qe,combine:P.combine,mapUv:qe&&M(P.map.channel),aoMapUv:H&&M(P.aoMap.channel),lightMapUv:ge&&M(P.lightMap.channel),bumpMapUv:_&&M(P.bumpMap.channel),normalMapUv:ke&&M(P.normalMap.channel),displacementMapUv:Se&&M(P.displacementMap.channel),emissiveMapUv:L&&M(P.emissiveMap.channel),metalnessMapUv:re&&M(P.metalnessMap.channel),roughnessMapUv:k&&M(P.roughnessMap.channel),anisotropyMapUv:Be&&M(P.anisotropyMap.channel),clearcoatMapUv:be&&M(P.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&M(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&M(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&M(P.iridescenceMap.channel),iridescenceThicknessMapUv:G&&M(P.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&M(P.sheenColorMap.channel),sheenRoughnessMapUv:fe&&M(P.sheenRoughnessMap.channel),specularMapUv:Ue&&M(P.specularMap.channel),specularColorMapUv:Xe&&M(P.specularColorMap.channel),specularIntensityMapUv:tt&&M(P.specularIntensityMap.channel),transmissionMapUv:Y&&M(P.transmissionMap.channel),thicknessMapUv:ze&&M(P.thicknessMap.channel),alphaMapUv:Pe&&M(P.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ke||d),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(qe||Pe),fog:!!B,useFog:P.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Ne,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Et,decodeVideoTexture:qe&&P.map.isVideoTexture===!0&&sn.getTransfer(P.map.colorSpace)===_n,decodeVideoTextureEmissive:L&&P.emissiveMap.isVideoTexture===!0&&sn.getTransfer(P.emissiveMap.colorSpace)===_n,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Bi,flipSided:P.side===Mi,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ht&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&P.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function g(P){const A=[];if(P.shaderID?A.push(P.shaderID):(A.push(P.customVertexShaderID),A.push(P.customFragmentShaderID)),P.defines!==void 0)for(const N in P.defines)A.push(N),A.push(P.defines[N]);return P.isRawShaderMaterial===!1&&(S(A,P),w(A,P),A.push(s.outputColorSpace)),A.push(P.customProgramCacheKey),A.join()}function S(P,A){P.push(A.precision),P.push(A.outputColorSpace),P.push(A.envMapMode),P.push(A.envMapCubeUVHeight),P.push(A.mapUv),P.push(A.alphaMapUv),P.push(A.lightMapUv),P.push(A.aoMapUv),P.push(A.bumpMapUv),P.push(A.normalMapUv),P.push(A.displacementMapUv),P.push(A.emissiveMapUv),P.push(A.metalnessMapUv),P.push(A.roughnessMapUv),P.push(A.anisotropyMapUv),P.push(A.clearcoatMapUv),P.push(A.clearcoatNormalMapUv),P.push(A.clearcoatRoughnessMapUv),P.push(A.iridescenceMapUv),P.push(A.iridescenceThicknessMapUv),P.push(A.sheenColorMapUv),P.push(A.sheenRoughnessMapUv),P.push(A.specularMapUv),P.push(A.specularColorMapUv),P.push(A.specularIntensityMapUv),P.push(A.transmissionMapUv),P.push(A.thicknessMapUv),P.push(A.combine),P.push(A.fogExp2),P.push(A.sizeAttenuation),P.push(A.morphTargetsCount),P.push(A.morphAttributeCount),P.push(A.numDirLights),P.push(A.numPointLights),P.push(A.numSpotLights),P.push(A.numSpotLightMaps),P.push(A.numHemiLights),P.push(A.numRectAreaLights),P.push(A.numDirLightShadows),P.push(A.numPointLightShadows),P.push(A.numSpotLightShadows),P.push(A.numSpotLightShadowsWithMaps),P.push(A.numLightProbes),P.push(A.shadowMapType),P.push(A.toneMapping),P.push(A.numClippingPlanes),P.push(A.numClipIntersection),P.push(A.depthPacking)}function w(P,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),P.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reverseDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),P.push(a.mask)}function y(P){const A=v[P.type];let N;if(A){const D=Fs[A];N=Hx.clone(D.uniforms)}else N=P.uniforms;return N}function R(P,A){let N;for(let D=0,U=f.length;D<U;D++){const B=f[D];if(B.cacheKey===A){N=B,++N.usedTimes;break}}return N===void 0&&(N=new xM(s,A,P,r),f.push(N)),N}function T(P){if(--P.usedTimes===0){const A=f.indexOf(P);f[A]=f[f.length-1],f.pop(),P.destroy()}}function C(P){c.remove(P)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:y,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:f,dispose:I}}function MM(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function wM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function B0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function H0(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,p,m,v,M,x){let g=s[e];return g===void 0?(g={id:h.id,object:h,geometry:p,material:m,groupOrder:v,renderOrder:h.renderOrder,z:M,group:x},s[e]=g):(g.id=h.id,g.object=h,g.geometry=p,g.material=m,g.groupOrder=v,g.renderOrder=h.renderOrder,g.z=M,g.group=x),e++,g}function a(h,p,m,v,M,x){const g=o(h,p,m,v,M,x);m.transmission>0?n.push(g):m.transparent===!0?i.push(g):t.push(g)}function c(h,p,m,v,M,x){const g=o(h,p,m,v,M,x);m.transmission>0?n.unshift(g):m.transparent===!0?i.unshift(g):t.unshift(g)}function l(h,p){t.length>1&&t.sort(h||wM),n.length>1&&n.sort(p||B0),i.length>1&&i.sort(p||B0)}function f(){for(let h=e,p=s.length;h<p;h++){const m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:f,sort:l}}function SM(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new H0,s.set(n,[o])):i>=r.length?(o=new H0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function EM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ft};break;case"SpotLight":t={position:new z,direction:new z,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new z,halfWidth:new z,halfHeight:new z};break}return s[e.id]=t,t}}}function TM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let AM=0;function RM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function CM(s){const e=new EM,t=TM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const i=new z,r=new St,o=new St;function a(l){let f=0,h=0,p=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let m=0,v=0,M=0,x=0,g=0,S=0,w=0,y=0,R=0,T=0,C=0;l.sort(RM);for(let P=0,A=l.length;P<A;P++){const N=l[P],D=N.color,U=N.intensity,B=N.distance,X=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=D.r*U,h+=D.g*U,p+=D.b*U;else if(N.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(N.sh.coefficients[W],U);C++}else if(N.isDirectionalLight){const W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const q=N.shadow,j=t.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=N.shadow.matrix,S++}n.directional[m]=W,m++}else if(N.isSpotLight){const W=e.get(N);W.position.setFromMatrixPosition(N.matrixWorld),W.color.copy(D).multiplyScalar(U),W.distance=B,W.coneCos=Math.cos(N.angle),W.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),W.decay=N.decay,n.spot[M]=W;const q=N.shadow;if(N.map&&(n.spotLightMap[R]=N.map,R++,q.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[M]=q.matrix,N.castShadow){const j=t.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=X,y++}M++}else if(N.isRectAreaLight){const W=e.get(N);W.color.copy(D).multiplyScalar(U),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),n.rectArea[x]=W,x++}else if(N.isPointLight){const W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity),W.distance=N.distance,W.decay=N.decay,N.castShadow){const q=N.shadow,j=t.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[v]=j,n.pointShadowMap[v]=X,n.pointShadowMatrix[v]=N.shadow.matrix,w++}n.point[v]=W,v++}else if(N.isHemisphereLight){const W=e.get(N);W.skyColor.copy(N.color).multiplyScalar(U),W.groundColor.copy(N.groundColor).multiplyScalar(U),n.hemi[g]=W,g++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=p;const I=n.hash;(I.directionalLength!==m||I.pointLength!==v||I.spotLength!==M||I.rectAreaLength!==x||I.hemiLength!==g||I.numDirectionalShadows!==S||I.numPointShadows!==w||I.numSpotShadows!==y||I.numSpotMaps!==R||I.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=x,n.point.length=v,n.hemi.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=m,I.pointLength=v,I.spotLength=M,I.rectAreaLength=x,I.hemiLength=g,I.numDirectionalShadows=S,I.numPointShadows=w,I.numSpotShadows=y,I.numSpotMaps=R,I.numLightProbes=C,n.version=AM++)}function c(l,f){let h=0,p=0,m=0,v=0,M=0;const x=f.matrixWorldInverse;for(let g=0,S=l.length;g<S;g++){const w=l[g];if(w.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),h++}else if(w.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),m++}else if(w.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){const y=n.point[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(x),p++}else if(w.isHemisphereLight){const y=n.hemi[M];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(x),M++}}}return{setup:a,setupView:c,state:n}}function V0(s){const e=new CM(s),t=[],n=[];function i(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function PM(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new V0(s),e.set(i,[a])):r>=o.length?(a=new V0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const LM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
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
}`;function DM(s,e,t){let n=new Zl;const i=new rt,r=new rt,o=new Zt,a=new Lv({depthPacking:j1}),c=new Iv,l={},f=t.maxTextureSize,h={[zs]:Mi,[Mi]:zs,[Bi]:Bi},p=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:LM,fragmentShader:IM}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const v=new hn;v.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ct(v,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mm;let g=this.type;this.render=function(T,C,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;const P=s.getRenderTarget(),A=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Ur),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=g!==rr&&this.type===rr,B=g===rr&&this.type!==rr;for(let X=0,W=T.length;X<W;X++){const q=T[X],j=q.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;i.copy(j.mapSize);const oe=j.getFrameExtents();if(i.multiply(oe),r.copy(j.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(r.x=Math.floor(f/oe.x),i.x=r.x*oe.x,j.mapSize.x=r.x),i.y>f&&(r.y=Math.floor(f/oe.y),i.y=r.y*oe.y,j.mapSize.y=r.y)),j.map===null||U===!0||B===!0){const de=this.type!==rr?{minFilter:wi,magFilter:wi}:{};j.map!==null&&j.map.dispose(),j.map=new zr(i.x,i.y,de),j.map.texture.name=q.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const ce=j.getViewportCount();for(let de=0;de<ce;de++){const Ne=j.getViewport(de);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),D.viewport(o),j.updateMatrices(q,de),n=j.getFrustum(),y(C,I,j.camera,q,this.type)}j.isPointLightShadow!==!0&&this.type===rr&&S(j,I),j.needsUpdate=!1}g=this.type,x.needsUpdate=!1,s.setRenderTarget(P,A,N)};function S(T,C){const I=e.update(M);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new zr(i.x,i.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,I,p,M,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,I,m,M,null)}function w(T,C,I,P){let A=null;const N=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)A=N;else if(A=I.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const D=A.uuid,U=C.uuid;let B=l[D];B===void 0&&(B={},l[D]=B);let X=B[U];X===void 0&&(X=A.clone(),B[U]=X,C.addEventListener("dispose",R)),A=X}if(A.visible=C.visible,A.wireframe=C.wireframe,P===rr?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:h[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=s.properties.get(A);D.light=I}return A}function y(T,C,I,P,A){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===rr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const U=e.update(T),B=T.material;if(Array.isArray(B)){const X=U.groups;for(let W=0,q=X.length;W<q;W++){const j=X[W],oe=B[j.materialIndex];if(oe&&oe.visible){const ce=w(T,oe,P,A);T.onBeforeShadow(s,T,C,I,U,ce,j),s.renderBufferDirect(I,null,U,ce,T,j),T.onAfterShadow(s,T,C,I,U,ce,j)}}}else if(B.visible){const X=w(T,B,P,A);T.onBeforeShadow(s,T,C,I,U,X,null),s.renderBufferDirect(I,null,U,X,T,null),T.onAfterShadow(s,T,C,I,U,X,null)}}const D=T.children;for(let U=0,B=D.length;U<B;U++)y(D[U],C,I,P,A)}function R(T){T.target.removeEventListener("dispose",R);for(const I in l){const P=l[I],A=T.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}const NM={[Bu]:Hu,[Vu]:Xu,[Gu]:qu,[ia]:Wu,[Hu]:Bu,[Xu]:Vu,[qu]:Gu,[Wu]:ia};function UM(s,e){function t(){let Y=!1;const ze=new Zt;let pe=null;const Pe=new Zt(0,0,0,0);return{setMask:function(nt){pe!==nt&&!Y&&(s.colorMask(nt,nt,nt,nt),pe=nt)},setLocked:function(nt){Y=nt},setClear:function(nt,Qe,ht,Et,Qt){Qt===!0&&(nt*=Et,Qe*=Et,ht*=Et),ze.set(nt,Qe,ht,Et),Pe.equals(ze)===!1&&(s.clearColor(nt,Qe,ht,Et),Pe.copy(ze))},reset:function(){Y=!1,pe=null,Pe.set(-1,0,0,0)}}}function n(){let Y=!1,ze=!1,pe=null,Pe=null,nt=null;return{setReversed:function(Qe){if(ze!==Qe){const ht=e.get("EXT_clip_control");ze?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT);const Et=nt;nt=null,this.setClear(Et)}ze=Qe},getReversed:function(){return ze},setTest:function(Qe){Qe?te(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(Qe){pe!==Qe&&!Y&&(s.depthMask(Qe),pe=Qe)},setFunc:function(Qe){if(ze&&(Qe=NM[Qe]),Pe!==Qe){switch(Qe){case Bu:s.depthFunc(s.NEVER);break;case Hu:s.depthFunc(s.ALWAYS);break;case Vu:s.depthFunc(s.LESS);break;case ia:s.depthFunc(s.LEQUAL);break;case Gu:s.depthFunc(s.EQUAL);break;case Wu:s.depthFunc(s.GEQUAL);break;case Xu:s.depthFunc(s.GREATER);break;case qu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=Qe}},setLocked:function(Qe){Y=Qe},setClear:function(Qe){nt!==Qe&&(ze&&(Qe=1-Qe),s.clearDepth(Qe),nt=Qe)},reset:function(){Y=!1,pe=null,Pe=null,nt=null,ze=!1}}}function i(){let Y=!1,ze=null,pe=null,Pe=null,nt=null,Qe=null,ht=null,Et=null,Qt=null;return{setTest:function(It){Y||(It?te(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(It){ze!==It&&!Y&&(s.stencilMask(It),ze=It)},setFunc:function(It,Rt,Vt){(pe!==It||Pe!==Rt||nt!==Vt)&&(s.stencilFunc(It,Rt,Vt),pe=It,Pe=Rt,nt=Vt)},setOp:function(It,Rt,Vt){(Qe!==It||ht!==Rt||Et!==Vt)&&(s.stencilOp(It,Rt,Vt),Qe=It,ht=Rt,Et=Vt)},setLocked:function(It){Y=It},setClear:function(It){Qt!==It&&(s.clearStencil(It),Qt=It)},reset:function(){Y=!1,ze=null,pe=null,Pe=null,nt=null,Qe=null,ht=null,Et=null,Qt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let f={},h={},p=new WeakMap,m=[],v=null,M=!1,x=null,g=null,S=null,w=null,y=null,R=null,T=null,C=new ft(0,0,0),I=0,P=!1,A=null,N=null,D=null,U=null,B=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,q=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=q>=1):j.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=q>=2);let oe=null,ce={};const de=s.getParameter(s.SCISSOR_BOX),Ne=s.getParameter(s.VIEWPORT),We=new Zt().fromArray(de),se=new Zt().fromArray(Ne);function me(Y,ze,pe,Pe){const nt=new Uint8Array(4),Qe=s.createTexture();s.bindTexture(Y,Qe),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ht=0;ht<pe;ht++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(ze,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,nt):s.texImage2D(ze+ht,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,nt);return Qe}const ee={};ee[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),ee[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ee[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(s.DEPTH_TEST),o.setFunc(ia),_(!1),ke(yp),te(s.CULL_FACE),H(Ur);function te(Y){f[Y]!==!0&&(s.enable(Y),f[Y]=!0)}function ye(Y){f[Y]!==!1&&(s.disable(Y),f[Y]=!1)}function De(Y,ze){return h[Y]!==ze?(s.bindFramebuffer(Y,ze),h[Y]=ze,Y===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ze),Y===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ze),!0):!1}function Ge(Y,ze){let pe=m,Pe=!1;if(Y){pe=p.get(ze),pe===void 0&&(pe=[],p.set(ze,pe));const nt=Y.textures;if(pe.length!==nt.length||pe[0]!==s.COLOR_ATTACHMENT0){for(let Qe=0,ht=nt.length;Qe<ht;Qe++)pe[Qe]=s.COLOR_ATTACHMENT0+Qe;pe.length=nt.length,Pe=!0}}else pe[0]!==s.BACK&&(pe[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(pe)}function qe(Y){return v!==Y?(s.useProgram(Y),v=Y,!0):!1}const he={[Jr]:s.FUNC_ADD,[y1]:s.FUNC_SUBTRACT,[_1]:s.FUNC_REVERSE_SUBTRACT};he[b1]=s.MIN,he[M1]=s.MAX;const Ae={[w1]:s.ZERO,[S1]:s.ONE,[E1]:s.SRC_COLOR,[zu]:s.SRC_ALPHA,[L1]:s.SRC_ALPHA_SATURATE,[C1]:s.DST_COLOR,[A1]:s.DST_ALPHA,[T1]:s.ONE_MINUS_SRC_COLOR,[Ou]:s.ONE_MINUS_SRC_ALPHA,[P1]:s.ONE_MINUS_DST_COLOR,[R1]:s.ONE_MINUS_DST_ALPHA,[I1]:s.CONSTANT_COLOR,[D1]:s.ONE_MINUS_CONSTANT_COLOR,[N1]:s.CONSTANT_ALPHA,[U1]:s.ONE_MINUS_CONSTANT_ALPHA};function H(Y,ze,pe,Pe,nt,Qe,ht,Et,Qt,It){if(Y===Ur){M===!0&&(ye(s.BLEND),M=!1);return}if(M===!1&&(te(s.BLEND),M=!0),Y!==v1){if(Y!==x||It!==P){if((g!==Jr||y!==Jr)&&(s.blendEquation(s.FUNC_ADD),g=Jr,y=Jr),It)switch(Y){case Ko:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fc:s.blendFunc(s.ONE,s.ONE);break;case _p:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Ko:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case _p:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}S=null,w=null,R=null,T=null,C.set(0,0,0),I=0,x=Y,P=It}return}nt=nt||ze,Qe=Qe||pe,ht=ht||Pe,(ze!==g||nt!==y)&&(s.blendEquationSeparate(he[ze],he[nt]),g=ze,y=nt),(pe!==S||Pe!==w||Qe!==R||ht!==T)&&(s.blendFuncSeparate(Ae[pe],Ae[Pe],Ae[Qe],Ae[ht]),S=pe,w=Pe,R=Qe,T=ht),(Et.equals(C)===!1||Qt!==I)&&(s.blendColor(Et.r,Et.g,Et.b,Qt),C.copy(Et),I=Qt),x=Y,P=!1}function ge(Y,ze){Y.side===Bi?ye(s.CULL_FACE):te(s.CULL_FACE);let pe=Y.side===Mi;ze&&(pe=!pe),_(pe),Y.blending===Ko&&Y.transparent===!1?H(Ur):H(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const Pe=Y.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),L(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function _(Y){A!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),A=Y)}function ke(Y){Y!==g1?(te(s.CULL_FACE),Y!==N&&(Y===yp?s.cullFace(s.BACK):Y===x1?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),N=Y}function Se(Y){Y!==D&&(W&&s.lineWidth(Y),D=Y)}function L(Y,ze,pe){Y?(te(s.POLYGON_OFFSET_FILL),(U!==ze||B!==pe)&&(s.polygonOffset(ze,pe),U=ze,B=pe)):ye(s.POLYGON_OFFSET_FILL)}function re(Y){Y?te(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function k(Y){Y===void 0&&(Y=s.TEXTURE0+X-1),oe!==Y&&(s.activeTexture(Y),oe=Y)}function d(Y,ze,pe){pe===void 0&&(oe===null?pe=s.TEXTURE0+X-1:pe=oe);let Pe=ce[pe];Pe===void 0&&(Pe={type:void 0,texture:void 0},ce[pe]=Pe),(Pe.type!==Y||Pe.texture!==ze)&&(oe!==pe&&(s.activeTexture(pe),oe=pe),s.bindTexture(Y,ze||ee[Y]),Pe.type=Y,Pe.texture=ze)}function J(){const Y=ce[oe];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function le(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _e(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ke(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Be(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function be(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ze(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Z(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ve(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function G(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Q(Y){We.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),We.copy(Y))}function fe(Y){se.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),se.copy(Y))}function Ue(Y,ze){let pe=l.get(ze);pe===void 0&&(pe=new WeakMap,l.set(ze,pe));let Pe=pe.get(Y);Pe===void 0&&(Pe=s.getUniformBlockIndex(ze,Y.name),pe.set(Y,Pe))}function Xe(Y,ze){const Pe=l.get(ze).get(Y);c.get(ze)!==Pe&&(s.uniformBlockBinding(ze,Pe,Y.__bindingPointIndex),c.set(ze,Pe))}function tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},oe=null,ce={},h={},p=new WeakMap,m=[],v=null,M=!1,x=null,g=null,S=null,w=null,y=null,R=null,T=null,C=new ft(0,0,0),I=0,P=!1,A=null,N=null,D=null,U=null,B=null,We.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:ye,bindFramebuffer:De,drawBuffers:Ge,useProgram:qe,setBlending:H,setMaterial:ge,setFlipSided:_,setCullFace:ke,setLineWidth:Se,setPolygonOffset:L,setScissorTest:re,activeTexture:k,bindTexture:d,unbindTexture:J,compressedTexImage2D:le,compressedTexImage3D:Re,texImage2D:ve,texImage3D:G,updateUBOMapping:Ue,uniformBlockBinding:Xe,texStorage2D:Ze,texStorage3D:Z,texSubImage2D:_e,texSubImage3D:Ke,compressedTexSubImage2D:Be,compressedTexSubImage3D:be,scissor:Q,viewport:fe,reset:tt}}function kM(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,f=new WeakMap;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(k,d){return m?new OffscreenCanvas(k,d):pc("canvas")}function M(k,d,J){let le=1;const Re=re(k);if((Re.width>J||Re.height>J)&&(le=J/Math.max(Re.width,Re.height)),le<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const _e=Math.floor(le*Re.width),Ke=Math.floor(le*Re.height);h===void 0&&(h=v(_e,Ke));const Be=d?v(_e,Ke):h;return Be.width=_e,Be.height=Ke,Be.getContext("2d").drawImage(k,0,0,_e,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Re.width+"x"+Re.height+") to ("+_e+"x"+Ke+")."),Be}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Re.width+"x"+Re.height+")."),k;return k}function x(k){return k.generateMipmaps}function g(k){s.generateMipmap(k)}function S(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(k,d,J,le,Re=!1){if(k!==null){if(s[k]!==void 0)return s[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let _e=d;if(d===s.RED&&(J===s.FLOAT&&(_e=s.R32F),J===s.HALF_FLOAT&&(_e=s.R16F),J===s.UNSIGNED_BYTE&&(_e=s.R8)),d===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(_e=s.R8UI),J===s.UNSIGNED_SHORT&&(_e=s.R16UI),J===s.UNSIGNED_INT&&(_e=s.R32UI),J===s.BYTE&&(_e=s.R8I),J===s.SHORT&&(_e=s.R16I),J===s.INT&&(_e=s.R32I)),d===s.RG&&(J===s.FLOAT&&(_e=s.RG32F),J===s.HALF_FLOAT&&(_e=s.RG16F),J===s.UNSIGNED_BYTE&&(_e=s.RG8)),d===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(_e=s.RG8UI),J===s.UNSIGNED_SHORT&&(_e=s.RG16UI),J===s.UNSIGNED_INT&&(_e=s.RG32UI),J===s.BYTE&&(_e=s.RG8I),J===s.SHORT&&(_e=s.RG16I),J===s.INT&&(_e=s.RG32I)),d===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(_e=s.RGB8UI),J===s.UNSIGNED_SHORT&&(_e=s.RGB16UI),J===s.UNSIGNED_INT&&(_e=s.RGB32UI),J===s.BYTE&&(_e=s.RGB8I),J===s.SHORT&&(_e=s.RGB16I),J===s.INT&&(_e=s.RGB32I)),d===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(_e=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(_e=s.RGBA16UI),J===s.UNSIGNED_INT&&(_e=s.RGBA32UI),J===s.BYTE&&(_e=s.RGBA8I),J===s.SHORT&&(_e=s.RGBA16I),J===s.INT&&(_e=s.RGBA32I)),d===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(_e=s.RGB9_E5),d===s.RGBA){const Ke=Re?Xl:sn.getTransfer(le);J===s.FLOAT&&(_e=s.RGBA32F),J===s.HALF_FLOAT&&(_e=s.RGBA16F),J===s.UNSIGNED_BYTE&&(_e=Ke===_n?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(_e=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(_e=s.RGB5_A1)}return(_e===s.R16F||_e===s.R32F||_e===s.RG16F||_e===s.RG32F||_e===s.RGBA16F||_e===s.RGBA32F)&&e.get("EXT_color_buffer_float"),_e}function y(k,d){let J;return k?d===null||d===io||d===oa?J=s.DEPTH24_STENCIL8:d===gs?J=s.DEPTH32F_STENCIL8:d===uc&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):d===null||d===io||d===oa?J=s.DEPTH_COMPONENT24:d===gs?J=s.DEPTH_COMPONENT32F:d===uc&&(J=s.DEPTH_COMPONENT16),J}function R(k,d){return x(k)===!0||k.isFramebufferTexture&&k.minFilter!==wi&&k.minFilter!==Ii?Math.log2(Math.max(d.width,d.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?d.mipmaps.length:1}function T(k){const d=k.target;d.removeEventListener("dispose",T),I(d),d.isVideoTexture&&f.delete(d)}function C(k){const d=k.target;d.removeEventListener("dispose",C),A(d)}function I(k){const d=n.get(k);if(d.__webglInit===void 0)return;const J=k.source,le=p.get(J);if(le){const Re=le[d.__cacheKey];Re.usedTimes--,Re.usedTimes===0&&P(k),Object.keys(le).length===0&&p.delete(J)}n.remove(k)}function P(k){const d=n.get(k);s.deleteTexture(d.__webglTexture);const J=k.source,le=p.get(J);delete le[d.__cacheKey],o.memory.textures--}function A(k){const d=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(d.__webglFramebuffer[le]))for(let Re=0;Re<d.__webglFramebuffer[le].length;Re++)s.deleteFramebuffer(d.__webglFramebuffer[le][Re]);else s.deleteFramebuffer(d.__webglFramebuffer[le]);d.__webglDepthbuffer&&s.deleteRenderbuffer(d.__webglDepthbuffer[le])}else{if(Array.isArray(d.__webglFramebuffer))for(let le=0;le<d.__webglFramebuffer.length;le++)s.deleteFramebuffer(d.__webglFramebuffer[le]);else s.deleteFramebuffer(d.__webglFramebuffer);if(d.__webglDepthbuffer&&s.deleteRenderbuffer(d.__webglDepthbuffer),d.__webglMultisampledFramebuffer&&s.deleteFramebuffer(d.__webglMultisampledFramebuffer),d.__webglColorRenderbuffer)for(let le=0;le<d.__webglColorRenderbuffer.length;le++)d.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(d.__webglColorRenderbuffer[le]);d.__webglDepthRenderbuffer&&s.deleteRenderbuffer(d.__webglDepthRenderbuffer)}const J=k.textures;for(let le=0,Re=J.length;le<Re;le++){const _e=n.get(J[le]);_e.__webglTexture&&(s.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(J[le])}n.remove(k)}let N=0;function D(){N=0}function U(){const k=N;return k>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+i.maxTextures),N+=1,k}function B(k){const d=[];return d.push(k.wrapS),d.push(k.wrapT),d.push(k.wrapR||0),d.push(k.magFilter),d.push(k.minFilter),d.push(k.anisotropy),d.push(k.internalFormat),d.push(k.format),d.push(k.type),d.push(k.generateMipmaps),d.push(k.premultiplyAlpha),d.push(k.flipY),d.push(k.unpackAlignment),d.push(k.colorSpace),d.join()}function X(k,d){const J=n.get(k);if(k.isVideoTexture&&Se(k),k.isRenderTargetTexture===!1&&k.version>0&&J.__version!==k.version){const le=k.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(J,k,d);return}}t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+d)}function W(k,d){const J=n.get(k);if(k.version>0&&J.__version!==k.version){se(J,k,d);return}t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+d)}function q(k,d){const J=n.get(k);if(k.version>0&&J.__version!==k.version){se(J,k,d);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+d)}function j(k,d){const J=n.get(k);if(k.version>0&&J.__version!==k.version){me(J,k,d);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+d)}const oe={[Os]:s.REPEAT,[Dr]:s.CLAMP_TO_EDGE,[Wl]:s.MIRRORED_REPEAT},ce={[wi]:s.NEAREST,[ym]:s.NEAREST_MIPMAP_NEAREST,[tc]:s.NEAREST_MIPMAP_LINEAR,[Ii]:s.LINEAR,[Ul]:s.LINEAR_MIPMAP_NEAREST,[ar]:s.LINEAR_MIPMAP_LINEAR},de={[K1]:s.NEVER,[nx]:s.ALWAYS,[Z1]:s.LESS,[Lm]:s.LEQUAL,[J1]:s.EQUAL,[tx]:s.GEQUAL,[Q1]:s.GREATER,[ex]:s.NOTEQUAL};function Ne(k,d){if(d.type===gs&&e.has("OES_texture_float_linear")===!1&&(d.magFilter===Ii||d.magFilter===Ul||d.magFilter===tc||d.magFilter===ar||d.minFilter===Ii||d.minFilter===Ul||d.minFilter===tc||d.minFilter===ar)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(k,s.TEXTURE_WRAP_S,oe[d.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,oe[d.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,oe[d.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,ce[d.magFilter]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,ce[d.minFilter]),d.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,de[d.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(d.magFilter===wi||d.minFilter!==tc&&d.minFilter!==ar||d.type===gs&&e.has("OES_texture_float_linear")===!1)return;if(d.anisotropy>1||n.get(d).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(k,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(d.anisotropy,i.getMaxAnisotropy())),n.get(d).__currentAnisotropy=d.anisotropy}}}function We(k,d){let J=!1;k.__webglInit===void 0&&(k.__webglInit=!0,d.addEventListener("dispose",T));const le=d.source;let Re=p.get(le);Re===void 0&&(Re={},p.set(le,Re));const _e=B(d);if(_e!==k.__cacheKey){Re[_e]===void 0&&(Re[_e]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Re[_e].usedTimes++;const Ke=Re[k.__cacheKey];Ke!==void 0&&(Re[k.__cacheKey].usedTimes--,Ke.usedTimes===0&&P(d)),k.__cacheKey=_e,k.__webglTexture=Re[_e].texture}return J}function se(k,d,J){let le=s.TEXTURE_2D;(d.isDataArrayTexture||d.isCompressedArrayTexture)&&(le=s.TEXTURE_2D_ARRAY),d.isData3DTexture&&(le=s.TEXTURE_3D);const Re=We(k,d),_e=d.source;t.bindTexture(le,k.__webglTexture,s.TEXTURE0+J);const Ke=n.get(_e);if(_e.version!==Ke.__version||Re===!0){t.activeTexture(s.TEXTURE0+J);const Be=sn.getPrimaries(sn.workingColorSpace),be=d.colorSpace===Ir?null:sn.getPrimaries(d.colorSpace),Ze=d.colorSpace===Ir||Be===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,d.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,d.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let Z=M(d.image,!1,i.maxTextureSize);Z=L(d,Z);const ve=r.convert(d.format,d.colorSpace),G=r.convert(d.type);let Q=w(d.internalFormat,ve,G,d.colorSpace,d.isVideoTexture);Ne(le,d);let fe;const Ue=d.mipmaps,Xe=d.isVideoTexture!==!0,tt=Ke.__version===void 0||Re===!0,Y=_e.dataReady,ze=R(d,Z);if(d.isDepthTexture)Q=y(d.format===aa,d.type),tt&&(Xe?t.texStorage2D(s.TEXTURE_2D,1,Q,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,ve,G,null));else if(d.isDataTexture)if(Ue.length>0){Xe&&tt&&t.texStorage2D(s.TEXTURE_2D,ze,Q,Ue[0].width,Ue[0].height);for(let pe=0,Pe=Ue.length;pe<Pe;pe++)fe=Ue[pe],Xe?Y&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,fe.width,fe.height,ve,G,fe.data):t.texImage2D(s.TEXTURE_2D,pe,Q,fe.width,fe.height,0,ve,G,fe.data);d.generateMipmaps=!1}else Xe?(tt&&t.texStorage2D(s.TEXTURE_2D,ze,Q,Z.width,Z.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Z.width,Z.height,ve,G,Z.data)):t.texImage2D(s.TEXTURE_2D,0,Q,Z.width,Z.height,0,ve,G,Z.data);else if(d.isCompressedTexture)if(d.isCompressedArrayTexture){Xe&&tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,Q,Ue[0].width,Ue[0].height,Z.depth);for(let pe=0,Pe=Ue.length;pe<Pe;pe++)if(fe=Ue[pe],d.format!==Zi)if(ve!==null)if(Xe){if(Y)if(d.layerUpdates.size>0){const nt=v0(fe.width,fe.height,d.format,d.type);for(const Qe of d.layerUpdates){const ht=fe.data.subarray(Qe*nt/fe.data.BYTES_PER_ELEMENT,(Qe+1)*nt/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,Qe,fe.width,fe.height,1,ve,ht)}d.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,fe.width,fe.height,Z.depth,ve,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pe,Q,fe.width,fe.height,Z.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,pe,0,0,0,fe.width,fe.height,Z.depth,ve,G,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,pe,Q,fe.width,fe.height,Z.depth,0,ve,G,fe.data)}else{Xe&&tt&&t.texStorage2D(s.TEXTURE_2D,ze,Q,Ue[0].width,Ue[0].height);for(let pe=0,Pe=Ue.length;pe<Pe;pe++)fe=Ue[pe],d.format!==Zi?ve!==null?Xe?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,pe,0,0,fe.width,fe.height,ve,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,pe,Q,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?Y&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,fe.width,fe.height,ve,G,fe.data):t.texImage2D(s.TEXTURE_2D,pe,Q,fe.width,fe.height,0,ve,G,fe.data)}else if(d.isDataArrayTexture)if(Xe){if(tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ze,Q,Z.width,Z.height,Z.depth),Y)if(d.layerUpdates.size>0){const pe=v0(Z.width,Z.height,d.format,d.type);for(const Pe of d.layerUpdates){const nt=Z.data.subarray(Pe*pe/Z.data.BYTES_PER_ELEMENT,(Pe+1)*pe/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Pe,Z.width,Z.height,1,ve,G,nt)}d.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ve,G,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,Z.width,Z.height,Z.depth,0,ve,G,Z.data);else if(d.isData3DTexture)Xe?(tt&&t.texStorage3D(s.TEXTURE_3D,ze,Q,Z.width,Z.height,Z.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ve,G,Z.data)):t.texImage3D(s.TEXTURE_3D,0,Q,Z.width,Z.height,Z.depth,0,ve,G,Z.data);else if(d.isFramebufferTexture){if(tt)if(Xe)t.texStorage2D(s.TEXTURE_2D,ze,Q,Z.width,Z.height);else{let pe=Z.width,Pe=Z.height;for(let nt=0;nt<ze;nt++)t.texImage2D(s.TEXTURE_2D,nt,Q,pe,Pe,0,ve,G,null),pe>>=1,Pe>>=1}}else if(Ue.length>0){if(Xe&&tt){const pe=re(Ue[0]);t.texStorage2D(s.TEXTURE_2D,ze,Q,pe.width,pe.height)}for(let pe=0,Pe=Ue.length;pe<Pe;pe++)fe=Ue[pe],Xe?Y&&t.texSubImage2D(s.TEXTURE_2D,pe,0,0,ve,G,fe):t.texImage2D(s.TEXTURE_2D,pe,Q,ve,G,fe);d.generateMipmaps=!1}else if(Xe){if(tt){const pe=re(Z);t.texStorage2D(s.TEXTURE_2D,ze,Q,pe.width,pe.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,G,Z)}else t.texImage2D(s.TEXTURE_2D,0,Q,ve,G,Z);x(d)&&g(le),Ke.__version=_e.version,d.onUpdate&&d.onUpdate(d)}k.__version=d.version}function me(k,d,J){if(d.image.length!==6)return;const le=We(k,d),Re=d.source;t.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+J);const _e=n.get(Re);if(Re.version!==_e.__version||le===!0){t.activeTexture(s.TEXTURE0+J);const Ke=sn.getPrimaries(sn.workingColorSpace),Be=d.colorSpace===Ir?null:sn.getPrimaries(d.colorSpace),be=d.colorSpace===Ir||Ke===Be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,d.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,d.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ze=d.isCompressedTexture||d.image[0].isCompressedTexture,Z=d.image[0]&&d.image[0].isDataTexture,ve=[];for(let Pe=0;Pe<6;Pe++)!Ze&&!Z?ve[Pe]=M(d.image[Pe],!0,i.maxCubemapSize):ve[Pe]=Z?d.image[Pe].image:d.image[Pe],ve[Pe]=L(d,ve[Pe]);const G=ve[0],Q=r.convert(d.format,d.colorSpace),fe=r.convert(d.type),Ue=w(d.internalFormat,Q,fe,d.colorSpace),Xe=d.isVideoTexture!==!0,tt=_e.__version===void 0||le===!0,Y=Re.dataReady;let ze=R(d,G);Ne(s.TEXTURE_CUBE_MAP,d);let pe;if(Ze){Xe&&tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,Ue,G.width,G.height);for(let Pe=0;Pe<6;Pe++){pe=ve[Pe].mipmaps;for(let nt=0;nt<pe.length;nt++){const Qe=pe[nt];d.format!==Zi?Q!==null?Xe?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,0,0,Qe.width,Qe.height,Q,Qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,Ue,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,0,0,Qe.width,Qe.height,Q,fe,Qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,Ue,Qe.width,Qe.height,0,Q,fe,Qe.data)}}}else{if(pe=d.mipmaps,Xe&&tt){pe.length>0&&ze++;const Pe=re(ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ze,Ue,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Z){Xe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ve[Pe].width,ve[Pe].height,Q,fe,ve[Pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ue,ve[Pe].width,ve[Pe].height,0,Q,fe,ve[Pe].data);for(let nt=0;nt<pe.length;nt++){const ht=pe[nt].image[Pe].image;Xe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,0,0,ht.width,ht.height,Q,fe,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,Ue,ht.width,ht.height,0,Q,fe,ht.data)}}else{Xe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Q,fe,ve[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ue,Q,fe,ve[Pe]);for(let nt=0;nt<pe.length;nt++){const Qe=pe[nt];Xe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,0,0,Q,fe,Qe.image[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,Ue,Q,fe,Qe.image[Pe])}}}x(d)&&g(s.TEXTURE_CUBE_MAP),_e.__version=Re.version,d.onUpdate&&d.onUpdate(d)}k.__version=d.version}function ee(k,d,J,le,Re,_e){const Ke=r.convert(J.format,J.colorSpace),Be=r.convert(J.type),be=w(J.internalFormat,Ke,Be,J.colorSpace),Ze=n.get(d),Z=n.get(J);if(Z.__renderTarget=d,!Ze.__hasExternalTextures){const ve=Math.max(1,d.width>>_e),G=Math.max(1,d.height>>_e);Re===s.TEXTURE_3D||Re===s.TEXTURE_2D_ARRAY?t.texImage3D(Re,_e,be,ve,G,d.depth,0,Ke,Be,null):t.texImage2D(Re,_e,be,ve,G,0,Ke,Be,null)}t.bindFramebuffer(s.FRAMEBUFFER,k),ke(d)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,le,Re,Z.__webglTexture,0,_(d)):(Re===s.TEXTURE_2D||Re>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Re<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,le,Re,Z.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function te(k,d,J){if(s.bindRenderbuffer(s.RENDERBUFFER,k),d.depthBuffer){const le=d.depthTexture,Re=le&&le.isDepthTexture?le.type:null,_e=y(d.stencilBuffer,Re),Ke=d.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=_(d);ke(d)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Be,_e,d.width,d.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,_e,d.width,d.height):s.renderbufferStorage(s.RENDERBUFFER,_e,d.width,d.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ke,s.RENDERBUFFER,k)}else{const le=d.textures;for(let Re=0;Re<le.length;Re++){const _e=le[Re],Ke=r.convert(_e.format,_e.colorSpace),Be=r.convert(_e.type),be=w(_e.internalFormat,Ke,Be,_e.colorSpace),Ze=_(d);J&&ke(d)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,be,d.width,d.height):ke(d)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze,be,d.width,d.height):s.renderbufferStorage(s.RENDERBUFFER,be,d.width,d.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ye(k,d){if(d&&d.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,k),!(d.depthTexture&&d.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(d.depthTexture);le.__renderTarget=d,(!le.__webglTexture||d.depthTexture.image.width!==d.width||d.depthTexture.image.height!==d.height)&&(d.depthTexture.image.width=d.width,d.depthTexture.image.height=d.height,d.depthTexture.needsUpdate=!0),X(d.depthTexture,0);const Re=le.__webglTexture,_e=_(d);if(d.depthTexture.format===Zo)ke(d)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Re,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Re,0);else if(d.depthTexture.format===aa)ke(d)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Re,0,_e):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Re,0);else throw new Error("Unknown depthTexture format")}function De(k){const d=n.get(k),J=k.isWebGLCubeRenderTarget===!0;if(d.__boundDepthTexture!==k.depthTexture){const le=k.depthTexture;if(d.__depthDisposeCallback&&d.__depthDisposeCallback(),le){const Re=()=>{delete d.__boundDepthTexture,delete d.__depthDisposeCallback,le.removeEventListener("dispose",Re)};le.addEventListener("dispose",Re),d.__depthDisposeCallback=Re}d.__boundDepthTexture=le}if(k.depthTexture&&!d.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ye(d.__webglFramebuffer,k)}else if(J){d.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(s.FRAMEBUFFER,d.__webglFramebuffer[le]),d.__webglDepthbuffer[le]===void 0)d.__webglDepthbuffer[le]=s.createRenderbuffer(),te(d.__webglDepthbuffer[le],k,!1);else{const Re=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=d.__webglDepthbuffer[le];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,_e)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,d.__webglFramebuffer),d.__webglDepthbuffer===void 0)d.__webglDepthbuffer=s.createRenderbuffer(),te(d.__webglDepthbuffer,k,!1);else{const le=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=d.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Re),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,Re)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(k,d,J){const le=n.get(k);d!==void 0&&ee(le.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&De(k)}function qe(k){const d=k.texture,J=n.get(k),le=n.get(d);k.addEventListener("dispose",C);const Re=k.textures,_e=k.isWebGLCubeRenderTarget===!0,Ke=Re.length>1;if(Ke||(le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture()),le.__version=d.version,o.memory.textures++),_e){J.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(d.mipmaps&&d.mipmaps.length>0){J.__webglFramebuffer[Be]=[];for(let be=0;be<d.mipmaps.length;be++)J.__webglFramebuffer[Be][be]=s.createFramebuffer()}else J.__webglFramebuffer[Be]=s.createFramebuffer()}else{if(d.mipmaps&&d.mipmaps.length>0){J.__webglFramebuffer=[];for(let Be=0;Be<d.mipmaps.length;Be++)J.__webglFramebuffer[Be]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Ke)for(let Be=0,be=Re.length;Be<be;Be++){const Ze=n.get(Re[Be]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=s.createTexture(),o.memory.textures++)}if(k.samples>0&&ke(k)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Be=0;Be<Re.length;Be++){const be=Re[Be];J.__webglColorRenderbuffer[Be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[Be]);const Ze=r.convert(be.format,be.colorSpace),Z=r.convert(be.type),ve=w(be.internalFormat,Ze,Z,be.colorSpace,k.isXRRenderTarget===!0),G=_(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,G,ve,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Be,s.RENDERBUFFER,J.__webglColorRenderbuffer[Be])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),te(J.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,le.__webglTexture),Ne(s.TEXTURE_CUBE_MAP,d);for(let Be=0;Be<6;Be++)if(d.mipmaps&&d.mipmaps.length>0)for(let be=0;be<d.mipmaps.length;be++)ee(J.__webglFramebuffer[Be][be],k,d,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,be);else ee(J.__webglFramebuffer[Be],k,d,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);x(d)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let Be=0,be=Re.length;Be<be;Be++){const Ze=Re[Be],Z=n.get(Ze);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture),Ne(s.TEXTURE_2D,Ze),ee(J.__webglFramebuffer,k,Ze,s.COLOR_ATTACHMENT0+Be,s.TEXTURE_2D,0),x(Ze)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let Be=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Be=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Be,le.__webglTexture),Ne(Be,d),d.mipmaps&&d.mipmaps.length>0)for(let be=0;be<d.mipmaps.length;be++)ee(J.__webglFramebuffer[be],k,d,s.COLOR_ATTACHMENT0,Be,be);else ee(J.__webglFramebuffer,k,d,s.COLOR_ATTACHMENT0,Be,0);x(d)&&g(Be),t.unbindTexture()}k.depthBuffer&&De(k)}function he(k){const d=k.textures;for(let J=0,le=d.length;J<le;J++){const Re=d[J];if(x(Re)){const _e=S(k),Ke=n.get(Re).__webglTexture;t.bindTexture(_e,Ke),g(_e),t.unbindTexture()}}}const Ae=[],H=[];function ge(k){if(k.samples>0){if(ke(k)===!1){const d=k.textures,J=k.width,le=k.height;let Re=s.COLOR_BUFFER_BIT;const _e=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ke=n.get(k),Be=d.length>1;if(Be)for(let be=0;be<d.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let be=0;be<d.length;be++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Re|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Re|=s.STENCIL_BUFFER_BIT)),Be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ke.__webglColorRenderbuffer[be]);const Ze=n.get(d[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ze,0)}s.blitFramebuffer(0,0,J,le,0,0,J,le,Re,s.NEAREST),c===!0&&(Ae.length=0,H.length=0,Ae.push(s.COLOR_ATTACHMENT0+be),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Ae.push(_e),H.push(_e),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,H)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Be)for(let be=0;be<d.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Ke.__webglColorRenderbuffer[be]);const Ze=n.get(d[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,Ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){const d=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[d])}}}function _(k){return Math.min(i.maxSamples,k.samples)}function ke(k){const d=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&d.__useRenderToTexture!==!1}function Se(k){const d=o.render.frame;f.get(k)!==d&&(f.set(k,d),k.update())}function L(k,d){const J=k.colorSpace,le=k.format,Re=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||J!==Si&&J!==Ir&&(sn.getTransfer(J)===_n?(le!==Zi||Re!==Bs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),d}function re(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=j,this.rebindTextures=Ge,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ke}function FM(s,e){function t(n,i=Ir){let r;const o=sn.getTransfer(i);if(n===Bs)return s.UNSIGNED_BYTE;if(n===Bh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Hh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Mm)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_m)return s.BYTE;if(n===bm)return s.SHORT;if(n===uc)return s.UNSIGNED_SHORT;if(n===Oh)return s.INT;if(n===io)return s.UNSIGNED_INT;if(n===gs)return s.FLOAT;if(n===pa)return s.HALF_FLOAT;if(n===wm)return s.ALPHA;if(n===Sm)return s.RGB;if(n===Zi)return s.RGBA;if(n===Em)return s.LUMINANCE;if(n===Tm)return s.LUMINANCE_ALPHA;if(n===Zo)return s.DEPTH_COMPONENT;if(n===aa)return s.DEPTH_STENCIL;if(n===Kl)return s.RED;if(n===Vh)return s.RED_INTEGER;if(n===Am)return s.RG;if(n===Gh)return s.RG_INTEGER;if(n===Wh)return s.RGBA_INTEGER;if(n===kl||n===Fl||n===zl||n===Ol)if(o===_n)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===kl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ol)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ku||n===Zu||n===Ju||n===Qu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ku)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ju)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eh||n===th||n===nh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eh||n===th)return o===_n?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===fh||n===uh||n===hh||n===dh||n===ph||n===mh||n===gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ih)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ah)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ch)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ph)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gh)return o===_n?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===xh||n===vh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return o===_n?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rm||n===yh||n===_h||n===bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const zM={type:"move"};class Au{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,n),g=this._getHandJoint(l,M);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=f.position.distanceTo(h.position),m=.02,v=.005;l.inputState.pinching&&p>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zM)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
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

}`;class HM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Fn,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Jn({vertexShader:OM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new fr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class VM extends ma{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,p=null,m=null,v=null;const M=new HM,x=t.getContextAttributes();let g=null,S=null;const w=[],y=[],R=new rt;let T=null;const C=new ri;C.viewport=new Zt;const I=new ri;I.viewport=new Zt;const P=[C,I],A=new Jv;let N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let me=w[se];return me===void 0&&(me=new Au,w[se]=me),me.getTargetRaySpace()},this.getControllerGrip=function(se){let me=w[se];return me===void 0&&(me=new Au,w[se]=me),me.getGripSpace()},this.getHand=function(se){let me=w[se];return me===void 0&&(me=new Au,w[se]=me),me.getHandSpace()};function U(se){const me=y.indexOf(se.inputSource);if(me===-1)return;const ee=w[me];ee!==void 0&&(ee.update(se.inputSource,se.frame,l||o),ee.dispatchEvent({type:se.type,data:se.inputSource}))}function B(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",X);for(let se=0;se<w.length;se++){const me=y[se];me!==null&&(y[se]=null,w[se].disconnect(me))}N=null,D=null,M.reset(),e.setRenderTarget(g),m=null,p=null,h=null,i=null,S=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){a=se,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(se){if(i=se,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",B),i.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ee=null,te=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?aa:Zo,te=x.stencil?oa:io);const De={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=new XRWebGLBinding(i,t),p=h.createProjectionLayer(De),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new zr(p.textureWidth,p.textureHeight,{format:Zi,type:Bs,depthTexture:new qm(p.textureWidth,p.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}else{const ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new zr(m.framebufferWidth,m.framebufferHeight,{format:Zi,type:Bs,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),We.setContext(i),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function X(se){for(let me=0;me<se.removed.length;me++){const ee=se.removed[me],te=y.indexOf(ee);te>=0&&(y[te]=null,w[te].disconnect(ee))}for(let me=0;me<se.added.length;me++){const ee=se.added[me];let te=y.indexOf(ee);if(te===-1){for(let De=0;De<w.length;De++)if(De>=y.length){y.push(ee),te=De;break}else if(y[De]===null){y[De]=ee,te=De;break}if(te===-1)break}const ye=w[te];ye&&ye.connect(ee)}}const W=new z,q=new z;function j(se,me,ee){W.setFromMatrixPosition(me.matrixWorld),q.setFromMatrixPosition(ee.matrixWorld);const te=W.distanceTo(q),ye=me.projectionMatrix.elements,De=ee.projectionMatrix.elements,Ge=ye[14]/(ye[10]-1),qe=ye[14]/(ye[10]+1),he=(ye[9]+1)/ye[5],Ae=(ye[9]-1)/ye[5],H=(ye[8]-1)/ye[0],ge=(De[8]+1)/De[0],_=Ge*H,ke=Ge*ge,Se=te/(-H+ge),L=Se*-H;if(me.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(L),se.translateZ(Se),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),ye[10]===-1)se.projectionMatrix.copy(me.projectionMatrix),se.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const re=Ge+Se,k=qe+Se,d=_-L,J=ke+(te-L),le=he*qe/k*re,Re=Ae*qe/k*re;se.projectionMatrix.makePerspective(d,J,le,Re,re,k),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function oe(se,me){me===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(me.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(i===null)return;let me=se.near,ee=se.far;M.texture!==null&&(M.depthNear>0&&(me=M.depthNear),M.depthFar>0&&(ee=M.depthFar)),A.near=I.near=C.near=me,A.far=I.far=C.far=ee,(N!==A.near||D!==A.far)&&(i.updateRenderState({depthNear:A.near,depthFar:A.far}),N=A.near,D=A.far),C.layers.mask=se.layers.mask|2,I.layers.mask=se.layers.mask|4,A.layers.mask=C.layers.mask|I.layers.mask;const te=se.parent,ye=A.cameras;oe(A,te);for(let De=0;De<ye.length;De++)oe(ye[De],te);ye.length===2?j(A,C,I):A.projectionMatrix.copy(C.projectionMatrix),ce(se,A,te)};function ce(se,me,ee){ee===null?se.matrix.copy(me.matrixWorld):(se.matrix.copy(ee.matrixWorld),se.matrix.invert(),se.matrix.multiply(me.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(me.projectionMatrix),se.projectionMatrixInverse.copy(me.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=ca*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(se){c=se,p!==null&&(p.fixedFoveation=se),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=se)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(A)};let de=null;function Ne(se,me){if(f=me.getViewerPose(l||o),v=me,f!==null){const ee=f.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let te=!1;ee.length!==A.cameras.length&&(A.cameras.length=0,te=!0);for(let De=0;De<ee.length;De++){const Ge=ee[De];let qe=null;if(m!==null)qe=m.getViewport(Ge);else{const Ae=h.getViewSubImage(p,Ge);qe=Ae.viewport,De===0&&(e.setRenderTargetTextures(S,Ae.colorTexture,p.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(S))}let he=P[De];he===void 0&&(he=new ri,he.layers.enable(De),he.viewport=new Zt,P[De]=he),he.matrix.fromArray(Ge.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Ge.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(qe.x,qe.y,qe.width,qe.height),De===0&&(A.matrix.copy(he.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),te===!0&&A.cameras.push(he)}const ye=i.enabledFeatures;if(ye&&ye.includes("depth-sensing")){const De=h.getDepthInformation(ee[0]);De&&De.isValid&&De.texture&&M.init(e,De,i.renderState)}}for(let ee=0;ee<w.length;ee++){const te=y[ee],ye=w[ee];te!==null&&ye!==void 0&&ye.update(te,me,l||o)}de&&de(se,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),v=null}const We=new sg;We.setAnimationLoop(Ne),this.setAnimationLoop=function(se){de=se},this.dispose=function(){}}}const Yr=new xs,GM=new St;function WM(s,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,zm(s)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function i(x,g,S,w,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),h(x,g)):g.isMeshPhongMaterial?(r(x,g),f(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&m(x,g,y)):g.isMeshMatcapMaterial?(r(x,g),v(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),M(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?c(x,g,S,w):g.isSpriteMaterial?l(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===Mi&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===Mi&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);const S=e.get(g),w=S.envMap,y=S.envMapRotation;w&&(x.envMap.value=w,Yr.copy(y),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),x.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(Yr)),x.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function c(x,g,S,w){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*S,x.scale.value=w*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function l(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function f(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function h(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,S){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mi&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,g){g.matcap&&(x.matcap.value=g.matcap)}function M(x,g){const S=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function XM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,w){const y=w.program;n.uniformBlockBinding(S,y)}function l(S,w){let y=i[S.id];y===void 0&&(v(S),y=f(S),i[S.id]=y,S.addEventListener("dispose",x));const R=w.program;n.updateUBOMapping(S,R);const T=e.render.frame;r[S.id]!==T&&(p(S),r[S.id]=T)}function f(S){const w=h();S.__bindingPointIndex=w;const y=s.createBuffer(),R=S.__size,T=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,R,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,y),y}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){const w=i[S.id],y=S.uniforms,R=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let T=0,C=y.length;T<C;T++){const I=Array.isArray(y[T])?y[T]:[y[T]];for(let P=0,A=I.length;P<A;P++){const N=I[P];if(m(N,T,P,R)===!0){const D=N.__offset,U=Array.isArray(N.value)?N.value:[N.value];let B=0;for(let X=0;X<U.length;X++){const W=U[X],q=M(W);typeof W=="number"||typeof W=="boolean"?(N.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,D+B,N.__data)):W.isMatrix3?(N.__data[0]=W.elements[0],N.__data[1]=W.elements[1],N.__data[2]=W.elements[2],N.__data[3]=0,N.__data[4]=W.elements[3],N.__data[5]=W.elements[4],N.__data[6]=W.elements[5],N.__data[7]=0,N.__data[8]=W.elements[6],N.__data[9]=W.elements[7],N.__data[10]=W.elements[8],N.__data[11]=0):(W.toArray(N.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(S,w,y,R){const T=S.value,C=w+"_"+y;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{const I=R[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function v(S){const w=S.uniforms;let y=0;const R=16;for(let C=0,I=w.length;C<I;C++){const P=Array.isArray(w[C])?w[C]:[w[C]];for(let A=0,N=P.length;A<N;A++){const D=P[A],U=Array.isArray(D.value)?D.value:[D.value];for(let B=0,X=U.length;B<X;B++){const W=U[B],q=M(W),j=y%R,oe=j%q.boundary,ce=j+oe;y+=oe,ce!==0&&R-ce<q.storage&&(y+=R-ce),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=q.storage}}}const T=y%R;return T>0&&(y+=R-T),S.__size=y,S.__cache={},this}function M(S){const w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function x(S){const w=S.target;w.removeEventListener("dispose",x);const y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function g(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:c,update:l,dispose:g}}class qM{constructor(e={}){const{canvas:t=_x(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),M=new Int32Array(4);let x=null,g=null;const S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=kr,this.toneMappingExposure=1;const y=this;let R=!1,T=0,C=0,I=null,P=-1,A=null;const N=new Zt,D=new Zt;let U=null;const B=new ft(0);let X=0,W=t.width,q=t.height,j=1,oe=null,ce=null;const de=new Zt(0,0,W,q),Ne=new Zt(0,0,W,q);let We=!1;const se=new Zl;let me=!1,ee=!1;this.transmissionResolutionScale=1;const te=new St,ye=new St,De=new z,Ge=new Zt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let he=!1;function Ae(){return I===null?j:1}let H=n;function ge(O,ie){return t.getContext(O,ie)}try{const O={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fh}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Qe,!1),H===null){const ie="webgl2";if(H=ge(ie,O),H===null)throw ge(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let _,ke,Se,L,re,k,d,J,le,Re,_e,Ke,Be,be,Ze,Z,ve,G,Q,fe,Ue,Xe,tt,Y;function ze(){_=new tb(H),_.init(),Xe=new FM(H,_),ke=new $2(H,_,e,Xe),Se=new UM(H,_),ke.reverseDepthBuffer&&p&&Se.buffers.depth.setReversed(!0),L=new sb(H),re=new MM,k=new kM(H,_,Se,re,ke,Xe,L),d=new Z2(y),J=new eb(y),le=new uy(H),tt=new Y2(H,le),Re=new nb(H,le,L,tt),_e=new ob(H,Re,le,L),Q=new rb(H,ke,k),Z=new K2(re),Ke=new bM(y,d,J,_,ke,tt,Z),Be=new WM(y,re),be=new SM,Ze=new PM(_),G=new q2(y,d,J,Se,_e,m,c),ve=new DM(y,_e,ke),Y=new XM(H,L,ke,Se),fe=new j2(H,_,L),Ue=new ib(H,_,L),L.programs=Ke.programs,y.capabilities=ke,y.extensions=_,y.properties=re,y.renderLists=be,y.shadowMap=ve,y.state=Se,y.info=L}ze();const pe=new VM(y,H);this.xr=pe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const O=_.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=_.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(O){O!==void 0&&(j=O,this.setSize(W,q,!1))},this.getSize=function(O){return O.set(W,q)},this.setSize=function(O,ie,we=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=O,q=ie,t.width=Math.floor(O*j),t.height=Math.floor(ie*j),we===!0&&(t.style.width=O+"px",t.style.height=ie+"px"),this.setViewport(0,0,O,ie)},this.getDrawingBufferSize=function(O){return O.set(W*j,q*j).floor()},this.setDrawingBufferSize=function(O,ie,we){W=O,q=ie,j=we,t.width=Math.floor(O*we),t.height=Math.floor(ie*we),this.setViewport(0,0,O,ie)},this.getCurrentViewport=function(O){return O.copy(N)},this.getViewport=function(O){return O.copy(de)},this.setViewport=function(O,ie,we,Te){O.isVector4?de.set(O.x,O.y,O.z,O.w):de.set(O,ie,we,Te),Se.viewport(N.copy(de).multiplyScalar(j).round())},this.getScissor=function(O){return O.copy(Ne)},this.setScissor=function(O,ie,we,Te){O.isVector4?Ne.set(O.x,O.y,O.z,O.w):Ne.set(O,ie,we,Te),Se.scissor(D.copy(Ne).multiplyScalar(j).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(O){Se.setScissorTest(We=O)},this.setOpaqueSort=function(O){oe=O},this.setTransparentSort=function(O){ce=O},this.getClearColor=function(O){return O.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor.apply(G,arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha.apply(G,arguments)},this.clear=function(O=!0,ie=!0,we=!0){let Te=0;if(O){let ae=!1;if(I!==null){const Ye=I.texture.format;ae=Ye===Wh||Ye===Gh||Ye===Vh}if(ae){const Ye=I.texture.type,ot=Ye===Bs||Ye===io||Ye===uc||Ye===oa||Ye===Bh||Ye===Hh,dt=G.getClearColor(),gt=G.getClearAlpha(),bt=dt.r,At=dt.g,_t=dt.b;ot?(v[0]=bt,v[1]=At,v[2]=_t,v[3]=gt,H.clearBufferuiv(H.COLOR,0,v)):(M[0]=bt,M[1]=At,M[2]=_t,M[3]=gt,H.clearBufferiv(H.COLOR,0,M))}else Te|=H.COLOR_BUFFER_BIT}ie&&(Te|=H.DEPTH_BUFFER_BIT),we&&(Te|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Qe,!1),G.dispose(),be.dispose(),Ze.dispose(),re.dispose(),d.dispose(),J.dispose(),_e.dispose(),tt.dispose(),Y.dispose(),Ke.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Ei),pe.removeEventListener("sessionend",ns),Vn.stop()};function Pe(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function nt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const O=L.autoReset,ie=ve.enabled,we=ve.autoUpdate,Te=ve.needsUpdate,ae=ve.type;ze(),L.autoReset=O,ve.enabled=ie,ve.autoUpdate=we,ve.needsUpdate=Te,ve.type=ae}function Qe(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ht(O){const ie=O.target;ie.removeEventListener("dispose",ht),Et(ie)}function Et(O){Qt(O),re.remove(O)}function Qt(O){const ie=re.get(O).programs;ie!==void 0&&(ie.forEach(function(we){Ke.releaseProgram(we)}),O.isShaderMaterial&&Ke.releaseShaderCache(O))}this.renderBufferDirect=function(O,ie,we,Te,ae,Ye){ie===null&&(ie=qe);const ot=ae.isMesh&&ae.matrixWorld.determinant()<0,dt=ci(O,ie,we,Te,ae);Se.setMaterial(Te,ot);let gt=we.index,bt=1;if(Te.wireframe===!0){if(gt=Re.getWireframeAttribute(we),gt===void 0)return;bt=2}const At=we.drawRange,_t=we.attributes.position;let Ot=At.start*bt,Xt=(At.start+At.count)*bt;Ye!==null&&(Ot=Math.max(Ot,Ye.start*bt),Xt=Math.min(Xt,(Ye.start+Ye.count)*bt)),gt!==null?(Ot=Math.max(Ot,0),Xt=Math.min(Xt,gt.count)):_t!=null&&(Ot=Math.max(Ot,0),Xt=Math.min(Xt,_t.count));const Rn=Xt-Ot;if(Rn<0||Rn===1/0)return;tt.setup(ae,Te,dt,we,gt);let wn,Gt=fe;if(gt!==null&&(wn=le.get(gt),Gt=Ue,Gt.setIndex(wn)),ae.isMesh)Te.wireframe===!0?(Se.setLineWidth(Te.wireframeLinewidth*Ae()),Gt.setMode(H.LINES)):Gt.setMode(H.TRIANGLES);else if(ae.isLine){let wt=Te.linewidth;wt===void 0&&(wt=1),Se.setLineWidth(wt*Ae()),ae.isLineSegments?Gt.setMode(H.LINES):ae.isLineLoop?Gt.setMode(H.LINE_LOOP):Gt.setMode(H.LINE_STRIP)}else ae.isPoints?Gt.setMode(H.POINTS):ae.isSprite&&Gt.setMode(H.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)Gt.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(_.get("WEBGL_multi_draw"))Gt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const wt=ae._multiDrawStarts,Bn=ae._multiDrawCounts,tn=ae._multiDrawCount,li=gt?le.get(gt).bytesPerElement:1,fi=re.get(Te).currentProgram.getUniforms();for(let ue=0;ue<tn;ue++)fi.setValue(H,"_gl_DrawID",ue),Gt.render(wt[ue]/li,Bn[ue])}else if(ae.isInstancedMesh)Gt.renderInstances(Ot,Rn,ae.count);else if(we.isInstancedBufferGeometry){const wt=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,Bn=Math.min(we.instanceCount,wt);Gt.renderInstances(Ot,Rn,Bn)}else Gt.render(Ot,Rn)};function It(O,ie,we){O.transparent===!0&&O.side===Bi&&O.forceSinglePass===!1?(O.side=Mi,O.needsUpdate=!0,Mn(O,ie,we),O.side=zs,O.needsUpdate=!0,Mn(O,ie,we),O.side=Bi):Mn(O,ie,we)}this.compile=function(O,ie,we=null){we===null&&(we=O),g=Ze.get(we),g.init(ie),w.push(g),we.traverseVisible(function(ae){ae.isLight&&ae.layers.test(ie.layers)&&(g.pushLight(ae),ae.castShadow&&g.pushShadow(ae))}),O!==we&&O.traverseVisible(function(ae){ae.isLight&&ae.layers.test(ie.layers)&&(g.pushLight(ae),ae.castShadow&&g.pushShadow(ae))}),g.setupLights();const Te=new Set;return O.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Ye=ae.material;if(Ye)if(Array.isArray(Ye))for(let ot=0;ot<Ye.length;ot++){const dt=Ye[ot];It(dt,we,ae),Te.add(dt)}else It(Ye,we,ae),Te.add(Ye)}),w.pop(),g=null,Te},this.compileAsync=function(O,ie,we=null){const Te=this.compile(O,ie,we);return new Promise(ae=>{function Ye(){if(Te.forEach(function(ot){re.get(ot).currentProgram.isReady()&&Te.delete(ot)}),Te.size===0){ae(O);return}setTimeout(Ye,10)}_.get("KHR_parallel_shader_compile")!==null?Ye():setTimeout(Ye,10)})};let Rt=null;function Vt(O){Rt&&Rt(O)}function Ei(){Vn.stop()}function ns(){Vn.start()}const Vn=new sg;Vn.setAnimationLoop(Vt),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(O){Rt=O,pe.setAnimationLoop(O),O===null?Vn.stop():Vn.start()},pe.addEventListener("sessionstart",Ei),pe.addEventListener("sessionend",ns),this.render=function(O,ie){if(ie!==void 0&&ie.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(ie),ie=pe.getCamera()),O.isScene===!0&&O.onBeforeRender(y,O,ie,I),g=Ze.get(O,w.length),g.init(ie),w.push(g),ye.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),se.setFromProjectionMatrix(ye),ee=this.localClippingEnabled,me=Z.init(this.clippingPlanes,ee),x=be.get(O,S.length),x.init(),S.push(x),pe.enabled===!0&&pe.isPresenting===!0){const Ye=y.xr.getDepthSensingMesh();Ye!==null&&Di(Ye,ie,-1/0,y.sortObjects)}Di(O,ie,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(oe,ce),he=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,he&&G.addToRenderList(x,O),this.info.render.frame++,me===!0&&Z.beginShadows();const we=g.state.shadowsArray;ve.render(we,O,ie),me===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();const Te=x.opaque,ae=x.transmissive;if(g.setupLights(),ie.isArrayCamera){const Ye=ie.cameras;if(ae.length>0)for(let ot=0,dt=Ye.length;ot<dt;ot++){const gt=Ye[ot];jn(Te,ae,O,gt)}he&&G.render(O);for(let ot=0,dt=Ye.length;ot<dt;ot++){const gt=Ye[ot];zn(x,O,gt,gt.viewport)}}else ae.length>0&&jn(Te,ae,O,ie),he&&G.render(O),zn(x,O,ie);I!==null&&C===0&&(k.updateMultisampleRenderTarget(I),k.updateRenderTargetMipmap(I)),O.isScene===!0&&O.onAfterRender(y,O,ie),tt.resetDefaultState(),P=-1,A=null,w.pop(),w.length>0?(g=w[w.length-1],me===!0&&Z.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Di(O,ie,we,Te){if(O.visible===!1)return;if(O.layers.test(ie.layers)){if(O.isGroup)we=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ie);else if(O.isLight)g.pushLight(O),O.castShadow&&g.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||se.intersectsSprite(O)){Te&&Ge.setFromMatrixPosition(O.matrixWorld).applyMatrix4(ye);const ot=_e.update(O),dt=O.material;dt.visible&&x.push(O,ot,dt,we,Ge.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||se.intersectsObject(O))){const ot=_e.update(O),dt=O.material;if(Te&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Ge.copy(O.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Ge.copy(ot.boundingSphere.center)),Ge.applyMatrix4(O.matrixWorld).applyMatrix4(ye)),Array.isArray(dt)){const gt=ot.groups;for(let bt=0,At=gt.length;bt<At;bt++){const _t=gt[bt],Ot=dt[_t.materialIndex];Ot&&Ot.visible&&x.push(O,ot,Ot,we,Ge.z,_t)}}else dt.visible&&x.push(O,ot,dt,we,Ge.z,null)}}const Ye=O.children;for(let ot=0,dt=Ye.length;ot<dt;ot++)Di(Ye[ot],ie,we,Te)}function zn(O,ie,we,Te){const ae=O.opaque,Ye=O.transmissive,ot=O.transparent;g.setupLightsView(we),me===!0&&Z.setGlobalState(y.clippingPlanes,we),Te&&Se.viewport(N.copy(Te)),ae.length>0&&An(ae,ie,we),Ye.length>0&&An(Ye,ie,we),ot.length>0&&An(ot,ie,we),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function jn(O,ie,we,Te){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Te.id]===void 0&&(g.state.transmissionRenderTarget[Te.id]=new zr(1,1,{generateMipmaps:!0,type:_.has("EXT_color_buffer_half_float")||_.has("EXT_color_buffer_float")?pa:Bs,minFilter:ar,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:sn.workingColorSpace}));const Ye=g.state.transmissionRenderTarget[Te.id],ot=Te.viewport||N;Ye.setSize(ot.z*y.transmissionResolutionScale,ot.w*y.transmissionResolutionScale);const dt=y.getRenderTarget();y.setRenderTarget(Ye),y.getClearColor(B),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),he&&G.render(we);const gt=y.toneMapping;y.toneMapping=kr;const bt=Te.viewport;if(Te.viewport!==void 0&&(Te.viewport=void 0),g.setupLightsView(Te),me===!0&&Z.setGlobalState(y.clippingPlanes,Te),An(O,we,Te),k.updateMultisampleRenderTarget(Ye),k.updateRenderTargetMipmap(Ye),_.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let _t=0,Ot=ie.length;_t<Ot;_t++){const Xt=ie[_t],Rn=Xt.object,wn=Xt.geometry,Gt=Xt.material,wt=Xt.group;if(Gt.side===Bi&&Rn.layers.test(Te.layers)){const Bn=Gt.side;Gt.side=Mi,Gt.needsUpdate=!0,Pt(Rn,we,Te,wn,Gt,wt),Gt.side=Bn,Gt.needsUpdate=!0,At=!0}}At===!0&&(k.updateMultisampleRenderTarget(Ye),k.updateRenderTargetMipmap(Ye))}y.setRenderTarget(dt),y.setClearColor(B,X),bt!==void 0&&(Te.viewport=bt),y.toneMapping=gt}function An(O,ie,we){const Te=ie.isScene===!0?ie.overrideMaterial:null;for(let ae=0,Ye=O.length;ae<Ye;ae++){const ot=O[ae],dt=ot.object,gt=ot.geometry,bt=Te===null?ot.material:Te,At=ot.group;dt.layers.test(we.layers)&&Pt(dt,ie,we,gt,bt,At)}}function Pt(O,ie,we,Te,ae,Ye){O.onBeforeRender(y,ie,we,Te,ae,Ye),O.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ae.onBeforeRender(y,ie,we,Te,O,Ye),ae.transparent===!0&&ae.side===Bi&&ae.forceSinglePass===!1?(ae.side=Mi,ae.needsUpdate=!0,y.renderBufferDirect(we,ie,Te,ae,O,Ye),ae.side=zs,ae.needsUpdate=!0,y.renderBufferDirect(we,ie,Te,ae,O,Ye),ae.side=Bi):y.renderBufferDirect(we,ie,Te,ae,O,Ye),O.onAfterRender(y,ie,we,Te,ae,Ye)}function Mn(O,ie,we){ie.isScene!==!0&&(ie=qe);const Te=re.get(O),ae=g.state.lights,Ye=g.state.shadowsArray,ot=ae.state.version,dt=Ke.getParameters(O,ae.state,Ye,ie,we),gt=Ke.getProgramCacheKey(dt);let bt=Te.programs;Te.environment=O.isMeshStandardMaterial?ie.environment:null,Te.fog=ie.fog,Te.envMap=(O.isMeshStandardMaterial?J:d).get(O.envMap||Te.environment),Te.envMapRotation=Te.environment!==null&&O.envMap===null?ie.environmentRotation:O.envMapRotation,bt===void 0&&(O.addEventListener("dispose",ht),bt=new Map,Te.programs=bt);let At=bt.get(gt);if(At!==void 0){if(Te.currentProgram===At&&Te.lightsStateVersion===ot)return is(O,dt),At}else dt.uniforms=Ke.getUniforms(O),O.onBeforeCompile(dt,y),At=Ke.acquireProgram(dt,gt),bt.set(gt,At),Te.uniforms=dt.uniforms;const _t=Te.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(_t.clippingPlanes=Z.uniform),is(O,dt),Te.needsLights=Gn(O),Te.lightsStateVersion=ot,Te.needsLights&&(_t.ambientLightColor.value=ae.state.ambient,_t.lightProbe.value=ae.state.probe,_t.directionalLights.value=ae.state.directional,_t.directionalLightShadows.value=ae.state.directionalShadow,_t.spotLights.value=ae.state.spot,_t.spotLightShadows.value=ae.state.spotShadow,_t.rectAreaLights.value=ae.state.rectArea,_t.ltc_1.value=ae.state.rectAreaLTC1,_t.ltc_2.value=ae.state.rectAreaLTC2,_t.pointLights.value=ae.state.point,_t.pointLightShadows.value=ae.state.pointShadow,_t.hemisphereLights.value=ae.state.hemi,_t.directionalShadowMap.value=ae.state.directionalShadowMap,_t.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,_t.spotShadowMap.value=ae.state.spotShadowMap,_t.spotLightMatrix.value=ae.state.spotLightMatrix,_t.spotLightMap.value=ae.state.spotLightMap,_t.pointShadowMap.value=ae.state.pointShadowMap,_t.pointShadowMatrix.value=ae.state.pointShadowMatrix),Te.currentProgram=At,Te.uniformsList=null,At}function en(O){if(O.uniformsList===null){const ie=O.currentProgram.getUniforms();O.uniformsList=Hl.seqWithValue(ie.seq,O.uniforms)}return O.uniformsList}function is(O,ie){const we=re.get(O);we.outputColorSpace=ie.outputColorSpace,we.batching=ie.batching,we.batchingColor=ie.batchingColor,we.instancing=ie.instancing,we.instancingColor=ie.instancingColor,we.instancingMorph=ie.instancingMorph,we.skinning=ie.skinning,we.morphTargets=ie.morphTargets,we.morphNormals=ie.morphNormals,we.morphColors=ie.morphColors,we.morphTargetsCount=ie.morphTargetsCount,we.numClippingPlanes=ie.numClippingPlanes,we.numIntersection=ie.numClipIntersection,we.vertexAlphas=ie.vertexAlphas,we.vertexTangents=ie.vertexTangents,we.toneMapping=ie.toneMapping}function ci(O,ie,we,Te,ae){ie.isScene!==!0&&(ie=qe),k.resetTextureUnits();const Ye=ie.fog,ot=Te.isMeshStandardMaterial?ie.environment:null,dt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Si,gt=(Te.isMeshStandardMaterial?J:d).get(Te.envMap||ot),bt=Te.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,At=!!we.attributes.tangent&&(!!Te.normalMap||Te.anisotropy>0),_t=!!we.morphAttributes.position,Ot=!!we.morphAttributes.normal,Xt=!!we.morphAttributes.color;let Rn=kr;Te.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Rn=y.toneMapping);const wn=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,Gt=wn!==void 0?wn.length:0,wt=re.get(Te),Bn=g.state.lights;if(me===!0&&(ee===!0||O!==A)){const xt=O===A&&Te.id===P;Z.setState(Te,O,xt)}let tn=!1;Te.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Bn.state.version||wt.outputColorSpace!==dt||ae.isBatchedMesh&&wt.batching===!1||!ae.isBatchedMesh&&wt.batching===!0||ae.isBatchedMesh&&wt.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&wt.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&wt.instancing===!1||!ae.isInstancedMesh&&wt.instancing===!0||ae.isSkinnedMesh&&wt.skinning===!1||!ae.isSkinnedMesh&&wt.skinning===!0||ae.isInstancedMesh&&wt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&wt.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&wt.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&wt.instancingMorph===!1&&ae.morphTexture!==null||wt.envMap!==gt||Te.fog===!0&&wt.fog!==Ye||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Z.numPlanes||wt.numIntersection!==Z.numIntersection)||wt.vertexAlphas!==bt||wt.vertexTangents!==At||wt.morphTargets!==_t||wt.morphNormals!==Ot||wt.morphColors!==Xt||wt.toneMapping!==Rn||wt.morphTargetsCount!==Gt)&&(tn=!0):(tn=!0,wt.__version=Te.version);let li=wt.currentProgram;tn===!0&&(li=Mn(Te,ie,ae));let fi=!1,ue=!1,Fe=!1;const at=li.getUniforms(),et=wt.uniforms;if(Se.useProgram(li.program)&&(fi=!0,ue=!0,Fe=!0),Te.id!==P&&(P=Te.id,ue=!0),fi||A!==O){Se.buffers.depth.getReversed()?(te.copy(O.projectionMatrix),Mx(te),wx(te),at.setValue(H,"projectionMatrix",te)):at.setValue(H,"projectionMatrix",O.projectionMatrix),at.setValue(H,"viewMatrix",O.matrixWorldInverse);const Tt=at.map.cameraPosition;Tt!==void 0&&Tt.setValue(H,De.setFromMatrixPosition(O.matrixWorld)),ke.logarithmicDepthBuffer&&at.setValue(H,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(Te.isMeshPhongMaterial||Te.isMeshToonMaterial||Te.isMeshLambertMaterial||Te.isMeshBasicMaterial||Te.isMeshStandardMaterial||Te.isShaderMaterial)&&at.setValue(H,"isOrthographic",O.isOrthographicCamera===!0),A!==O&&(A=O,ue=!0,Fe=!0)}if(ae.isSkinnedMesh){at.setOptional(H,ae,"bindMatrix"),at.setOptional(H,ae,"bindMatrixInverse");const xt=ae.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),at.setValue(H,"boneTexture",xt.boneTexture,k))}ae.isBatchedMesh&&(at.setOptional(H,ae,"batchingTexture"),at.setValue(H,"batchingTexture",ae._matricesTexture,k),at.setOptional(H,ae,"batchingIdTexture"),at.setValue(H,"batchingIdTexture",ae._indirectTexture,k),at.setOptional(H,ae,"batchingColorTexture"),ae._colorsTexture!==null&&at.setValue(H,"batchingColorTexture",ae._colorsTexture,k));const pt=we.morphAttributes;if((pt.position!==void 0||pt.normal!==void 0||pt.color!==void 0)&&Q.update(ae,we,li),(ue||wt.receiveShadow!==ae.receiveShadow)&&(wt.receiveShadow=ae.receiveShadow,at.setValue(H,"receiveShadow",ae.receiveShadow)),Te.isMeshGouraudMaterial&&Te.envMap!==null&&(et.envMap.value=gt,et.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),Te.isMeshStandardMaterial&&Te.envMap===null&&ie.environment!==null&&(et.envMapIntensity.value=ie.environmentIntensity),ue&&(at.setValue(H,"toneMappingExposure",y.toneMappingExposure),wt.needsLights&&Ln(et,Fe),Ye&&Te.fog===!0&&Be.refreshFogUniforms(et,Ye),Be.refreshMaterialUniforms(et,Te,j,q,g.state.transmissionRenderTarget[O.id]),Hl.upload(H,en(wt),et,k)),Te.isShaderMaterial&&Te.uniformsNeedUpdate===!0&&(Hl.upload(H,en(wt),et,k),Te.uniformsNeedUpdate=!1),Te.isSpriteMaterial&&at.setValue(H,"center",ae.center),at.setValue(H,"modelViewMatrix",ae.modelViewMatrix),at.setValue(H,"normalMatrix",ae.normalMatrix),at.setValue(H,"modelMatrix",ae.matrixWorld),Te.isShaderMaterial||Te.isRawShaderMaterial){const xt=Te.uniformsGroups;for(let Tt=0,qt=xt.length;Tt<qt;Tt++){const En=xt[Tt];Y.update(En,li),Y.bind(En,li)}}return li}function Ln(O,ie){O.ambientLightColor.needsUpdate=ie,O.lightProbe.needsUpdate=ie,O.directionalLights.needsUpdate=ie,O.directionalLightShadows.needsUpdate=ie,O.pointLights.needsUpdate=ie,O.pointLightShadows.needsUpdate=ie,O.spotLights.needsUpdate=ie,O.spotLightShadows.needsUpdate=ie,O.rectAreaLights.needsUpdate=ie,O.hemisphereLights.needsUpdate=ie}function Gn(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(O,ie,we){re.get(O.texture).__webglTexture=ie,re.get(O.depthTexture).__webglTexture=we;const Te=re.get(O);Te.__hasExternalTextures=!0,Te.__autoAllocateDepthBuffer=we===void 0,Te.__autoAllocateDepthBuffer||_.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,ie){const we=re.get(O);we.__webglFramebuffer=ie,we.__useDefaultFramebuffer=ie===void 0};const On=H.createFramebuffer();this.setRenderTarget=function(O,ie=0,we=0){I=O,T=ie,C=we;let Te=!0,ae=null,Ye=!1,ot=!1;if(O){const gt=re.get(O);if(gt.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(H.FRAMEBUFFER,null),Te=!1;else if(gt.__webglFramebuffer===void 0)k.setupRenderTarget(O);else if(gt.__hasExternalTextures)k.rebindTextures(O,re.get(O.texture).__webglTexture,re.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){const _t=O.depthTexture;if(gt.__boundDepthTexture!==_t){if(_t!==null&&re.has(_t)&&(O.width!==_t.image.width||O.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(O)}}const bt=O.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ot=!0);const At=re.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(At[ie])?ae=At[ie][we]:ae=At[ie],Ye=!0):O.samples>0&&k.useMultisampledRTT(O)===!1?ae=re.get(O).__webglMultisampledFramebuffer:Array.isArray(At)?ae=At[we]:ae=At,N.copy(O.viewport),D.copy(O.scissor),U=O.scissorTest}else N.copy(de).multiplyScalar(j).floor(),D.copy(Ne).multiplyScalar(j).floor(),U=We;if(we!==0&&(ae=On),Se.bindFramebuffer(H.FRAMEBUFFER,ae)&&Te&&Se.drawBuffers(O,ae),Se.viewport(N),Se.scissor(D),Se.setScissorTest(U),Ye){const gt=re.get(O.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+ie,gt.__webglTexture,we)}else if(ot){const gt=re.get(O.texture),bt=ie;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,gt.__webglTexture,we,bt)}else if(O!==null&&we!==0){const gt=re.get(O.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gt.__webglTexture,we)}P=-1},this.readRenderTargetPixels=function(O,ie,we,Te,ae,Ye,ot){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=re.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ot!==void 0&&(dt=dt[ot]),dt){Se.bindFramebuffer(H.FRAMEBUFFER,dt);try{const gt=O.texture,bt=gt.format,At=gt.type;if(!ke.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ie>=0&&ie<=O.width-Te&&we>=0&&we<=O.height-ae&&H.readPixels(ie,we,Te,ae,Xe.convert(bt),Xe.convert(At),Ye)}finally{const gt=I!==null?re.get(I).__webglFramebuffer:null;Se.bindFramebuffer(H.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(O,ie,we,Te,ae,Ye,ot){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=re.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ot!==void 0&&(dt=dt[ot]),dt){const gt=O.texture,bt=gt.format,At=gt.type;if(!ke.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ie>=0&&ie<=O.width-Te&&we>=0&&we<=O.height-ae){Se.bindFramebuffer(H.FRAMEBUFFER,dt);const _t=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,_t),H.bufferData(H.PIXEL_PACK_BUFFER,Ye.byteLength,H.STREAM_READ),H.readPixels(ie,we,Te,ae,Xe.convert(bt),Xe.convert(At),0);const Ot=I!==null?re.get(I).__webglFramebuffer:null;Se.bindFramebuffer(H.FRAMEBUFFER,Ot);const Xt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await bx(H,Xt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,_t),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ye),H.deleteBuffer(_t),H.deleteSync(Xt),Ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ie=null,we=0){O.isTexture!==!0&&(Xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ie=arguments[0]||null,O=arguments[1]);const Te=Math.pow(2,-we),ae=Math.floor(O.image.width*Te),Ye=Math.floor(O.image.height*Te),ot=ie!==null?ie.x:0,dt=ie!==null?ie.y:0;k.setTexture2D(O,0),H.copyTexSubImage2D(H.TEXTURE_2D,we,0,0,ot,dt,ae,Ye),Se.unbindTexture()};const Ni=H.createFramebuffer(),Ti=H.createFramebuffer();this.copyTextureToTexture=function(O,ie,we=null,Te=null,ae=0,Ye=null){O.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture function signature has changed."),Te=arguments[0]||null,O=arguments[1],ie=arguments[2],Ye=arguments[3]||0,we=null),Ye===null&&(ae!==0?(Xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ye=ae,ae=0):Ye=0);let ot,dt,gt,bt,At,_t,Ot,Xt,Rn;const wn=O.isCompressedTexture?O.mipmaps[Ye]:O.image;if(we!==null)ot=we.max.x-we.min.x,dt=we.max.y-we.min.y,gt=we.isBox3?we.max.z-we.min.z:1,bt=we.min.x,At=we.min.y,_t=we.isBox3?we.min.z:0;else{const pt=Math.pow(2,-ae);ot=Math.floor(wn.width*pt),dt=Math.floor(wn.height*pt),O.isDataArrayTexture?gt=wn.depth:O.isData3DTexture?gt=Math.floor(wn.depth*pt):gt=1,bt=0,At=0,_t=0}Te!==null?(Ot=Te.x,Xt=Te.y,Rn=Te.z):(Ot=0,Xt=0,Rn=0);const Gt=Xe.convert(ie.format),wt=Xe.convert(ie.type);let Bn;ie.isData3DTexture?(k.setTexture3D(ie,0),Bn=H.TEXTURE_3D):ie.isDataArrayTexture||ie.isCompressedArrayTexture?(k.setTexture2DArray(ie,0),Bn=H.TEXTURE_2D_ARRAY):(k.setTexture2D(ie,0),Bn=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,ie.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ie.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,ie.unpackAlignment);const tn=H.getParameter(H.UNPACK_ROW_LENGTH),li=H.getParameter(H.UNPACK_IMAGE_HEIGHT),fi=H.getParameter(H.UNPACK_SKIP_PIXELS),ue=H.getParameter(H.UNPACK_SKIP_ROWS),Fe=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,wn.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,wn.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,bt),H.pixelStorei(H.UNPACK_SKIP_ROWS,At),H.pixelStorei(H.UNPACK_SKIP_IMAGES,_t);const at=O.isDataArrayTexture||O.isData3DTexture,et=ie.isDataArrayTexture||ie.isData3DTexture;if(O.isDepthTexture){const pt=re.get(O),xt=re.get(ie),Tt=re.get(pt.__renderTarget),qt=re.get(xt.__renderTarget);Se.bindFramebuffer(H.READ_FRAMEBUFFER,Tt.__webglFramebuffer),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let En=0;En<gt;En++)at&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,re.get(O).__webglTexture,ae,_t+En),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,re.get(ie).__webglTexture,Ye,Rn+En)),H.blitFramebuffer(bt,At,ot,dt,Ot,Xt,ot,dt,H.DEPTH_BUFFER_BIT,H.NEAREST);Se.bindFramebuffer(H.READ_FRAMEBUFFER,null),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ae!==0||O.isRenderTargetTexture||re.has(O)){const pt=re.get(O),xt=re.get(ie);Se.bindFramebuffer(H.READ_FRAMEBUFFER,Ni),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ti);for(let Tt=0;Tt<gt;Tt++)at?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.__webglTexture,ae,_t+Tt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pt.__webglTexture,ae),et?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xt.__webglTexture,Ye,Rn+Tt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,Ye),ae!==0?H.blitFramebuffer(bt,At,ot,dt,Ot,Xt,ot,dt,H.COLOR_BUFFER_BIT,H.NEAREST):et?H.copyTexSubImage3D(Bn,Ye,Ot,Xt,Rn+Tt,bt,At,ot,dt):H.copyTexSubImage2D(Bn,Ye,Ot,Xt,bt,At,ot,dt);Se.bindFramebuffer(H.READ_FRAMEBUFFER,null),Se.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else et?O.isDataTexture||O.isData3DTexture?H.texSubImage3D(Bn,Ye,Ot,Xt,Rn,ot,dt,gt,Gt,wt,wn.data):ie.isCompressedArrayTexture?H.compressedTexSubImage3D(Bn,Ye,Ot,Xt,Rn,ot,dt,gt,Gt,wn.data):H.texSubImage3D(Bn,Ye,Ot,Xt,Rn,ot,dt,gt,Gt,wt,wn):O.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ye,Ot,Xt,ot,dt,Gt,wt,wn.data):O.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ye,Ot,Xt,wn.width,wn.height,Gt,wn.data):H.texSubImage2D(H.TEXTURE_2D,Ye,Ot,Xt,ot,dt,Gt,wt,wn);H.pixelStorei(H.UNPACK_ROW_LENGTH,tn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,li),H.pixelStorei(H.UNPACK_SKIP_PIXELS,fi),H.pixelStorei(H.UNPACK_SKIP_ROWS,ue),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Fe),Ye===0&&ie.generateMipmaps&&H.generateMipmap(Bn),Se.unbindTexture()},this.copyTextureToTexture3D=function(O,ie,we=null,Te=null,ae=0){return O.isTexture!==!0&&(Xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),we=arguments[0]||null,Te=arguments[1]||null,O=arguments[2],ie=arguments[3],ae=arguments[4]||0),Xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,ie,we,Te,ae)},this.initRenderTarget=function(O){re.get(O).__webglFramebuffer===void 0&&k.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?k.setTextureCube(O,0):O.isData3DTexture?k.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?k.setTexture2DArray(O,0):k.setTexture2D(O,0),Se.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,Se.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=sn._getDrawingBufferColorSpace(e),t.unpackColorSpace=sn._getUnpackColorSpace()}}globalThis.__summerInstallGameAudio=function(s){if(s.__summerGameAudioInstalled)return;const e=s.__summerGameAudioState??{muted:!1,volume:1};let t=!1;const n=()=>t||e.muted||e.volume<=.001?0:e.volume,i=new WeakMap,r=new Set;let o;s.__summerRecordMix=x=>{let g;const S=w=>{const y=w.context;if(g||y.state==="closed"||!y.createScriptProcessor)return;const R=y.createScriptProcessor(2048,2,2);R.onaudioprocess=({inputBuffer:T})=>{const C=T.getChannelData(0),I=T.getChannelData(1),P=new Float32Array(C.length*2);for(let A=0;A<C.length;++A)P[2*A]=C[A],P[2*A+1]=I[A];x(T.sampleRate,P.buffer)},w.connect(R),c.call(R,y.destination),g=()=>{R.onaudioprocess=null,w.disconnect(R),R.disconnect()}};o=S;for(const w of r)S(w);return()=>{o===S&&(o=void 0),g?.()}};const a=globalThis.AudioNode?.prototype,c=a?.connect;if(a){const{connect:x,disconnect:g}=a;a.connect=function(S,...w){const y=this.context;if(S!==y.destination)return x.call(this,S,...w);let R=i.get(y);if(!R){try{R=y.createGain(),R.gain.value=n(),x.call(R,S)}catch{return x.call(this,S,...w)}i.set(y,R),r.add(R),o?.(R)}return x.call(this,R,...w),S},a.disconnect=function(...S){const w=i.get(this.context);if(!w||S[0]!==this.context.destination)return g.apply(this,S);try{g.call(this,w,...S.slice(1))}catch(y){if(y.name!=="InvalidAccessError")throw y;return g.apply(this,S)}try{return g.apply(this,S)}catch(y){if(y.name!=="InvalidAccessError")throw y}}}const l=globalThis.HTMLMediaElement?.prototype,f=new WeakMap,h=new Set;let p;if(l){let S=function(R){let T=f.get(R);return T||(T={volume:x.get.call(R),muted:g.get.call(R)},f.set(R,T),h.add(new WeakRef(R))),T},w=function(R){const T=S(R),C=n(),I=T.volume*C,P=T.muted||C===0;x.get.call(R)!==I&&x.set.call(R,I),g.get.call(R)!==P&&g.set.call(R,P)};var v=S,M=w;const x=Object.getOwnPropertyDescriptor(l,"volume"),g=Object.getOwnPropertyDescriptor(l,"muted");for(const[R,T]of[["volume",x],["muted",g]])Object.defineProperty(l,R,{...T,set(C){const I=S(this);T.set.call(this,C),I[R]=T.get.call(this),w(this)}});const y=l.play;l.play=function(...R){return w(this),y.apply(this,R)},p=()=>{for(const R of document.querySelectorAll("audio, video"))S(R);for(const R of h){const T=R.deref();T?w(T):h.delete(R)}}}const m=()=>{for(const x of r)x.context.state==="closed"?r.delete(x):x.gain.value=n();p?.()};s.__summerSetBoardSilent=x=>{t!==x&&(t=x,m())},s.__summerSetGameAudio=(x,g)=>(e.muted=!!x,e.volume=Number.isFinite(g)?Math.max(0,Math.min(1,g)):1,s.__summerGameAudioState={...e},m(),{...e}),s.__summerGameAudioInstalled=!0,s.__summerSetGameAudio(e.muted,e.volume)};function YM(s){let e=0;return{getMode:()=>"play",getActiveCamera:()=>s.camera,getSceneTree:()=>[],setActiveScene:()=>{},refreshSceneTree:()=>{},tick(t,n){const i=Math.min(Math.max(t,0),.1);e+=i,n(i,e),s.renderer.render(s.scene,s.camera)},dispose:()=>{}}}function jM(s){return YM(s)}const Ru=.28,Ho=4,G0=(s,e)=>s+65536*e;function $M(s,e,t){if(e-=s.x,t-=s.z,s.round)return Math.hypot(e,t)-s.width;const n=Math.abs(e*s.u+t*s.v)-s.width,i=Math.abs(t*s.u-e*s.v)-s.depth;return n>0&&i>0?Math.hypot(n,i):Math.max(n,i)}function KM(s){const e=s.attributes.position,t=s.index,n=s.boundingBox.min,i=s.boundingBox.max,r=Math.min(48,Math.max(1,Math.ceil(Math.sqrt((t?.count??e.count)/54)))),o=Array.from({length:r*r},()=>[]),a=[],c=(S,w,y)=>Math.max(0,Math.min(r-1,Math.floor((S-w)*r/Math.max(y-w,1e-5)))),l=S=>c(S,n.x,i.x),f=S=>c(S,n.z,i.z),h=new Hi;function p(S){h.a.fromBufferAttribute(e,t?t.getX(S):S),h.b.fromBufferAttribute(e,t?t.getX(S+1):S+1),h.c.fromBufferAttribute(e,t?t.getX(S+2):S+2)}const{start:m,count:v}=s.drawRange,M=Math.min(t?.count??e.count,m+v);for(let S=m;S+2<M;S+=3){p(S);const{a:w,b:y,c:R}=h,T=l(Math.min(w.x,y.x,R.x)),C=l(Math.max(w.x,y.x,R.x)),I=f(Math.min(w.z,y.z,R.z)),P=f(Math.max(w.z,y.z,R.z));if((C-T+1)*(P-I+1)>64)a.push(S);else for(let A=T;A<=C;A++)for(let N=I;N<=P;N++)o[A+N*r].push(S)}const x=new Zn,g=new St;return(S,w)=>{x.copy(S).applyMatrix4(g.copy(w).invert());function y(C){return p(C),h.a.applyMatrix4(w),h.b.applyMatrix4(w),h.c.applyMatrix4(w),S.intersectsTriangle(h)}const R=l(x.max.x),T=f(x.max.z);for(let C=l(x.min.x);C<=R;C++)for(let I=f(x.min.z);I<=T;I++)if(o[C+I*r].some(y))return!0;return a.some(y)}}function lg(s,e){const t=new Map,n=[],i=[],r=new z,o=new z,a=new St,c=new Zn,l=new WeakMap;let f=0,h=-1/0;function p(x,g,S,w,y,R){x.getCenter(r).applyMatrix4(g),x.getSize(o).multiplyScalar(.5);const T=g.elements,C=Math.abs(T[1])*o.x+Math.abs(T[5])*o.y+Math.abs(T[9])*o.z;if(C<.025&&R?.userData.collision!==!0||!Number.isFinite(C+r.x+r.y+r.z))return;const I=n[f]??={};I.x=r.x,I.z=r.z,I.bottom=r.y-C,I.top=r.y+C,I.playerOnly=y;const P=Math.hypot(T[0],T[2]),A=I.u=P>1e-5?T[0]/P:1,N=I.v=P>1e-5?T[2]/P:0,D=(de,Ne)=>Math.abs(de*T[0]+Ne*T[2])*o.x+Math.abs(de*T[4]+Ne*T[6])*o.y+Math.abs(de*T[8]+Ne*T[10])*o.z;if(I.width=D(A,N),I.depth=D(-N,A),!Number.isFinite(I.width+I.depth)||Math.max(I.width,I.depth)<.035)return;I.round=w||S&&Math.abs(I.width-I.depth)<.12*Math.max(I.width,I.depth),w&&(I.width=Math.min(C*.36,Math.max(I.width,I.depth)));const U=Math.abs(T[1])+Math.abs(T[9])>1e-4,B=R&&!S&&R.geometry.type!=="BoxGeometry";R&&(U||B&&Math.max(I.width,I.depth)>.65)&&(I.geometry=R.geometry,(I.matrix??=new St).copy(g)),f++;const X=(I.round?I.width:Math.abs(A)*I.width+Math.abs(N)*I.depth)+Ru,W=(I.round?I.width:Math.abs(N)*I.width+Math.abs(A)*I.depth)+Ru,q=Math.floor((I.x-X)/Ho),j=Math.floor((I.x+X)/Ho),oe=Math.floor((I.z-W)/Ho),ce=Math.floor((I.z+W)/Ho);if(!Number.isSafeInteger(q)||!Number.isSafeInteger(oe)||!Number.isSafeInteger(j)||!Number.isSafeInteger(ce)||(j-q+1)*(ce-oe+1)>64){i.push(I);return}for(let de=q;de<=j;de++)for(let Ne=oe;Ne<=ce;Ne++){const We=G0(de,Ne),se=t.get(We);se?se.push(I):t.set(We,[I])}}function m(x,g){const S=x.geometry;if(!S.attributes.position||!S.drawRange.count)return;if(x.userData.collision!==!0){const y=R=>R.visible&&R.opacity>.05&&(!R.transparent||R.depthWrite||R.opacity>.8);if(Array.isArray(x.material)?!x.material.some(y):!y(x.material))return}if(S.boundingBox||S.computeBoundingBox(),!S.boundingBox||S.boundingBox.isEmpty())return;const w=S.type==="SphereGeometry"||S.type==="CylinderGeometry"||S.type==="CapsuleGeometry";if(x instanceof ts)for(let y=0;y<x.count;y++)x.getMatrixAt(y,a),p(S.boundingBox,a.premultiply(x.matrixWorld),w,!1,g,x);else if(x instanceof _c){const y=x.skeleton?.bones[0],R=x.skeleton?.boneInverses[0];y&&R&&x.bindMode===Yu?(y.updateWorldMatrix(!0,!1),a.multiplyMatrices(y.matrixWorld,R).multiply(x.bindMatrix)):a.copy(x.matrixWorld),p(S.boundingBox,a,!0,!0,g)}else p(S.boundingBox,x.matrixWorld,w,!1,g,x)}function v(x,g){if(!(!x.visible||x.userData.collision===!1||x.userData.decoration===!0)){x instanceof ct&&m(x,g);for(const S of x.children)v(S,g)}}function M(x){h=x;for(const[g,S]of t)S.length?S.length=0:t.delete(g);for(let g=0;g<f;g++)n[g].geometry=void 0;i.length=f=0;for(const{node:g,playerOnly:S}of e)g.parent!==s||!g.visible||(g.updateWorldMatrix(!0,!0),v(g,S))}return(x,g,S,w,y,R)=>{if(!e.length)return!1;h!==x&&M(x);function T(C){if(!R&&C.playerOnly||w+.06>=C.top||w+y+.13<=C.bottom||$M(C,g,S)>=Ru)return!1;if(C.geometry&&C.matrix){const P=C.geometry;let A=l.get(P);return A||(A=KM(P),l.set(P,A)),c.min.set(g-.24,w+.06,S-.24),c.max.set(g+.24,w+y+.13,S+.24),A(c,C.matrix)}return!0}return!!t.get(G0(Math.floor(g/Ho),Math.floor(S/Ho)))?.some(T)||i.some(T)}}function ZM(){const s=document.querySelector("#app"),e=new qM({antialias:!0,alpha:!1}),t=e.domElement;t.style.touchAction="none",s.appendChild(t);const n=new Hm,i=new ri(68,1,.08,1200);function r(){const a=Math.max(1,s.clientWidth),c=Math.max(1,s.clientHeight);e.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(3e6/(a*c)))),e.setSize(a,c,!1),i.aspect=a/c,i.updateProjectionMatrix()}return r(),new ResizeObserver(r).observe(s),{scene:n,camera:i,renderer:e,canvas:t,options:{scene:n,camera:i,renderer:e},bridge:void 0,player:void 0,nativeCapture:!1,parts:new Map,frame:0,time:0,levelVersion:0,build:void 0,place:a=>{},finish:(a,c)=>{},turnStart:void 0,ground:(a,c,l)=>0,support:(a,c,l)=>Ct.ground(a,c,l),collisions:(a,c,l,f)=>!1,solids:lg(n,[]),blocks(a,c,l,f){if(Ct.collisions(a,c,l,f))return!0;for(const[h,p]of Ct.parts)if(!ld.has(h)&&p.value.blocks?.(a,c,l,f))return!0;return Ct.solids(Ct.time,a,c,l??Ct.ground(a,c),f??1.62,l===void 0?void 0:Ct.player?.position)}}}const Ct=ZM(),ld=new Set(["mountains","valley","water","grass","summer","gameCompanion","player","site","pulse","hand","sound","swing","direction"]),JM=new Set(["boat","rowing","rowingChallenge"]);function W0(s,e){return ld.has(s)?[]:e.nodes.filter(t=>t.visible&&(t instanceof it||t instanceof ct))}function X0(s,e,t=!0){try{e==="player"?s.value.dispose(t):s.value.dispose()}catch(n){console.warn(n)}for(const n of s.nodes)n.parent===Ct.scene&&n.removeFromParent()}function QM(){const s=new Map,e=[];let t=!1;const n=new Set(Ct.scene.children),{ground:i,collisions:r,time:o}=Ct,{background:a,fog:c,environment:l}=Ct.scene,f=Ct.player?.snapshot(),{enabled:h,type:p,autoUpdate:m,needsUpdate:v}=Ct.renderer.shadowMap,M=Ct.camera.clone(),x=Ct.canvas.parentElement,g=new Set(Array.from(x.children));queueMicrotask(()=>{if(!t){for(const[R,T]of[...s].reverse())Ct.parts.get(R)!==T&&X0(T,R);Object.assign(Ct,{ground:i,collisions:r,time:o}),Object.assign(Ct.scene,{background:a,fog:c,environment:l}),Object.assign(Ct.renderer.shadowMap,{enabled:h,type:p,autoUpdate:m,needsUpdate:v}),f&&Ct.player?.restore(f),Ct.camera.copy(M,!1);for(const R of[...Ct.scene.children])n.has(R)||R.removeFromParent();for(const R of Array.from(x.children))g.has(R)||R.remove()}});function S(R,T,...C){if(s.has(R))throw new Error("Duplicate part: "+R);const I=Ct.parts.get(R),P=I?.create===T&&I.args.length===C.length&&C.every((D,U)=>Object.is(D,I.args[U])),A=Ct.scene.children.length,N=P?I:{create:T,args:C,value:T(...C),nodes:Ct.scene.children.slice(A)};if(!P){const D=W0(R,N);for(const U of D)U.userData.summerPart=R;Ct.bridge&&e.push(...D)}return s.set(R,N),N.value}function w(R,T,C,I){for(const[U,B]of s){const X=Ct.parts.get(U);if(!X||X===B||U==="player")continue;const W=X.value,q=B.value;W.snapshot&&q.restore&&q.restore(W.snapshot())}R&&Ct.player!==R&&(f?R.restore(f):Ct.nativeCapture&&R.restore({...R.snapshot(),nativeCapture:!0}));const P=s.get("game"),A=P&&P!==Ct.parts.get("game")?1/60:0;Ct.bridge&&I?.(A,Ct.bridge.getMode()==="play");const N=[];for(const[U,B]of s){if(ld.has(U)||JM.has(U)||B.value.blocks||B.value.collision===!1)continue;const X=B.args.includes(Ct.blocks);for(const W of B.nodes)N.push({node:W,playerOnly:X})}const D=lg(Ct.scene,N);t=!0;for(const[U,B]of[...Ct.parts].reverse())s.get(U)!==B&&X0(B,U,!!R);Ct.player=R,Ct.parts=s,Ct.solids=D,Ct.build=C,Ct.renderer.shadowMap.needsUpdate=!0,Object.assign(Ct.options,T),Ct.bridge?Ct.bridge.refreshSceneTree():Ct.bridge=jM(Ct.options);for(const U of e)U.parent&&C(U);return n.size,cancelAnimationFrame(Ct.frame),Ct.bridge}function y(R){for(const T of R){const C=T.slice(4,-3).toLowerCase().replace(/s$/,"");for(const[I,P]of Ct.parts){if(I.toLowerCase().replace(/s$/,"")!==C)continue;const A=W0(I,P)[0];if(A)return A}}}return{view:Ct,part:S,commit:w,subject:y,current:()=>Ct.parts===s}}function ew(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new hn;let l=0;for(let f=0;f<s.length;++f){const h=s[f];let p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m])}if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,f),l+=m}}if(t){let f=0;const h=[];for(let p=0;p<s.length;++p){const m=s[p].index;for(let v=0;v<m.count;++v)h.push(m.getX(v)+f);f+=s[p].attributes.position.count}c.setIndex(h)}for(const f in r){const h=q0(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,h)}for(const f in o){const h=o[f][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let p=0;p<h;++p){const m=[];for(let M=0;M<o[f].length;++M)m.push(o[f][M][p]);const v=q0(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(v)}}return c}function q0(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const f=s[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}const o=new e(r),a=new Sn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const f=s[l];if(f.isInterleavedBufferAttribute){const h=c/t;for(let p=0,m=f.count;p<m;p++)for(let v=0;v<t;v++){const M=f.getComponent(p,v);a.setComponent(p+h,v,M)}}else o.set(f.array,c);c+=f.count*t}return i!==void 0&&(a.gpuType=i),a}function Y0(s,e){if(e===q1)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Mh||e===Cm){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Mh)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class fg extends ya{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new rw(t)}),this.register(function(t){return new ow(t)}),this.register(function(t){return new mw(t)}),this.register(function(t){return new gw(t)}),this.register(function(t){return new xw(t)}),this.register(function(t){return new cw(t)}),this.register(function(t){return new lw(t)}),this.register(function(t){return new fw(t)}),this.register(function(t){return new uw(t)}),this.register(function(t){return new sw(t)}),this.register(function(t){return new hw(t)}),this.register(function(t){return new aw(t)}),this.register(function(t){return new pw(t)}),this.register(function(t){return new dw(t)}),this.register(function(t){return new nw(t)}),this.register(function(t){return new vw(t)}),this.register(function(t){return new yw(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=lc.extractUrlBase(e);o=lc.resolveURL(l,this.path)}else o=lc.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ng(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(f){t(f),r.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ug){try{o[Wt.KHR_BINARY_GLTF]=new _w(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Wt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Dw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const h=this.pluginCallbacks[f](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){const h=r.extensionsUsed[f],p=r.extensionsRequired||[];switch(h){case Wt.KHR_MATERIALS_UNLIT:o[h]=new iw;break;case Wt.KHR_DRACO_MESH_COMPRESSION:o[h]=new bw(r,this.dracoLoader);break;case Wt.KHR_TEXTURE_TRANSFORM:o[h]=new Mw;break;case Wt.KHR_MESH_QUANTIZATION:o[h]=new ww;break;default:p.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function tw(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Wt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class nw{constructor(e){this.parser=e,this.name=Wt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const f=new ft(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],Si);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Fr(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ig(f),l.distance=h;break;case"spot":l=new Yv(f),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,or(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class iw{constructor(){this.name=Wt.KHR_MATERIALS_UNLIT}getMaterialType(){return Pn}extendParams(e,t,n){const i=[];e.color=new ft(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Si),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,un))}return Promise.all(i)}}class sw{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class rw{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new rt(a,a)}return Promise.all(r)}}class ow{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class aw{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class cw{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ft(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Si)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,un)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class lw{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class fw{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ft().setRGB(a[0],a[1],a[2],Si),Promise.all(r)}}class uw{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class hw{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new ft().setRGB(a[0],a[1],a[2],Si),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,un)),Promise.all(r)}}class dw{constructor(e){this.parser=e,this.name=Wt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class pw{constructor(e){this.parser=e,this.name=Wt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gs}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class mw{constructor(e){this.parser=e,this.name=Wt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class gw{constructor(e){this.parser=e,this.name=Wt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class xw{constructor(e){this.parser=e,this.name=Wt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class vw{constructor(e){this.name=Wt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,f=i.count,h=i.byteStride,p=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,h,p,i.mode,i.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(f*h);return o.decodeGltfBuffer(new Uint8Array(m),f,h,p,i.mode,i.filter),m})})}else return null}}class yw{constructor(e){this.name=Wt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==ji.TRIANGLES&&l.mode!==ji.TRIANGLE_STRIP&&l.mode!==ji.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(f=>(c[l]=f,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const f=l.pop(),h=f.isGroup?f.children:[f],p=l[0].count,m=[];for(const v of h){const M=new St,x=new z,g=new Hs,S=new z(1,1,1),w=new ts(v.geometry,v.material,p);for(let y=0;y<p;y++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,y),c.SCALE&&S.fromBufferAttribute(c.SCALE,y),w.setMatrixAt(y,M.compose(x,g,S));for(const y in c)if(y==="_COLOR_0"){const R=c[y];w.instanceColor=new Sh(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&v.geometry.setAttribute(y,c[y]);gn.prototype.copy.call(w,v),this.parser.assignFinalMaterial(w),m.push(w)}return f.isGroup?(f.clear(),f.add(...m),f):m[0]}))}}const ug="glTF",ja=12,j0={JSON:1313821514,BIN:5130562};class _w{constructor(e){this.name=Wt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ja,r=new DataView(e,ja);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===j0.JSON){const l=new Uint8Array(e,ja+o,a);this.content=n.decode(l)}else if(c===j0.BIN){const l=ja+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class bw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Wt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const f in o){const h=Lh[f]||f.toLowerCase();a[h]=o[f]}for(const f in e.attributes){const h=Lh[f]||f.toLowerCase();if(o[f]!==void 0){const p=n.accessors[e.attributes[f]],m=ta[p.componentType];l[h]=m.name,c[h]=p.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(h,p){i.decodeDracoFile(f,function(m){for(const v in m.attributes){const M=m.attributes[v],x=c[v];x!==void 0&&(M.normalized=x)}h(m)},a,l,Si,p)})})}}class Mw{constructor(){this.name=Wt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class ww{constructor(){this.name=Wt.KHR_MESH_QUANTIZATION}}class hg extends Sc{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,f=i-t,h=(n-t)/f,p=h*h,m=p*h,v=e*l,M=v-l,x=-2*m+3*p,g=m-p,S=1-x,w=g-p+h;for(let y=0;y!==a;y++){const R=o[M+y+a],T=o[M+y+c]*f,C=o[v+y+a],I=o[v+y]*f;r[y]=S*R+w*T+x*C+g*I}return r}}const Sw=new Hs;class Ew extends hg{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Sw.fromArray(r).normalize().toArray(r),r}}const ji={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$0={9728:wi,9729:Ii,9984:ym,9985:Ul,9986:tc,9987:ar},K0={33071:Dr,33648:Wl,10497:Os},Cu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Lh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Tr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tw={CUBICSPLINE:void 0,LINEAR:dc,STEP:hc},Pu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Aw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zs})),s.DefaultMaterial}function jr(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function or(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rw(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,f=e.length;l<f;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];if(n){const p=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(p)}if(i){const p=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(p)}if(r){const p=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(p)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const f=l[0],h=l[1],p=l[2];return n&&(s.morphAttributes.position=f),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=p),s.morphTargetsRelative=!0,s})}function Cw(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pw(s){let e;const t=s.extensions&&s.extensions[Wt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lu(t.attributes):e=s.indices+":"+Lu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Lu(s.targets[n]);return e}function Lu(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ih(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Iw=new St;class Dw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new id(this.options.manager):this.textureLoader=new Zv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ng(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return jr(r,a,i),or(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,f]of o.children.entries())r(f,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Wt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(lc.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Cu[i.type],a=ta[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Sn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Cu[i.type],l=ta[i.componentType],f=l.BYTES_PER_ELEMENT,h=f*c,p=i.byteOffset||0,m=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0;let M,x;if(m&&m!==h){const g=Math.floor(p/m),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let w=t.cache.get(S);w||(M=new l(a,g*m,i.count*m/f),w=new Yh(M,m/f),t.cache.add(S,w)),x=new ro(w,c,p%m/f,v)}else a===null?M=new l(i.count*c):M=new l(a,p,i.count*c),x=new Sn(M,c,v);if(i.sparse!==void 0){const g=Cu.SCALAR,S=ta[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,R=new S(o[1],w,i.sparse.count*g),T=new l(o[2],y,i.sparse.count*c);a!==null&&(x=new Sn(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let C=0,I=R.length;C<I;C++){const P=R[C];if(x.setX(P,T[C*c]),c>=2&&x.setY(P,T[C*c+1]),c>=3&&x.setZ(P,T[C*c+2]),c>=4&&x.setW(P,T[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=v}return x})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);const p=(r.samplers||{})[o.sampler]||{};return f.magFilter=$0[p.magFilter]||Ii,f.minFilter=$0[p.minFilter]||ar,f.wrapS=K0[p.wrapS]||Os,f.wrapT=K0[p.wrapT]||Os,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==wi&&f.minFilter!==Ii,i.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const p=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(p),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const f=Promise.resolve(c).then(function(h){return new Promise(function(p,m){let v=p;t.isImageBitmapLoader===!0&&(v=function(M){const x=new Fn(M);x.needsUpdate=!0,p(x)}),t.load(lc.resolveURL(h,r.path),v,void 0,m)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),or(h,o),h.userData.mimeType=o.mimeType||Lw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Wt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Wt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Wt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Xm,Qi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Jl,Qi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Yn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Wt.KHR_MATERIALS_UNLIT]){const h=i[Wt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new ft(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const p=h.baseColorFactor;a.color.setRGB(p[0],p[1],p[2],Si),a.opacity=p[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,un)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Bi);const f=r.alphaMode||Pu.OPAQUE;if(f===Pu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===Pu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Pn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new rt(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Pn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Pn){const h=r.emissiveFactor;a.emissive=new ft().setRGB(h[0],h[1],h[2],Si)}return r.emissiveTexture!==void 0&&o!==Pn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,un)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),or(h,r),t.associations.set(h,{materials:e}),r.extensions&&jr(i,h,r),h})}createUniqueName(e){const t=mn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Wt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Z0(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],f=Pw(l),h=i[f];if(h)o.push(h.promise);else{let p;l.extensions&&l.extensions[Wt.KHR_DRACO_MESH_COMPRESSION]?p=r(l):p=Z0(new hn,l,t),i[f]={primitive:l,promise:p},o.push(p)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const f=o[c].material===void 0?Aw(this.cache):this.getDependency("material",o[c].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),f=c[c.length-1],h=[];for(let m=0,v=f.length;m<v;m++){const M=f[m],x=o[m];let g;const S=l[m];if(x.mode===ji.TRIANGLES||x.mode===ji.TRIANGLE_STRIP||x.mode===ji.TRIANGLE_FAN||x.mode===void 0)g=r.isSkinnedMesh===!0?new _c(M,S):new ct(M,S),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),x.mode===ji.TRIANGLE_STRIP?g.geometry=Y0(g.geometry,Cm):x.mode===ji.TRIANGLE_FAN&&(g.geometry=Y0(g.geometry,Mh));else if(x.mode===ji.LINES)g=new Zh(M,S);else if(x.mode===ji.LINE_STRIP)g=new Kh(M,S);else if(x.mode===ji.LINE_LOOP)g=new Jx(M,S);else if(x.mode===ji.POINTS)g=new Jh(M,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(g.geometry.morphAttributes).length>0&&Cw(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),or(g,r),x.extensions&&jr(i,g,x),t.assignFinalMaterial(g),h.push(g)}for(let m=0,v=h.length;m<v;m++)t.associations.set(h[m],{meshes:e,primitives:m});if(h.length===1)return r.extensions&&jr(i,h[0],r),h[0];const p=new it;r.extensions&&jr(i,p,r),t.associations.set(p,{meshes:e});for(let m=0,v=h.length;m<v;m++)p.add(h[m]);return p})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ri(mi.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new rd(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),or(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,f=o.length;l<f;l++){const h=o[l];if(h){a.push(h);const p=new St;r!==null&&p.fromArray(r.array,l*16),c.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new $h(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],f=[];for(let h=0,p=i.channels.length;h<p;h++){const m=i.channels[h],v=i.samplers[m.sampler],M=m.target,x=M.node,g=i.parameters!==void 0?i.parameters[v.input]:v.input,S=i.parameters!==void 0?i.parameters[v.output]:v.output;M.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",S)),l.push(v),f.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(h){const p=h[0],m=h[1],v=h[2],M=h[3],x=h[4],g=[];for(let S=0,w=p.length;S<w;S++){const y=p[S],R=m[S],T=v[S],C=M[S],I=x[S];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const P=n._createAnimationTracks(y,R,T,C,I);if(P)for(let A=0;A<P.length;A++)g.push(P[A])}return new Ov(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,f=a.length;l<f;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const f=l[0],h=l[1],p=l[2];p!==null&&f.traverse(function(m){m.isSkinnedMesh&&m.bind(p,Iw)});for(let m=0,v=h.length;m<v;m++)f.add(h[m]);return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let f;if(r.isBone===!0?f=new Wm:l.length>1?f=new it:l.length===1?f=l[0]:f=new gn,f!==l[0])for(let h=0,p=l.length;h<p;h++)f.add(l[h]);if(r.name&&(f.userData.name=r.name,f.name=o),or(f,r),r.extensions&&jr(n,f,r),r.matrix!==void 0){const h=new St;h.fromArray(r.matrix),f.applyMatrix4(h)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);return i.associations.has(f)||i.associations.set(f,{}),i.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new it;n.name&&(r.name=i.createUniqueName(n.name)),or(r,n),n.extensions&&jr(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let f=0,h=c.length;f<h;f++)r.add(c[f]);const l=f=>{const h=new Map;for(const[p,m]of i.associations)(p instanceof Qi||p instanceof Fn)&&h.set(p,m);return f.traverse(p=>{const m=i.associations.get(p);m!=null&&h.set(p,m)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Tr[r.path]===Tr.weights?e.traverse(function(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}):c.push(a);let l;switch(Tr[r.path]){case Tr.weights:l=fa;break;case Tr.rotation:l=ua;break;case Tr.position:case Tr.scale:l=ha;break;default:switch(n.itemSize){case 1:l=fa;break;case 2:case 3:default:l=ha;break}break}const f=i.interpolation!==void 0?Tw[i.interpolation]:dc,h=this._getArrayFromAccessor(n);for(let p=0,m=c.length;p<m;p++){const v=new l(c[p]+"."+Tr[r.path],t.array,h,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ih(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ua?Ew:hg;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Nw(s,e,t){const n=e.attributes,i=new Zn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),a.normalized){const f=Ih(ta[a.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new z,c=new z;for(let l=0,f=r.length;l<f;l++){const h=r[l];if(h.POSITION!==void 0){const p=t.json.accessors[h.POSITION],m=p.min,v=p.max;if(m!==void 0&&v!==void 0){if(c.setX(Math.max(Math.abs(m[0]),Math.abs(v[0]))),c.setY(Math.max(Math.abs(m[1]),Math.abs(v[1]))),c.setZ(Math.max(Math.abs(m[2]),Math.abs(v[2]))),p.normalized){const M=Ih(ta[p.componentType]);c.multiplyScalar(M)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new vs;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Z0(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Lh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return sn.workingColorSpace!==Si&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${sn.workingColorSpace}" not supported.`),or(s,e),Nw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Rw(s,e.targets,t):s})}const ln={exposure:1.2,sunColor:16769720,sunIntensity:2.45,hemiSky:14085375,hemiGround:12175514,hemiIntensity:1.2,fillColor:14281983,fillIntensity:.38,rimColor:16766634,rimIntensity:.28,fogColor:15331815,fogNight:6453642,fogNear:38,fogFar:112,sunNight:16761996,hemiSkyNight:7572390,hemiGroundNight:5201497,indoorBg:15984328,indoorHemi:16773336,indoorGround:12097914,skyStops:["#88c1e8","#b9def2","#e6f3ec","#fbf1dc"]},Ce={wall:16181716,wallTrim:15259320,beam:8215620,stone:13222322,stoneLight:14472389,roof:13008481,roofDark:10707274,roofTeal:7644827,roofTealDark:5670268,door:12090452,leaf1:8895086,leaf2:10275712,leaf3:7710560,bush1:8302182,bush2:9814652,trunk:9399375,fencePost:12160869,fencePostDark:11042648,fenceRail:13674362,fenceCap:14860439,dirt:13216386,dirtLight:14138518,dirtDark:11570534,pathStone:14471098,pathStoneAlt:13615530,pebble:12168860,rock:12433064,water:8176592,waterDeep:5215654,amber:16768404,amberEmissive:16762218,hay:15189881,metal:14736336,truck:14252647,truckDark:8216394,skin:15779738,shirt:14517620,overalls:6260416,hat:15781508,boot:8215104,wool:16446438,chicken:16775402,cream:15984854,pig:16102849,pigDark:14914984,charcoal:4997692,coral:14714229,truckLight:15311503,truckGlass:12377320,truckWheel:4077619};function Uw(s){s.shadowMap.enabled=!0,s.shadowMap.type=zh,s.shadowMap.autoUpdate=!0,s.toneMapping=xm,s.toneMappingExposure=ln.exposure,s.outputColorSpace=un}const J0=new Map;function kw(s){const e=s>>>0,t=J0.get(e);if(t)return t;const n=new ft().setHex(e,un),i={h:0,s:0,l:0};n.getHSL(i,un);let{h:r,s:o,l:a}=i;if(a>.12&&a<.9){const f=a>.68?.45:.52;if(o>f&&(o=f+(o-f)*.45),a<.55&&(a+=(.55-a)*.12),r<.17||r>.93){const p=(.095-r+1.5)%1-.5;r=(r+p*.16+1)%1}}const l=new ft().setHSL(r,o,a,un);return J0.set(e,l),l}const Q0=s=>kw(s).getHex(un);function fd(s){let e=s>>>0;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Ki(s,e){const t=parseInt(s.slice(1),16),n=t>>16&255,i=t>>8&255,r=t&255;return`rgba(${n},${i},${r},${e.toFixed(3)})`}function Fw(s,e){const t=fd(20260412);s.fillStyle="#93c77b",s.fillRect(0,0,e,e);const n=["#88bb70","#9fd089","#91c479","#aad795","#84b56e","#9acd83"];for(let r=0;r<34;r++){const o=t()*e,a=t()*e,c=e*(.06+t()*.11),l=n[Math.floor(t()*n.length)],f=.18+t()*.16;for(let h=-1;h<=1;h++)for(let p=-1;p<=1;p++){const m=o+h*e,v=a+p*e;if(m+c<0||m-c>e||v+c<0||v-c>e)continue;const M=s.createRadialGradient(m,v,0,m,v,c);M.addColorStop(0,Ki(l,f)),M.addColorStop(.65,Ki(l,f*.55)),M.addColorStop(1,Ki(l,0)),s.fillStyle=M,s.fillRect(m-c,v-c,c*2,c*2)}}for(let r=0;r<6;r++){const o=t()*e,a=10+t()*26;s.fillStyle=Ki(r%2?"#b4dc9a":"#79aa63",.05),s.fillRect(0,o,e,a)}const i=["#acd893","#82b16a","#bfe3a7","#75a461","#9fce87"];for(let r=0;r<2200;r++){const o=t()*e,a=t()*e;s.strokeStyle=Ki(i[Math.floor(t()*i.length)],.2+t()*.28),s.lineWidth=1+t()*.8,s.beginPath(),s.moveTo(o,a),s.lineTo(o+(t()-.5)*2.2,a-2-t()*3.2),s.stroke()}for(let r=0;r<80;r++){const o=t()*e,a=t()*e;s.fillStyle=Ki(t()>.5?"#a9d790":"#79aa63",.28),s.beginPath(),s.arc(o,a,1.1+t()*1.3,0,Math.PI*2),s.fill()}}function em(s,e,t){const n=fd(t?913:417),i=e/128,r=t?"#7a5a43":"#9b7654",o=t?"#5d4232":"#83603f",a=t?"#94735a":"#b78f68";s.fillStyle=r,s.fillRect(0,0,e,e);for(let c=0;c<4;c++){const l=c*32*i;s.fillStyle=o,s.fillRect(0,l+20*i,e,8*i),s.fillStyle=Ki(a,t?.35:.45),s.fillRect(0,l+4*i,e,5*i)}for(let c=0;c<280;c++){const l=n()*e,f=n()*e,h=(.8+n()*2.2)*i;s.fillStyle=n()>.48?Ki(o,.45):Ki(a,.5),s.beginPath(),s.arc(l,f,h,0,Math.PI*2),s.fill()}if(t)for(let c=0;c<22;c++){const l=n()*e,f=n()*e,h=(4+n()*8)*i,p=s.createRadialGradient(l,f,0,l,f,h);p.addColorStop(0,"rgba(190,220,224,0.18)"),p.addColorStop(1,"rgba(190,220,224,0)"),s.fillStyle=p,s.fillRect(l-h,f-h,h*2,h*2)}}function zw(s,e,t){const n=fd(8128);s.fillStyle="#d3b68f",s.fillRect(0,0,e,t);for(let r=0;r<42;r++){const o=n()*e,a=n()*t,c=e*(.04+n()*.1),l=n()>.5?"#dfc6a0":"#c3a37b",f=s.createRadialGradient(o,a,0,o,a,c);f.addColorStop(0,Ki(l,.34)),f.addColorStop(1,Ki(l,0)),s.fillStyle=f,s.fillRect(o-c,a-c,c*2,c*2)}for(const r of[.3,.7]){const o=s.createLinearGradient(0,t*(r-.08),0,t*(r+.08));o.addColorStop(0,"rgba(246,226,190,0)"),o.addColorStop(.5,"rgba(246,226,190,0.2)"),o.addColorStop(1,"rgba(246,226,190,0)"),s.fillStyle=o,s.fillRect(0,t*(r-.1),e,t*.2)}const i=["#b7a48a","#ead9bd","#a9947a","#dfcfb4"];for(let r=0;r<230;r++){const o=n()*e,a=n()*t,c=.9+n()*2.6;s.fillStyle=Ki(i[Math.floor(n()*i.length)],.55+n()*.3),s.beginPath(),s.ellipse(o,a,c,c*(.55+n()*.35),n()*Math.PI,0,Math.PI*2),s.fill()}}function Ow(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,2,64,64,62);t.addColorStop(0,"rgba(255,255,255,0.9)"),t.addColorStop(.55,"rgba(255,255,255,0.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new Qo(s);return n.colorSpace=un,n}function Bw(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);t.addColorStop(0,"rgba(42,34,26,0.55)"),t.addColorStop(.55,"rgba(42,34,26,0.26)"),t.addColorStop(1,"rgba(42,34,26,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const n=new Qo(s);return n.colorSpace=un,n}const tm=new WeakSet,Hw=new ft(16774374);function Vw(s){s.traverse(e=>{const t=e;if(!t.isMesh)return;t.castShadow=!0,t.receiveShadow=!0;const n=Array.isArray(t.material)?t.material:[t.material];for(const i of n)!(i instanceof Yn)||tm.has(i)||(tm.add(i),i.roughness=Math.max(i.roughness??1,.68),i.metalness=Math.min(i.metalness??0,.06),i.color.multiply(Hw))})}const zi=Math.PI*2,on=(s,e,t)=>Math.min(t,Math.max(e,s)),Ns=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n)),mt=(s,e)=>s+Math.random()*(e-s);function Vo(s,e,t){let n=(e-s+Math.PI)%zi;return n<0&&(n+=zi),n-=Math.PI,s+n*t}function nm(s){return 1+(2.4+1)*Math.pow(s-1,3)+2.4*Math.pow(s-1,2)}function Ll(s){let e=s;return()=>{e+=1831565813;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Ar=[{id:"wheat",name:"Trigo",icon:"🌾",cost:2,sell:6,grow:9,stageNames:["semilla","crecimiento","listo"]},{id:"carrot",name:"Zanahoria",icon:"🥕",cost:5,sell:14,grow:15,stageNames:["semilla","crecimiento","listo"]},{id:"berry",name:"Fresa",icon:"🍓",cost:9,sell:24,grow:21,stageNames:["semilla","crecimiento","listo"]},{id:"pumpkin",name:"Calabaza",icon:"🎃",cost:12,sell:30,grow:18,stageNames:["semilla","crecimiento","listo"]},{id:"melon",name:"Melón",icon:"🍈",cost:15,sell:35,grow:20,stageNames:["semilla","crecimiento","listo"]}],im=[{id:"carpa",name:"Carpa",icon:"🐟",value:10,weight:.55},{id:"trucha",name:"Trucha",icon:"🐠",value:18,weight:.32},{id:"dorado",name:"Pez dorado",icon:"🐡",value:40,weight:.13}],Gw=()=>{let s=Math.random();for(const e of im)if(s-=e.weight,s<=0)return e;return im[0]},Iu="untitled-farm-save-v1",$a=[1,2,4,8],Ww=({scene:s,camera:e,canvas:t,hud:n,keys:i,pressed:r,on:o,signal:a})=>{n.style.fontFamily='"Arial Rounded MT Bold", "Trebuchet MS", "Segoe UI", system-ui, sans-serif';const c=document.createElement("style");c.textContent=`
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
.farm-contract{position:absolute;left:50%;top:58px;transform:translateX(-50%);padding:4px 14px 4px 8px;font-size:13px;border-radius:999px;border:3px solid #fff;background:linear-gradient(#fffdf7,#eef7ff);box-shadow:0 4px 0 rgba(62,118,168,.18);display:flex;align-items:center;gap:8px;color:#4b6883;pointer-events:none}
.farm-contract b{color:#2f6b3a}
.farm-upg{position:absolute;left:14px;bottom:14px;display:flex;gap:6px;flex-wrap:wrap;max-width:min(52vw,520px);pointer-events:auto}
.farm-upg button{border:3px solid #fff;border-radius:14px;background:linear-gradient(#fffdf7,#f3ebd8);box-shadow:0 4px 0 rgba(80,50,20,.14);padding:6px 10px;font:800 12px/1.1 "Trebuchet MS",system-ui,sans-serif;color:#5b4330;cursor:pointer}
.farm-upg button:hover{transform:translateY(-1px)}
.farm-upg button.on{background:linear-gradient(#efffe8,#d8f1c7);color:#2f6d35}
.farm-mini{position:absolute;right:14px;bottom:14px;width:170px;height:120px;border-radius:14px;border:3px solid #fff;background:rgba(246,239,220,.92);box-shadow:0 6px 0 rgba(70,45,20,.14);pointer-events:none;overflow:hidden}
.farm-mini canvas{width:100%;height:100%;display:block}
.farm-mode{position:absolute;left:14px;bottom:84px;pointer-events:auto;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.farm-mode button{border:3px solid #fff;border-radius:999px;background:linear-gradient(#fffdf8,#efe5cb);box-shadow:0 3px 0 rgba(80,50,20,.12);padding:5px 10px;font:800 11px/1 "Trebuchet MS",system-ui,sans-serif;color:#6a4b34;cursor:pointer}
.farm-mode button.sel{background:linear-gradient(#fff2b8,#ffd86e);color:#7a4a00}
@media (max-width:960px){.farm-mini{width:120px;height:86px;right:10px;bottom:10px}.farm-upg{max-width:60vw;left:10px;bottom:10px}.farm-mode{left:10px;bottom:74px}}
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
`,n.appendChild(c);const l='<svg class="farm-leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 3.2C11 3.2 3.8 8.2 3.8 16.2c0 1.6.4 3 1.2 4.1 1-5.7 4.1-9.8 9.6-12.4-4.9 3.1-7.8 7-8.8 12.9.9.4 1.9.6 2.9.6 7.6 0 11.9-7.5 11.9-18.2z" fill="#5fc24e" stroke="#2c7427" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.4 20.4c2.5-5.5 6.4-9.4 11.8-11.9" fill="none" stroke="#2c7427" stroke-width="1.4" stroke-linecap="round"/></svg>',f=(u,b)=>{const E=document.createElement(u);return E.className=b,n.appendChild(E),E};let h=540,p=!1;const m=f("div","farm-wallet"),v=document.createElement("div");v.className="farm-coin",v.innerHTML=`<span class="badge">${l}</span><span class="v">30</span>`,m.appendChild(v);const M=v.querySelector(".v"),x=document.createElement("div");x.className="farm-chip farm-lvl",x.textContent="🛖 Choza · nivel 1",m.appendChild(x);const g=f("div","farm-status"),S=document.createElement("div");S.className="farm-chip farm-clock";const w=p?"🌧️":"☀️";S.innerHTML=`<span class="clock-v">${w} Día ${Math.floor(h/1440)+1} · ${String(Math.floor(h%1440/60)).padStart(2,"0")}:${String(Math.floor(h%60)).padStart(2,"0")}</span>`,g.appendChild(S);const y=S.querySelector(".clock-v"),R=document.createElement("div");R.className="farm-chip farm-pantry",g.appendChild(R);const T=document.createElement("div");T.className="farm-tools",g.appendChild(T);const C=(u,b,E)=>{const V=document.createElement("button");return V.type="button",V.className="farm-tool",V.textContent=u,V.title=b,V.addEventListener("pointerdown",$=>$.preventDefault()),V.addEventListener("click",()=>{yo(),E()}),T.appendChild(V),V},I=C("⏸️","Pausar (P)",()=>np(!js)),P=C("⏩ 1x","Velocidad del tiempo (T)",()=>ip()),A=C("🎵","Sonido ambiente (M)",()=>sp());C("↺","Nueva partida (borra el guardado)",()=>{if(window.confirm("¿Empezar una granja nueva? Se borrará tu progreso guardado.")){Wd=!0;try{localStorage.removeItem(Iu)}catch{}location.reload()}});const N=f("div","farm-chip farm-goal"),D=document.createElement("div");D.className="farm-contract",D.style.display="none",n.appendChild(D);const U=document.createElement("div");U.className="farm-mode",n.appendChild(U);const B=document.createElement("div");B.className="farm-upg",n.appendChild(B);const X=document.createElement("div");X.className="farm-mini";const W=document.createElement("canvas");W.width=170,W.height=120,X.appendChild(W),n.appendChild(X);const q=W.getContext("2d"),j=f("div","farm-toast"),oe=f("div","farm-paused");oe.innerHTML="<b>⏸️ PAUSA</b><small>Pulsa P o ▶️ para continuar</small>";const ce=f("div","farm-intro");ce.innerHTML=`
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
    </div>`;const de=ce.querySelector("#farm-intro-btn"),Ne=f("div","farm-seeds"),We=f("div","farm-hint");We.innerHTML="<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverse <i>·</i> <kbd>E</kbd> interactuar <i>·</i> <kbd>1</kbd>-<kbd>5</kbd> semilla <i>·</i> <kbd>1</kbd>-<kbd>0</kbd> cargar (camión) <i>·</i> <kbd>F</kbd> comedero <i>·</i> <kbd>P</kbd> pausa <i>·</i> <kbd>T</kbd> velocidad <i>·</i> <kbd>M</kbd> sonido";const se=f("div","farm-prompt"),me=f("div","farm-water");me.style.cssText='position:absolute;top:14px;right:14px;padding:8px 12px;border-radius:999px;background:rgba(255,250,235,.94);color:#2f6f93;font:800 14px/1 "Trebuchet MS",system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.12);pointer-events:none;z-index:6',n.appendChild(me);const ee=[];Ar.forEach((u,b)=>{const E=document.createElement("button");E.type="button",E.className="farm-seed",E.innerHTML=`<span class="key">${b+1}</span><span class="ico">${u.icon}</span><span class="nm">${u.name}</span><span class="pr"><b>${u.cost} ${l}</b> → +${u.sell-u.cost}</span>`,E.addEventListener("pointerdown",V=>V.preventDefault()),E.addEventListener("click",()=>{Ys=b,Yc(),yo()}),Ne.appendChild(E),ee.push(E)});const te=u=>{const b=document.createElement("div");return b.className="farm-bubble",b.textContent=u,n.appendChild(b),b},ye=te("⬆️"),De=(u,b,E,V=1,$=1)=>{const K=document.createElement("canvas");K.width=u,K.height=b,E(K.getContext("2d"));const ne=new Qo(K);return ne.colorSpace=un,ne.wrapS=ne.wrapT=Os,ne.repeat.set(V,$),ne.anisotropy=4,ne},Ge=De(256,256,u=>Fw(u,256),15,12),qe=De(128,128,u=>em(u,128,!1)),he=De(128,128,u=>em(u,128,!0)),Ae=De(256,256,u=>zw(u,256,256)),H=(u,b,E,V,$)=>De(128,128,K=>{K.fillStyle=u,K.fillRect(0,0,128,128);for(let ne=0;ne<4;ne++){const Ee=ne*32;K.fillStyle=E,K.fillRect(0,Ee+1,128,4),K.fillStyle=b,K.fillRect(0,Ee+27,128,5);for(let Ie=-1;Ie<5;Ie++){const He=Ie*32+(ne%2?16:0);K.fillStyle=b,K.fillRect(He,Ee,3,32),K.fillStyle="rgba(0,0,0,0.10)",K.fillRect(He+3,Ee+1,5,30)}}},V,$),ge=(()=>{const u=document.createElement("canvas");u.width=256,u.height=96;const b=u.getContext("2d");b.fillStyle="#f9e9c4",b.fillRect(0,0,256,96),b.strokeStyle="#9a6634",b.lineWidth=10,b.strokeRect(5,5,246,86),b.fillStyle="#6b3f1c",b.font='bold 48px "Trebuchet MS", "Segoe UI", sans-serif',b.textAlign="center",b.textBaseline="middle",b.fillText("Mi Granja",128,52);const E=new Qo(u);return E.colorSpace=un,E})(),_={box:new ur(1,1,1),sph:new ao(1,16,12),puff:new nd(1,1),cone:new Ql(1,1,12),cyl:new es(1,1,1,14),plane:new fr(1,1),quad:new fr(1,1).rotateX(-Math.PI/2),ring:new wc(.46,.6,28)},ke=new Pn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Se=new Map,L=(u,b={})=>{const E=Q0(u),V=b.rough??.9,$=b.emissive===void 0?void 0:Q0(b.emissive),K=`${E}|${V}|${b.metal??0}|${$??""}|${b.ei??1}|${b.flat?1:0}|${b.map?.uuid??""}|${b.opacity??1}`;let ne=Se.get(K);return ne||(ne=new Yn({color:E,roughness:V,metalness:b.metal??0,flatShading:!!b.flat,map:b.map??null}),$!==void 0&&(ne.emissive=new ft($),ne.emissiveIntensity=b.ei??1),b.opacity!==void 0&&(ne.transparent=!0,ne.opacity=b.opacity),Se.set(K,ne)),ne},re=new Map,k=(u,b=1)=>{const E=u+"|"+b;let V=re.get(E);return V||(V=new Pn({color:u,transparent:b<1,opacity:b}),re.set(E,V)),V},d=(u,b,E,V,$,K,ne=1,Ee=1,Ie=1,He={})=>{const $e=new ct(b,E);return $e.position.set(V,$,K),$e.scale.set(ne,Ee,Ie),He.r&&$e.rotation.set(He.r[0],He.r[1],He.r[2]),$e.castShadow=He.s!==!1,$e.receiveShadow=!!He.rec,u.add($e),$e},J=new Pn({map:Bw(),transparent:!0,opacity:.9,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),le=(u,b,E,V=.022)=>{const $=new ct(_.quad,J);return $.name="blobShadow",$.position.y=V,$.scale.set(b,1,E),$.renderOrder=1,u.add($),$},Re=De(1,256,u=>{const b=u.createLinearGradient(0,0,0,256),[E,V,$,K]=ln.skyStops;b.addColorStop(0,E),b.addColorStop(.44,V),b.addColorStop(.76,$),b.addColorStop(1,K),u.fillStyle=b,u.fillRect(0,0,1,256)});s.background=Re;const _e=new ga(ln.fogColor,ln.fogNear,ln.fogFar);s.fog=_e;const Ke=new vc(ln.hemiSky,ln.hemiGround,ln.hemiIntensity);s.add(Ke);const Be=new Fr(ln.sunColor,ln.sunIntensity);Be.position.set(-16,26,12),Be.target.position.set(1,0,-.5),Be.castShadow=!0,Be.shadow.mapSize.set(2048,2048),Be.shadow.camera.left=-26,Be.shadow.camera.right=26,Be.shadow.camera.top=24,Be.shadow.camera.bottom=-24,Be.shadow.camera.near=6,Be.shadow.camera.far=75,Be.shadow.bias=-5e-4,Be.shadow.normalBias=.02,s.add(Be,Be.target);const be=new Fr(ln.fillColor,ln.fillIntensity);be.position.set(18,14,-10),s.add(be);const Ze=new Fr(ln.rimColor,ln.rimIntensity);Ze.position.set(-10,10,-18),s.add(Ze);const Z=new ft(ln.fogColor),ve=new ft(ln.fogNight),G=new ft(15922414),Q=new ft(ln.hemiSky),fe=new ft(ln.hemiGround),Ue=new ft(ln.hemiSkyNight),Xe=new ft(ln.hemiGroundNight),tt=new ft(ln.sunColor),Y=new ft(ln.sunNight),ze=new ft(ln.indoorBg),pe=new ft(ln.indoorHemi),Pe=new ft(ln.indoorGround);d(s,_.plane,L(16777215,{map:Ge,rough:1}),2,0,-8.75,70,53.5,1,{r:[-Math.PI/2,0,0],s:!1,rec:!0});const nt=Ow(),Qe=(u,b,E,V,$,K)=>{const ne=new ct(_.quad,new Yn({map:nt,color:$,transparent:!0,opacity:K,depthWrite:!1,roughness:1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));ne.position.set(u,.008,b),ne.scale.set(E,1,V),ne.receiveShadow=!0,s.add(ne)};Qe(-9.5,1.5,15,12,15918244,.22),Qe(3.5,-5.5,17,12,6064752,.18),Qe(11.5,6.5,14,11,15263396,.2),Qe(-7.5,-10.5,15,9,5933168,.16),Qe(15.5,-3.5,12,12,14672800,.18),Qe(-1,8.8,14,8,13230764,.16);const ht=[L(10142857,{flat:!0,rough:1}),L(9090683,{flat:!0,rough:1}),L(10997653,{flat:!0,rough:1})];d(s,_.sph,ht[0],7,-.9,-15.5,10,3.9,5.5,{s:!1}),d(s,_.sph,ht[1],-8,-1,-17.5,11,4.6,6,{s:!1}),d(s,_.sph,ht[2],20,-.8,-17,9,3.6,5,{s:!1}),d(s,_.sph,ht[1],-22,-.9,-15.5,9,3.6,5,{s:!1}),d(s,_.sph,ht[2],-1,-.7,-20,14,3.6,6,{s:!1});const Et=L(16775922,{rough:1,flat:!0,emissive:16773338,ei:.18}),Qt=[],It=(u,b,E,V,$)=>{const K=new it;K.position.set(u,b,E),s.add(K),d(K,_.sph,Et,0,0,0,1.8*V,.7*V,1.1*V,{s:!1}),d(K,_.sph,Et,-1.2*V,-.05*V,.2*V,1.2*V,.55*V,.9*V,{s:!1}),d(K,_.sph,Et,1.25*V,-.05*V,-.1*V,1.3*V,.58*V,.95*V,{s:!1}),d(K,_.sph,Et,.3*V,.22*V,-.1*V,1*V,.5*V,.8*V,{s:!1}),Qt.push({g:K,baseX:u,sp:$,phase:Math.random()*Math.PI*2})};It(-18,14,-28,1.2,.08),It(-2,15.5,-34,1.6,.05),It(16,13.5,-30,1.1,.07),It(28,16,-36,1.8,.04),It(-32,15,-35,1.4,.045);const Rt=L(16777215,{rough:1,flat:!0,map:Ae}),Vt=L(15720648,{rough:1,flat:!0,map:Ae});d(s,_.box,Rt,-6.2,.014,-1.4,1.8,.03,3.4,{s:!1,rec:!0}),d(s,_.box,Vt,-4.3,.014,.3,2.2,.03,1.2,{s:!1,rec:!0,r:[0,-.25,0]}),d(s,_.box,Rt,-2.2,.014,1.1,2.4,.03,1.2,{s:!1,rec:!0,r:[0,-.12,0]}),d(s,_.box,Vt,.2,.014,1.7,2.2,.03,1.1,{s:!1,rec:!0,r:[0,.08,0]});const Ei=L(Ce.dirtDark,{rough:1}),ns=L(Ce.pebble,{rough:1,flat:!0}),Vn=[L(Ce.pathStone,{rough:1}),L(Ce.pathStoneAlt,{rough:1})],Di=Ll(404);for(let u=0;u<5;u++){const b=-4.6-u*.55,E=1.1+u*.52,V=.29+u%3*.03,$=.24+(u+1)%3*.028,K=u*.5;d(s,_.cyl,Ei,b,.026,E,V+.085,.045,$+.085,{s:!1,rec:!0,r:[0,K,0]}),d(s,_.cyl,Vn[u%2],b,.048,E,V,.055,$,{s:!1,rec:!0,r:[0,K+.15,0]});for(let ne=0;ne<2;ne++){const Ee=Di()*zi;d(s,_.sph,ne?ns:Ei,b+Math.cos(Ee)*(V+.2),.04,E+Math.sin(Ee)*($+.18),.055+Di()*.03,.035,.05+Di()*.025,{s:!1})}}const zn=[],jn=[{x1:-9.15,x2:-3.25,z1:-8.35,z2:-3.6}],An=.3;let Pt=!1;const Mn={bed:!1,table:!1,lamp:!1,rug:!1,kitchen:!1},en=(u,b)=>{if(Pt){const E=u-60,V=b-60;return!!(E<-2.75||E>2.75||V<-2.2||V>2.35||Mn.bed&&E>-2.8&&E<-1&&V>-2.5&&V<-.2||Mn.table&&Math.hypot(E-.2,V-.1)<.85||Mn.kitchen&&E>-3&&E<-1.4&&V>.9&&V<1.8||E>1.45&&E<2.8&&V>-2.3&&V<-1.2)}if(u<-14.5||u>16.5||b<-11.5||b>11.5||u>-8.7&&u<-3.7&&b>-8.5&&b<-3.5&&!(u>-6.9&&u<-5.5&&b>-3.9))return!0;for(const E of jn)if(u>E.x1-An&&u<E.x2+An&&b>E.z1-An&&b<E.z2+An)return!0;for(const E of zn){const V=u-E.x,$=b-E.z,K=E.r+An;if(V*V+$*$<K*K)return!0}if(u>6.1&&u<12.9&&b>-3.6&&b<4.3){const E=u>6.78&&u<12.22&&b>-2.98&&b<3.62,V=u>8.7&&u<10.5&&b>3.25;if(!E&&!V)return!0}for(const E of Ui)if(!(!E.built||E.id===0)&&u>E.x1&&u<E.x2&&b>E.z1&&b<E.z2){const V=u>E.x1+.68&&u<E.x2-.68&&b>E.z1+.68&&b<E.z2-.68,$=u>E.gateX-.75&&u<E.gateX+.75&&b>E.z2-.15;if(!V&&!$)return!0}return!1},is=L(Ce.trunk,{rough:.95}),ci=[L(Ce.leaf1,{flat:!0,rough:1}),L(Ce.leaf2,{flat:!0,rough:1}),L(Ce.leaf3,{flat:!0,rough:1})],Ln=(u,b,E,V)=>{const $=new it;$.position.set(u,0,b),s.add($),d($,_.cyl,is,0,.8*E,0,.17*E,1.6*E,.17*E);const K=ci[V%3],ne=ci[(V+1)%3];d($,_.puff,K,0,2.3*E,0,1.15*E,.95*E,1.15*E),d($,_.puff,ne,.7*E,1.9*E,.25*E,.75*E,.65*E,.75*E,{s:!1}),d($,_.puff,K,-.65*E,2*E,-.2*E,.72*E,.62*E,.72*E,{s:!1}),d($,_.puff,ne,.1*E,3*E,-.15*E,.68*E,.58*E,.68*E,{s:!1})};Ln(-15,-12,1.6,0),Ln(-9.5,-13.5,1.45,1),Ln(-3.8,-14.2,1.7,2),Ln(2.6,-14.6,1.5,0),Ln(8.5,-13.2,1.6,1),Ln(14.5,-12.6,1.8,2),Ln(19.5,-13.4,1.5,0),Ln(-15.2,-7.2,1.05,1),Ln(-2.2,-9.4,1.1,2),Ln(4.3,-9,1,0),Ln(13.7,-8.2,1.15,1),Ln(15.3,-3.4,.95,2),Ln(-15,2,1.1,0),Ln(16.4,4.6,.95,1),zn.push({x:-11.2,z:-6.6,r:.5},{x:-2.2,z:-9.4,r:.5},{x:4.3,z:-9,r:.5},{x:13.7,z:-8.2,r:.55});const Gn=Ll(31),On=[L(Ce.pathStone,{rough:1}),L(Ce.pathStoneAlt,{rough:1}),L(14997700,{rough:1})],Ni=(u,b)=>{const E=u+(Gn()-.5)*.14,V=b+(Gn()-.5)*.1,$=.42+Gn()*.1,K=.38+Gn()*.08,ne=Gn()*3;if(d(s,_.cyl,Ei,E,.026,V,$+.075,.04,K+.075,{r:[0,ne,0],s:!1,rec:!0}),d(s,_.cyl,On[Math.floor(Gn()*3)],E,.052,V,$,.06,K,{r:[0,ne+.12,0],s:!1,rec:!0}),Gn()>.4){const Ee=Gn()*zi;d(s,_.sph,ns,E+Math.cos(Ee)*($*.7+.08),.05,V+Math.sin(Ee)*(K*.7+.06),.055+Gn()*.03,.04,.05+Gn()*.025,{s:!1})}};for(let u=-2.95;u<5.25;u+=.74)Ni(-6.2,u);for(let u=-5.45;u<12.3;u+=.74)Ni(u,5.6);Ni(9.6,4.95),Ni(9.6,4.35);const Ti=new it;Ti.position.set(13.8,0,8.8),s.add(Ti);const O=new ct(new td(1,30),L(Ce.water,{rough:.22,metal:.08,emissive:Ce.waterDeep,ei:.28}));O.rotation.x=-Math.PI/2,O.position.y=.03,O.scale.set(1.85,1.25,1),O.receiveShadow=!0,Ti.add(O);const ie=L(Ce.rock,{flat:!0,rough:1}),we=L(13814975,{flat:!0,rough:1});for(let u=0;u<7;u++){const b=u/7*zi+.3;d(Ti,_.puff,u%2?ie:we,Math.cos(b)*1.9,.1,Math.sin(b)*1.3,.27,.18,.22,{s:!1})}const Te=L(8372086,{rough:.8,flat:!0});for(let u=0;u<3;u++){const b=u*2.1+.5;d(Ti,_.cyl,Te,Math.cos(b)*.9,.055,Math.sin(b)*.6,.26-u*.04,.02,.24,{s:!1})}d(Ti,_.sph,L(16773621),.5,.09,.2,.08,.06,.08,{s:!1}),zn.push({x:13.8,z:8.8,r:1.8});const ae=d(s,_.cyl,Te,14.3,.06,8.4,.22,.03,.22,{s:!1});ae.rotation.y=.4,d(s,_.sph,L(16762845,{rough:.7}),14.3,.09,8.4,.06,.04,.06,{s:!1}),d(s,_.cyl,Te,13.3,.06,9.2,.16,.03,.16,{s:!1});const Ye=new it;Ye.visible=!1,s.add(Ye),d(Ye,_.sph,L(15299682,{rough:.5}),0,.04,0,.07,.07,.07,{s:!1}),d(Ye,_.sph,L(16775406,{rough:.5}),0,.08,0,.05,.05,.05,{s:!1}),d(Ye,_.cyl,L(Ce.trunk),0,.15,0,.018,.14,.018,{s:!1});const ot=new ct(_.ring,new Pn({color:16777215,transparent:!0,opacity:.75,depthWrite:!1}));ot.rotation.x=-Math.PI/2,ot.position.set(13.2,.045,8.4),ot.visible=!1,s.add(ot);const dt=L(Ce.bush1,{flat:!0,rough:1}),gt=L(Ce.bush2,{flat:!0,rough:1}),bt=(u,b,E)=>{d(s,_.puff,dt,u,.3*E,b,.5*E,.42*E,.48*E),d(s,_.puff,gt,u+.35*E,.26*E,b+.1*E,.36*E,.32*E,.36*E,{s:!1}),d(s,_.puff,dt,u-.32*E,.24*E,b-.05*E,.34*E,.3*E,.34*E,{s:!1})};bt(-8.5,-3.05,.85),bt(-7.55,-3.2,.62),bt(-10,-2.9,.95),bt(13.4,5,.9),bt(5.2,-3.5,.8),bt(-.9,-3.6,.85),bt(-5.4,7.4,.9),d(s,_.puff,ie,-1.2,.16,7.5,.4,.26,.34,{s:!1}),zn.push({x:-1.2,z:7.5,r:.3});const At=Ll(1337),_t=[16774112,16769146,16098237,16163179,12363754],Ot=_t.map(u=>L(u,{rough:.7,emissive:u,ei:.08})),Xt=L(7316574,{rough:.9}),Rn=(u,b)=>!(u<-11.2||u>14.4||b<-9||b>7.9||u>-9.9&&u<-2.6&&b>-9&&b<-2.3||u>-3.6&&u<4.7&&b>-2.1&&b<4.4||u>5.9&&u<13.1&&b>-3.9&&b<4.7||Math.abs(u+6.2)<.75&&b>-3.4&&b<6||Math.abs(b-5.6)<.75&&u>-6.9&&u<13||Math.hypot(u-13.8,b-8.8)<2.3||Math.abs(u-9.6)<.6&&b>3.8&&b<6.1);for(let u=0,b=0;u<46&&b<600;b++){const E=-11+At()*25.2,V=-8.8+At()*16.6;if(!Rn(E,V))continue;u++;const $=.16+At()*.14;d(s,_.cyl,Xt,E,$/2,V,.018,$,.018,{s:!1}),d(s,_.sph,Ot[Math.floor(At()*_t.length)],E,$+.04,V,.075,.06,.075,{s:!1})}const wn=L(Ce.pebble,{flat:!0,rough:1}),Gt=L(Ce.rock,{flat:!0,rough:1}),wt=(u,b,E)=>d(s,_.sph,Math.random()>.5?wn:Gt,u,.08*E,b,.28*E,.16*E,.24*E,{s:!1}),Bn=L(Ce.pathStone,{rough:1}),tn=L(Ce.pathStoneAlt,{rough:1});[[-6.2,-2.7],[-6.2,-2.1],[-6.1,-1.5],[-5.8,-.9],[-5.2,-.3],[-4.5,.2],[-3.7,.7],[-2.8,1.1],[-1.9,1.45],[-1,1.75],[-.1,1.95],[.8,2.05]].forEach(([u,b],E)=>{const V=E%2===0?Bn:tn,$=.3+E%3*.04,K=.24+(E+1)%3*.03;d(s,_.cyl,Ei,u,.022,b,$+.07,.04,K+.07,{s:!1,rec:!0,r:[0,E%2?.18:-.12,0]}),d(s,_.cyl,V,u,.042,b,$,.05,K,{s:!1,rec:!0,r:[0,E%2?.18:-.12,0]})}),[[12.4,7.6],[12.6,10],[15.2,9.7],[15.4,7.8],[13.2,7.2],[14.5,10.2]].forEach(([u,b],E)=>wt(u,b,.7+E%3*.25));const li=L(8167006,{flat:!0,rough:1});[[12.6,7.4],[12.9,10.1],[15.1,10],[15.3,7.5],[12.2,9]].forEach(([u,b],E)=>{d(s,_.cyl,L(9082464),u,.35,b,.02,.7,.02,{s:!1}),d(s,_.sph,li,u,.72,b,.07,.16,.07,{s:!1}),E%2===0&&(d(s,_.cyl,L(9082464),u+.08,.28,b+.05,.018,.56,.018,{s:!1}),d(s,_.sph,li,u+.08,.58,b+.05,.06,.13,.06,{s:!1}))});const fi=new it;fi.position.set(-4.4,-.01,-1.6),s.add(fi);const ue=L(Ce.beam,{rough:.85});d(fi,_.cyl,ue,0,.7,0,.05,1.4,.05),d(fi,_.box,ue,0,1.42,0,.22,.08,.22,{s:!1}),d(fi,_.box,L(Ce.amber,{emissive:Ce.amberEmissive,ei:.85,rough:.4}),0,1.58,0,.16,.24,.16,{s:!1}),d(fi,_.box,ue,0,1.74,0,.24,.08,.24,{s:!1}),d(fi,_.sph,ue,0,1.84,0,.08,.1,.08,{s:!1}),zn.push({x:-4.4,z:-1.6,r:.22});for(let u=0;u<7;u++){const b=-12+u*2.2;d(s,_.box,L(Ce.fencePost),b,.32,-8.8,.1,.64,.1,{s:!1}),d(s,_.sph,L(Ce.fenceCap,{rough:.9}),b,.66,-8.8,.085,.06,.085,{s:!1}),d(s,_.box,L(Ce.fenceRail),b,.52,-8.8,2.1,.08,.08,{s:!1})}bt(7.5,6.8,.85),bt(12.8,5.8,.7),bt(4.2,-7.8,.9),bt(-12.5,5.5,.8);for(let u=0;u<10;u++){const b=3+Math.random()*8,E=4.5+Math.random()*3.5;d(s,_.sph,Ot[Math.floor(Math.random()*_t.length)],b,.18,E,.075,.06,.075,{s:!1}),d(s,_.cyl,L(7316574),b,.09,E,.018,.18,.018,{s:!1})}const Fe=new it;Fe.position.set(-3.9,0,4.68),s.add(Fe);for(const u of[-.55,.55])d(Fe,_.box,L(Ce.trunk,{rough:.95}),u,.62,0,.1,1.24,.1);d(Fe,_.box,L(Ce.fencePost,{rough:.95}),0,1.18,0,1.6,.66,.1);const at=new ct(_.plane,L(16777215,{map:ge,rough:.9}));at.position.set(0,1.18,.056),at.scale.set(1.5,.58,1),Fe.add(at),zn.push({x:-3.9,z:4.68,r:.3});const et=new it;et.position.set(-6.2,0,-6),s.add(et);const pt=L(Ce.wall,{rough:.93}),xt=L(Ce.beam,{rough:.9}),Tt=L(Ce.stone,{rough:1}),qt=L(Ce.door,{rough:.88}),En=L(Ce.amber,{emissive:Ce.amberEmissive,ei:.72}),ys=L(16777215,{map:H("#cf8a70","#a86752","#e0a88f",3.2,1.6),rough:.9}),co=L(16777215,{map:H("#c97f66","#a05f4c","#dca488",3,1.5),rough:.9}),ba=L(16777215,{map:H("#73a39a","#527f78","#9fc5bd",3,1.5),rough:.9}),Or=(u,b,E,V,$,K,ne,Ee)=>{const Ie=new it;u.add(Ie);const He=E/2,$e=Math.hypot(He,$),xe=Math.atan2($,He),Je=d(Ie,_.box,ne,0,V+$/2,K+He/2,b,.16,$e,{r:[xe,0,0]}),Oe=d(Ie,_.box,ne,0,V+$/2,K-He/2,b,.16,$e,{r:[-xe,0,0]}),Le=new tf;Le.moveTo(-He,0),Le.lineTo(He,0),Le.lineTo(0,$),Le.closePath();const Ve=new bc(Le,{depth:b,bevelEnabled:!1});Ve.rotateY(Math.PI/2),Ve.translate(-b/2,0,0),d(Ie,Ve,pt,0,V,K),d(Ie,_.box,L(Ee),0,V+$+.05,K,b+.14,.16,.3);for(const st of[-1,1])d(Ie,_.cyl,En,st*(b/2+.012),V+$*.4,K,.21,.05,.21,{r:[0,0,Math.PI/2],s:!1});return{group:Ie,front:Je,back:Oe}},_s=(u,b,E,V,$)=>{const K=new it;K.position.set(b,E,V),K.scale.setScalar($),u.add(K),d(K,_.box,L(Ce.wallTrim),0,0,0,1.16,1.12,.12),d(K,_.box,En,0,0,.05,.92,.88,.08,{s:!1}),d(K,_.box,xt,0,0,.1,.08,.9,.04,{s:!1}),d(K,_.box,xt,0,0,.1,.94,.08,.04,{s:!1}),d(K,_.box,L(Ce.fencePost),0,-.66,.16,1.22,.2,.28);for(let ne=0;ne<4;ne++){const Ee=-.42+ne*.28;d(K,_.sph,L([15899276,16769146,16098237,16775404][ne]),Ee,-.5,.22,.075,.075,.075,{s:!1}),d(K,_.sph,L(7645282),Ee+.07,-.56,.2,.06,.05,.06,{s:!1})}};d(et,_.box,Tt,0,.2,0,5.8,.4,4.6,{rec:!0}),d(et,_.box,pt,0,1.65,0,5.4,2.5,4.2);for(const u of[-1,1])for(const b of[-1,1])d(et,_.box,xt,u*2.7,1.65,b*2.1,.18,2.5,.18);d(et,_.box,xt,0,2.86,2.12,5.5,.16,.1),d(et,_.box,xt,0,1.46,2.16,1.18,1.92,.16);const Vi=new it;Vi.position.set(-.44,.4,2.25),et.add(Vi),d(Vi,_.box,qt,.44,.8,0,.88,1.6,.09),d(Vi,_.cyl,qt,.44,1.6,0,.44,.09,.44,{r:[Math.PI/2,0,0]}),d(Vi,_.box,L(9392424),.44,.62,.05,.88,.08,.03,{s:!1}),d(Vi,_.box,L(9392424),.44,1.05,.05,.88,.08,.03,{s:!1}),d(Vi,_.sph,L(15909198,{rough:.35,metal:.6}),.75,.82,.08,.065,.065,.065,{s:!1}),d(et,_.box,L(Ce.stoneLight),0,.08,2.62,2.1,.16,.9,{rec:!0}),d(et,_.box,L(Ce.coral),0,.17,2.56,1.25,.04,.62,{s:!1}),_s(et,-1.65,1.95,2.15,1),_s(et,1.65,1.95,2.15,1),d(et,_.cyl,xt,.95,.95,2.72,.05,1.6,.05),d(et,_.box,xt,.82,1.72,2.72,.3,.06,.06,{s:!1}),d(et,_.sph,L(16771496,{emissive:16761418,ei:1.1}),.68,1.58,2.72,.11,.15,.11,{s:!1});const rf=Or(et,6,5,2.9,1.35,-.05,ys,Ce.roofDark),Br=new it;et.add(Br),d(Br,_.box,L(Ce.roof),1.7,3.55,-.85,.55,1.6,.55),d(Br,_.box,L(Ce.roofDark),1.7,4.42,-.85,.7,.16,.7);const Ai=new it;et.add(Ai),d(Ai,_.box,pt,0,3.65,-.05,4.6,1.5,3.5),d(Ai,_.box,L(Ce.wallTrim),0,2.97,1.86,5,.16,.5);for(const u of[-1,1])d(Ai,_.box,xt,u*2.3,3.65,1.7,.16,1.5,.16);for(const u of[-1,1])d(Ai,_.box,xt,u*2.3,3.65,-1.8,.16,1.5,.16);d(Ai,_.box,xt,0,4.38,1.73,4.7,.14,.1),_s(Ai,-1.1,3.76,1.74,.84),_s(Ai,1.1,3.76,1.74,.84);const lo=Or(Ai,5.6,4.6,4.48,1.5,-.15,co,Ce.roofDark);d(Ai,_.box,L(Ce.roof),1.45,5.12,-.85,.6,1.7,.6),d(Ai,_.box,L(Ce.roofDark),1.45,6.04,-.85,.76,.18,.76);const ss=new it;et.add(ss);const Ht=L(15974734,{rough:.35,metal:.6});d(ss,_.box,Ht,0,6.06,-.15,5.2,.1,.14,{s:!1}),d(ss,_.cyl,L(14263866,{rough:.4,metal:.5}),0,6.52,-.15,.035,1,.035,{s:!1}),d(ss,_.cone,Ht,.16,6.86,-.15,.1,.34,.1,{s:!1,r:[0,0,-Math.PI/2]}),d(ss,_.sph,Ht,0,7.04,-.15,.09,.09,.09,{s:!1});for(const u of[-.95,.95])d(ss,_.cyl,xt,u,1.15,2.72,.06,2.3,.06);for(let u=0;u<6;u++)d(ss,_.box,L(u%2?16774108:15043192),-.92+u*.368,2.46,2.6,.37,.08,1.05,{r:[.33,0,0]});for(let u=0;u<7;u++)d(ss,_.cone,L([16769146,15305340,9420724,16774108,16098237][u%5]),-1.02+u*.34,2.12,3.14,.11,.24,.05,{r:[0,0,Math.PI],s:!1});const ut=new it;ut.position.set(60,0,60),ut.visible=!1,s.add(ut);const hr=De(128,128,u=>{u.fillStyle="#d8b07a",u.fillRect(0,0,128,128);for(let b=0;b<8;b++)for(let E=0;E<2;E++)u.fillStyle=b%2===0?"#deb782":"#cfa46c",u.fillRect(E*64+(b%2?16:0),b*16,62,14),u.strokeStyle="rgba(120,75,35,0.25)",u.strokeRect(E*64+(b%2?16:0),b*16,62,14)},2,2),Tc=De(128,128,u=>{u.fillStyle="#f6e7c8",u.fillRect(0,0,128,128);for(let b=0;b<220;b++)u.fillStyle="rgba(170,130,80,"+Math.random()*.06+")",u.fillRect(Math.random()*128,Math.random()*128,2,2);u.fillStyle="#e8d3aa",u.fillRect(0,96,128,32),u.fillStyle="#c79a63",u.fillRect(0,94,128,4)},2,1),yg=L(16777215,{map:hr,rough:1}),of=L(16777215,{map:Tc,rough:1}),af=L(15983298,{rough:1}),md=L(12155466,{rough:1}),Xs=L(9067062,{rough:1});d(ut,_.box,yg,0,.05,0,6.4,.1,5.4,{s:!1,rec:!0}),d(ut,_.box,of,0,1.5,-2.65,6.4,3,.2,{s:!1,rec:!0}),d(ut,_.box,of,-3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),d(ut,_.box,of,3.15,1.5,0,.2,3,5.4,{s:!1,rec:!0}),d(ut,_.box,af,-1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),d(ut,_.box,af,1.9,1.5,2.65,2.6,3,.2,{s:!1,rec:!0}),d(ut,_.box,af,0,2.45,2.65,1.2,1.1,.2,{s:!1,rec:!0});const Ma=L(10119746,{rough:1});d(ut,_.box,Ma,0,.18,-2.53,6.1,.18,.06,{s:!1}),d(ut,_.box,Ma,-3.03,.18,0,.06,.18,5,{s:!1}),d(ut,_.box,Ma,3.03,.18,0,.06,.18,5,{s:!1}),d(ut,_.box,Ma,-1.9,.18,2.53,2.4,.18,.06,{s:!1}),d(ut,_.box,Ma,1.9,.18,2.53,2.4,.18,.06,{s:!1}),d(ut,_.box,L(14266490,{rough:1}),0,1.02,-2.54,6,.06,.04,{s:!1}),d(ut,_.box,L(14266490,{rough:1}),-3.04,1.02,0,.04,.06,5,{s:!1}),d(ut,_.box,L(14266490,{rough:1}),3.04,1.02,0,.04,.06,5,{s:!1}),d(ut,_.box,L(13208162),1.5,1.55,-2.53,.6,.9,.04,{s:!1}),d(ut,_.box,L(15918799),1.5,1.55,-2.5,.48,.74,.03,{s:!1}),d(ut,_.sph,L(15231610),1.5,1.45,-2.47,.1,.1,.03,{s:!1}),d(ut,_.sph,L(15900853),1.62,1.55,-2.47,.07,.07,.03,{s:!1}),d(ut,_.box,L(7250506),1.5,1.28,-2.47,.26,.16,.03,{s:!1}),d(ut,_.box,Xs,0,2.95,0,6.6,.18,.22,{s:!1}),d(ut,_.box,Xs,0,2.95,-1.2,6.6,.14,.16,{s:!1}),d(ut,_.box,Xs,0,2.95,1.2,6.6,.14,.16,{s:!1}),d(ut,_.box,md,-1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,.35]}),d(ut,_.box,md,1.65,3.35,0,3.7,.14,5.8,{s:!1,r:[0,0,-.35]}),d(ut,_.box,L(15984844,{rough:1}),0,3.05,0,6.2,.08,5.2,{s:!1,rec:!0}),d(ut,_.box,L(11065584,{emissive:13233407,ei:.7,rough:.2,metal:.05}),-3.04,1.7,-.8,.05,.95,.95,{s:!1}),d(ut,_.box,L(16774863,{emissive:16771240,ei:.25,rough:.4}),-3.01,1.7,-.8,.04,.82,.82,{s:!1}),d(ut,_.box,Xs,-3.02,1.7,-.8,.1,1.08,.1,{s:!1}),d(ut,_.box,Xs,-3.02,1.7,-.8,.1,.1,1.08,{s:!1}),d(ut,_.box,Xs,-3.02,1.7,-1.28,.12,1.08,.1,{s:!1}),d(ut,_.box,Xs,-3.02,1.7,-.32,.12,1.08,.1,{s:!1}),d(ut,_.box,Xs,-3.02,2.2,-.8,.12,.1,1.08,{s:!1}),d(ut,_.box,Xs,-3.02,1.2,-.8,.12,.1,1.08,{s:!1}),d(ut,_.box,L(11565642,{rough:1}),-2.92,1.14,-.8,.34,.08,1.2,{s:!1,rec:!0});for(const u of[-1,1]){const b=-.8+u*.24;d(ut,_.box,L(11035962,{rough:.95}),-2.97,1.7,b,.07,.9,.42,{s:!1}),d(ut,_.box,L(9392685,{rough:1}),-2.93,1.7,b,.02,.78,.06,{s:!1}),d(ut,_.box,L(9392685,{rough:1}),-2.93,1.95,b,.02,.06,.3,{s:!1}),d(ut,_.box,L(9392685,{rough:1}),-2.93,1.45,b,.02,.06,.3,{s:!1})}d(ut,_.box,L(15902648,{rough:1}),-2.9,1.72,-1.23,.06,1,.22,{s:!1}),d(ut,_.box,L(15902648,{rough:1}),-2.9,1.72,-.37,.06,1,.22,{s:!1}),d(ut,_.box,L(15239584,{rough:1}),-2.88,2.18,-.8,.08,.12,1.02,{s:!1}),d(ut,_.box,L(9067062),-.8,1.85,-2.53,1.1,.8,.06,{s:!1}),d(ut,_.box,L(12575656),-.8,1.85,-2.5,.92,.62,.04,{s:!1}),d(ut,_.sph,L(16043866),-.95,1.97,-2.47,.12,.12,.03,{s:!1}),d(ut,_.box,L(7250506),-.65,1.73,-2.47,.35,.22,.03,{s:!1}),d(ut,_.box,L(8308978),-.8,1.85,-2.48,.86,.28,.02,{s:!1}),d(ut,_.box,L(10119743),2.5,1.1,-2.45,.9,.08,.35,{s:!1,rec:!0}),d(ut,_.cyl,L(13204050),2.5,1.26,-2.45,.12,.2,.12,{s:!1}),d(ut,_.sph,L(6796372),2.5,1.45,-2.45,.18,.16,.18,{s:!1}),d(ut,_.sph,L(8834146),2.38,1.5,-2.52,.1,.09,.1,{s:!1});const Ac=new ct(_.box,L(13204050,{rough:1}));Ac.position.set(0,.06,2.2),Ac.scale.set(1.2,.04,.7),Ac.receiveShadow=!0,ut.add(Ac);const bs=new it;bs.position.set(0,0,2.56),ut.add(bs),d(bs,_.box,L(8014378,{rough:1}),0,1,0,1.28,2.05,.1,{s:!1}),d(bs,_.box,L(12086071,{rough:.9}),0,.98,.04,1.05,1.86,.08,{s:!1}),d(bs,_.box,L(10771248,{rough:.95}),-.24,.98,.09,.08,1.6,.02,{s:!1}),d(bs,_.box,L(10771248,{rough:.95}),0,.98,.09,.08,1.6,.02,{s:!1}),d(bs,_.box,L(10771248,{rough:.95}),.24,.98,.09,.08,1.6,.02,{s:!1}),d(bs,_.box,L(9391914,{rough:1}),0,1.35,.09,.72,.08,.02,{s:!1}),d(bs,_.box,L(9391914,{rough:1}),0,.62,.09,.72,.08,.02,{s:!1}),d(bs,_.sph,L(16765802,{rough:.35,metal:.4}),.36,.95,.12,.05,.05,.05,{s:!1});const cf=new ig(16769704,0,12);cf.position.set(0,2.6,0),ut.add(cf),d(ut,_.sph,L(16773296,{emissive:16769162,ei:1.2}),0,2.7,0,.18,.12,.18,{s:!1});const fo=new it;fo.position.set(2.1,0,-1.8),ut.add(fo),d(fo,_.box,L(10512959,{rough:1}),0,.45,0,1.1,.12,.7,{s:!1,rec:!0});for(const u of[-1,1])for(const b of[-1,1])d(fo,_.box,L(8015406,{rough:1}),u*.45,.22,b*.28,.1,.44,.1,{s:!1});d(fo,_.box,L(15194040,{rough:.8}),0,.56,0,.45,.05,.32,{s:!1}),d(fo,_.cyl,L(12105919,{rough:.4,metal:.5}),-.22,.6,.1,.03,.22,.03,{s:!1,r:[.2,0,.5]});const Rc={},_g={bed:()=>{const u=new it;return u.position.set(-1.9,0,-1.4),ut.add(u),d(u,_.box,L(9067062),0,.25,0,1.6,.2,2.4,{s:!1,rec:!0}),d(u,_.box,L(15914664),0,.42,.1,1.35,.18,1.9,{s:!1}),d(u,_.box,L(15895712),0,.5,-.45,1.25,.16,.9,{s:!1}),d(u,_.box,L(16774109),0,.58,-.8,.9,.12,.45,{s:!1}),d(u,_.box,L(9067062),0,.75,-1.15,1.7,.9,.12,{s:!1}),u},table:()=>{const u=new it;return u.position.set(.2,0,.1),ut.add(u),d(u,_.cyl,L(13208150),0,.55,0,.75,.1,.75,{s:!1,rec:!0}),d(u,_.cyl,L(10119743),0,.28,0,.1,.56,.1,{s:!1}),d(u,_.sph,L(16773580),0,.68,0,.18,.12,.18,{s:!1}),d(u,_.sph,L(15899182),.08,.72,.06,.07,.07,.07,{s:!1}),d(u,_.sph,L(8114010),-.05,.72,.1,.07,.07,.07,{s:!1}),u},lamp:()=>{const u=new it;return u.position.set(2.5,0,.9),ut.add(u),d(u,_.cyl,L(10119743),0,.55,0,.08,1.1,.08,{s:!1}),d(u,_.cyl,L(16773304,{emissive:16765802,ei:1.1,rough:.5}),0,1.2,0,.35,.45,.28,{s:!1}),d(u,_.sph,L(16774863,{emissive:16769162,ei:.8}),0,1.2,0,.16,.2,.16,{s:!1}),u},rug:()=>{const u=new it;return u.position.set(-.2,0,.2),ut.add(u),d(u,_.cyl,L(15764640,{rough:1}),0,.07,0,1.2,.04,.9,{s:!1,rec:!0}),d(u,_.cyl,L(16774104,{rough:1}),0,.075,0,.75,.04,.55,{s:!1}),u},kitchen:()=>{const u=new it;return u.position.set(-2.2,0,1.3),ut.add(u),d(u,_.box,L(12093272),0,.45,0,1.4,.9,.7,{s:!1,rec:!0}),d(u,_.box,L(14140068),0,.92,0,1.45,.08,.75,{s:!1}),d(u,_.box,L(10395302),-.35,.98,.05,.35,.04,.28,{s:!1}),d(u,_.cyl,L(8947856),-.35,1.02,.05,.11,.04,.11,{s:!1}),d(u,_.box,L(8018498),.35,.45,.36,.45,.7,.04,{s:!1}),u}},lf=()=>{for(const u of Object.keys(Mn)){const b=Mn[u],E=!!Rc[u];b&&!E&&(Rc[u]=_g[u]()),!b&&E&&(Rc[u].removeFromParent(),delete Rc[u])}};lf();const In=new it;In.position.set(-12.4,0,-5.6),s.add(In),d(In,_.box,L(Ce.wall,{rough:1}),0,1.1,0,3.6,2.2,3),d(In,_.box,L(Ce.stoneLight,{rough:1}),0,.1,1.55,1.1,.08,.55,{s:!1}),d(In,_.box,L(Ce.beam,{rough:1}),0,1,1.52,1.05,1.85,.1,{s:!1}),d(In,_.box,L(Ce.door,{rough:.92}),0,.95,1.56,.86,1.65,.08,{s:!1}),d(In,_.sph,L(16767372,{rough:.4}),.3,.95,1.62,.045,.045,.045,{s:!1}),d(In,_.box,L(Ce.beam),-1.05,1.25,1.52,.1,.85,.1,{s:!1}),d(In,_.box,L(Ce.beam),1.05,1.25,1.52,.1,.85,.1,{s:!1}),d(In,_.box,L(Ce.amber,{emissive:Ce.amberEmissive,ei:.85}),1.15,1.35,0,.06,.6,.6,{s:!1}),d(In,_.box,L(Ce.beam),1.15,1.35,0,.1,.68,.08,{s:!1}),d(In,_.box,L(Ce.beam),1.15,1.35,0,.1,.08,.68,{s:!1}),d(In,_.box,L(Ce.amber,{emissive:Ce.amberEmissive,ei:.7}),-1.15,1.35,0,.06,.55,.55,{s:!1}),d(In,_.box,L(Ce.beam),-1.15,1.35,0,.1,.62,.08,{s:!1}),d(In,_.box,L(Ce.beam),-1.15,1.35,0,.1,.08,.62,{s:!1}),d(In,_.box,L(Ce.roofTeal,{rough:.95}),-.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,.42]}),d(In,_.box,L(Ce.roofTeal,{rough:.95}),.95,2.55,0,2.3,.14,3.5,{s:!1,r:[0,0,-.42]}),d(In,_.box,L(Ce.roofTealDark,{rough:.95}),0,2.98,0,.14,.14,3.7,{s:!1}),d(In,_.cyl,L(Ce.trunk),1.9,.7,1.2,.06,1.4,.06,{s:!1}),d(In,_.box,L(Ce.wall,{rough:.95}),1.9,1.45,1.2,1.2,.7,.08,{s:!1}),d(In,_.box,L(Ce.fencePost,{rough:.95}),1.9,1.45,1.16,1.32,.82,.04,{s:!1}),d(In,_.cyl,L(Ce.stoneLight),0,3.2,0,.03,.8,.03,{s:!1}),d(In,_.box,L(Ce.coral,{rough:.85}),.28,3.45,0,.55,.32,.04,{s:!1}),jn.push({x1:-12.4-1.8,x2:-12.4+1.8,z1:-5.6-1.6,z2:-5.6+1.6}),d(s,_.cyl,L(Ce.wall,{rough:1}),-10.6,.03,-3.8,.9,.06,.9,{s:!1}),d(s,_.cyl,L(Ce.roofTeal,{rough:1}),-10.6,.04,-3.8,.72,.06,.72,{s:!1}),d(s,_.cyl,L(Ce.trunk),-10.1,.9,-3.3,.06,1.8,.06,{s:!1}),d(s,_.box,L(Ce.wall,{rough:.95}),-8.9,1.75,-3.3,1.1,.7,.08,{s:!1}),d(s,_.box,L(Ce.roofTeal,{rough:.95}),-8.9,1.75,-3.34,1.2,.8,.04,{s:!1});const bg=()=>{const u=new it;s.add(u);const b=L(Ce.skin,{rough:.88}),E=L(8365782,{rough:.9}),V=L(9074274,{rough:.95}),$=L(15256710,{rough:.9}),K=L(Ce.boot,{rough:.92}),ne=L(Ce.charcoal,{rough:.8}),Ee=[],Ie=[];for(const xe of[-1,1]){const Je=new it;Je.position.set(xe*.1,.45,0),u.add(Je),d(Je,_.box,V,0,-.16,0,.14,.34,.16),d(Je,_.box,K,0,-.36,.03,.16,.12,.22,{s:!1}),Ee.push(Je)}const He=new it;u.add(He),d(He,_.box,E,0,.68,0,.4,.4,.28),d(He,_.box,V,0,.5,0,.42,.12,.3);for(const xe of[-1,1]){const Je=new it;Je.position.set(xe*.28,.8,0),He.add(Je),d(Je,_.box,E,0,-.11,0,.12,.24,.14),d(Je,_.sph,b,0,-.27,0,.07,.07,.07,{s:!1}),Ie.push(Je)}const $e=new it;$e.position.set(0,.95,0),He.add($e),d($e,_.sph,b,0,.1,0,.2,.2,.18),d($e,_.cyl,$,0,.24,0,.34,.04,.34),d($e,_.cyl,$,0,.34,0,.18,.16,.18);for(const xe of[-1,1])d($e,_.sph,ne,xe*.07,.13,.16,.025,.03,.02,{s:!1});return u.visible=!1,{group:u,legs:Ee,arms:Ie,head:$e}},ff=()=>{for(;Ca.length<ii.length;)Ca.push(bg());for(let u=0;u<Ca.length;u++)Ca[u].group.visible=u<ii.length},Mg=()=>{if(ii.length>=go){Lt.error(),Ut("Ya tienes el máximo de empleados (2)",1.6);return}if(cn<xo){Lt.error(),Rs=.5,Ut(`Te faltan ${xo-cn} 🪙 para contratar`,1.6);return}Ks(-xo);const u={x:-10+ii.length*.8,z:-3,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:mt(.5,1.5),tx:-9.2,tz:-2.6,cd:0};ii.push(u),ff(),rn(new z(u.x,1.8,u.z),"👷 ¡Contratado!","#ffe36e",22),$n(new z(u.x,1,u.z),[16767050,9425770,16777215],14,3),Ds(),Lt.goal(),qn()},wg=te("👷"),Tn=[],wa=L(Ce.dirtDark,{rough:1}),gd=L(16777215,{map:qe,rough:1}),Sg=L(16777215,{map:he,rough:.94}),xd=[],Cc=L(16769162,{emissive:16764764,ei:.85,rough:.65});for(let u=0;u<3;u++)for(let b=0;b<4;b++){const E=.6+(b-1.5)*1.85,V=1.15+(u-1)*1.85,$=new it;$.position.set(E,0,V),s.add($);const K=new ct(_.box,[wa,wa,gd,wa,wa,wa]);K.position.set(0,.08,0),K.scale.set(1.35,.16,1.35),K.receiveShadow=!0,$.add(K),xd.push(K);const ne=L(11701350,{rough:1});d($,_.box,ne,0,.09,.71,1.48,.13,.09,{s:!1,rec:!0}),d($,_.box,ne,0,.09,-.71,1.48,.13,.09,{s:!1,rec:!0}),d($,_.box,ne,.71,.09,0,.09,.13,1.34,{s:!1,rec:!0}),d($,_.box,ne,-.71,.09,0,.09,.13,1.34,{s:!1,rec:!0});const Ee=new Pn({color:16769902,transparent:!0,opacity:.7,depthWrite:!1}),Ie=new ct(_.ring,Ee);Ie.rotation.x=-Math.PI/2,Ie.position.y=.19,Ie.visible=!1,$.add(Ie);const He=new Pn({color:4886754,transparent:!0,opacity:.8,depthWrite:!1}),$e=new ct(_.sph,He);$e.scale.set(.1,.15,.1),$e.position.set(0,.25,0),$e&&($e.visible=!1),$.add($e);const xe=new it;xe.visible=!1,$.add(xe),d(xe,_.box,Cc,0,.2,.75,1.6,.05,.06,{s:!1}),d(xe,_.box,Cc,0,.2,-.75,1.6,.05,.06,{s:!1}),d(xe,_.box,Cc,.75,.2,0,.06,.05,1.44,{s:!1}),d(xe,_.box,Cc,-.75,.2,0,.06,.05,1.44,{s:!1}),Tn.push({x:E,z:V,col:b,row:u,group:$,state:"empty",watered:!1,crop:Ar[0],stage:0,t:0,pop:1,cropGroup:null,glow:Ie,glowMat:Ee,waterDrop:$e,sparkleT:mt(.4,1.4),frame:xe})}const Eg=()=>{for(let u=0;u<Tn.length;u++){const b=xd[u].material,E=Tn[u].watered?Sg:gd;b[2]!==E&&(b[2]=E)}},vd=new Map,Tg=(u,b)=>{const E=u+b,V=vd.get(E);if(V)return V.clone();const $=new it;if(u==="wheat")for(let K=0;K<8;K++){const ne=K/8*zi+K%2*.3,Ee=K===0?0:.34+K%3*.07,Ie=Math.cos(ne)*Ee,He=Math.sin(ne)*Ee,$e=b===0?.18:b===1?.42:.64;d($,_.cyl,L(b===2?14987850:b===0?9227120:6926938),Ie,$e/2,He,.026,$e,.026,{s:!1}),b>=1&&d($,_.cone,L(b===2?15779679:7912804),Ie+.07,$e*.55,He,.04,.2,.04,{s:!1,r:[0,0,-.7]}),b===2&&d($,_.sph,L(16043367),Ie,$e+.05,He,.06,.13,.06,{s:!1})}else if(u==="carrot"){const K=b===0?3:b===1?5:7,ne=b===0?.15:b===1?.3:.44;for(let Ee=0;Ee<K;Ee++){const Ie=Ee/K*zi+.4,He=Ee===0?0:.08;d($,_.cone,L(b===2?5020236:b===1?6795607:9227120),Math.cos(Ie)*He,ne/2,Math.sin(Ie)*He,.055,ne,.055,{s:!1,r:[Math.sin(Ie)*.5,0,-Math.cos(Ie)*.5]})}b===2&&d($,_.sph,L(15897925),0,.07,0,.14,.11,.14,{s:!1})}else if(u==="pumpkin")if(b===0)d($,_.sph,L(8367714),0,.08,0,.2,.08,.2,{s:!1}),d($,_.cone,L(9223019),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,-.25]}),d($,_.cone,L(7907164),.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,.6,-.6]});else if(b===1){d($,_.sph,L(8038743),0,.14,0,.38,.16,.38,{s:!1});for(let K=0;K<5;K++){const ne=K/5*Math.PI*2;d($,_.sph,L(15902026),Math.cos(ne)*.1,.28,Math.sin(ne)*.1,.16,.16,.16,{s:!1})}d($,_.sph,L(16168538),0,.32,0,.16,.14,.16,{s:!1}),d($,_.cyl,L(8624725),0,.48,0,.035,.14,.035,{s:!1,r:[.08,0,.05]})}else{for(let K=0;K<8;K++){const ne=K/8*Math.PI*2,Ee=K%2===0?15898943:15304751;d($,_.sph,L(Ee),Math.cos(ne)*.16,.33,Math.sin(ne)*.16,.2,.28,.2,{s:!1})}d($,_.sph,L(16231248),0,.36,0,.2,.24,.2,{s:!1}),d($,_.sph,L(14516265),0,.18,0,.28,.1,.28,{s:!1}),d($,_.cyl,L(8296016),0,.66,0,.055,.2,.05,{s:!1,r:[.12,0,.1]}),d($,_.cyl,L(9020250),.02,.74,.01,.04,.1,.04,{s:!1,r:[.25,.2,.25]}),d($,_.sph,L(8827486),.2,.16,.18,.18,.04,.14,{s:!1,r:[.1,.7,0]}),d($,_.sph,L(7972180),-.24,.14,-.12,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]}),d($,_.cyl,L(9154660),.1,.1,.22,.015,.22,.015,{s:!1,r:[1.2,.4,.2]})}else if(u==="melon")if(b===0)d($,_.sph,L(8367714),0,.08,0,.2,.08,.2,{s:!1}),d($,_.cone,L(9223019),0,.18,0,.07,.18,.07,{s:!1,r:[.2,0,.25]}),d($,_.cone,L(7907164),-.1,.14,.05,.05,.14,.05,{s:!1,r:[.4,-.6,.6]});else if(b===1){d($,_.sph,L(8038743),0,.14,0,.38,.16,.38,{s:!1}),d($,_.sph,L(9422189),0,.3,0,.24,.2,.3,{s:!1}),d($,_.sph,L(8238171),.08,.32,.05,.2,.18,.24,{s:!1});for(let K=0;K<3;K++){const ne=K/3*Math.PI*2;d($,_.box,L(6265421),Math.cos(ne)*.1,.31,Math.sin(ne)*.12,.03,.28,.18,{s:!1,r:[0,-ne,0]})}}else{d($,_.sph,L(7515740),0,.3,0,.46,.3,.56,{s:!1}),d($,_.sph,L(8830056),.08,.31,.06,.36,.27,.44,{s:!1}),d($,_.sph,L(6264912),-.1,.28,-.06,.3,.24,.4,{s:!1});for(let K=0;K<6;K++){const ne=K/6*Math.PI*2;d($,_.box,L(4620096),Math.cos(ne)*.2,.3,Math.sin(ne)*.26,.05,.46,.36,{s:!1,r:[0,-ne,0]})}d($,_.sph,L(14936760),0,.12,.34,.16,.08,.12,{s:!1}),d($,_.cyl,L(8296016),0,.58,-.05,.04,.14,.04,{s:!1,r:[-.2,0,.1]}),d($,_.sph,L(8827486),.24,.14,.2,.18,.04,.14,{s:!1,r:[.1,.7,0]}),d($,_.sph,L(7972180),-.26,.13,-.16,.16,.04,.12,{s:!1,r:[.05,-.4,-.1]})}else{const K=b===1?.19:.24;if(b===0)for(let ne=0;ne<3;ne++){const Ee=ne*2.1;d($,_.sph,L(9227120),Math.cos(Ee)*.09,.07,Math.sin(Ee)*.09,.07,.06,.07,{s:!1})}else{for(let ne=0;ne<4;ne++){const Ee=ne*1.57+.5;d($,_.puff,L(5607250),Math.cos(Ee)*.2,.13,Math.sin(Ee)*.2,K,K*.72,K,{s:!1})}d($,_.puff,L(6464094),0,.17,0,K,K*.7,K,{s:!1});for(let ne=0;ne<3;ne++){const Ee=ne*2.1+1;d($,_.sph,L(16774886),Math.cos(Ee)*.3,.3,Math.sin(Ee)*.3,.045,.04,.045,{s:!1})}if(b===2)for(let ne=0;ne<6;ne++){const Ee=ne*1.05;d($,_.sph,L(15490160),Math.cos(Ee)*.27,.17,Math.sin(Ee)*.27,.08,.085,.08,{s:!1})}}}return vd.set(E,$),$.clone()},uf=(u,b)=>{u.cropGroup&&u.cropGroup.removeFromParent();const E=Tg(u.crop.id,b);E.position.set(0,.16,0),E.scale.setScalar(.01),u.group.add(E),u.cropGroup=E,u.pop=0},rs=new it;rs.position.set(4.85,0,-1.35),s.add(rs),d(rs,_.cyl,L(Ce.trunk,{rough:.95}),0,.95,0,.07,1.9,.07),d(rs,_.box,L(Ce.trunk,{rough:.95}),0,1.35,0,1.25,.08,.08),d(rs,_.box,L(Ce.coral,{rough:.92}),0,1.18,.02,.62,.5,.26),d(rs,_.box,L(Ce.overalls,{rough:.92}),0,1.2,.03,.14,.48,.27,{s:!1}),d(rs,_.sph,L(15517077,{rough:.9}),0,1.64,0,.22,.23,.22),d(rs,_.cyl,L(Ce.hay,{rough:.92}),0,1.84,0,.38,.04,.38),d(rs,_.cone,L(Ce.hay,{rough:.92}),0,1.98,0,.22,.28,.22);for(const u of[-1,1])d(rs,_.cone,L(Ce.hay,{rough:.92}),u*.66,1.3,0,.08,.24,.08,{r:[0,0,u*Math.PI/2],s:!1}),d(rs,_.sph,L(Ce.charcoal),u*.07,1.67,.2,.026,.03,.02,{s:!1});zn.push({x:4.85,z:-1.35,r:.3});const Ui=[{id:0,name:"Corral principal",x1:6.4,x2:12.6,z1:-3.3,z2:4,gateX:9.6,gateZ:4.2,cost:0,built:!0},{id:1,name:"Corral norte",x1:6.4,x2:12.6,z1:-8.8,z2:-4.2,gateX:9.5,gateZ:-4,cost:80,built:!1},{id:2,name:"Corral oeste",x1:-1.5,x2:4.5,z1:-8.8,z2:-4.8,gateX:1.5,gateZ:-4.6,cost:120,built:!1}],qs=u=>Ui.find(b=>b.id===u)??Ui[0],Pc=u=>xn.filter(b=>b.penId===u),Lc=u=>u===0?10:6;let Ic=()=>{};const yd=L(Ce.fencePost,{rough:.95}),_d=L(Ce.fenceRail,{rough:.92}),Dc=L(Ce.fenceCap,{rough:.9}),bd=L(Ce.fencePostDark,{rough:.95}),Sa=(u,b,E,V)=>{const $=Math.hypot(E-u,V-b),K=Math.max(1,Math.round($/1.15));for(let He=0;He<=K;He++){const $e=He/K,xe=u+(E-u)*$e,Je=b+(V-b)*$e;d(s,_.box,yd,xe,.5,Je,.17,1,.17),d(s,_.sph,Dc,xe,1.035,Je,.12,.08,.12,{s:!1})}const ne=(u+E)/2,Ee=(b+V)/2,Ie=Math.atan2(E-u,V-b);for(const He of[.38,.74])d(s,_.box,_d,ne,He,Ee,.09,.12,$,{r:[0,Ie,0]})};Sa(6.4,-3.3,12.6,-3.3),Sa(12.6,-3.3,12.6,4),Sa(6.4,-3.3,6.4,4),Sa(6.4,4,8.6,4),Sa(10.6,4,12.6,4);for(const u of[8.6,10.6])d(s,_.box,bd,u,.72,4,.24,1.44,.24),d(s,_.sph,Dc,u,1.53,4,.19,.13,.19,{s:!1});jn.push({x1:6.8,x2:8.65,z1:-2.95,z2:-1.35},{x1:10.95,x2:12.05,z1:-2.9,z2:-2},{x1:6.95,x2:8.55,z1:2.3,z2:3});const Md=new Map,Ag=u=>{if(Md.has(u.id))return;const b=new it;s.add(b),Md.set(u.id,b);const E=(K,ne,Ee,Ie)=>{const He=Math.hypot(Ee-K,Ie-ne),$e=Math.max(1,Math.round(He/1.15));for(let Le=0;Le<=$e;Le++){const Ve=Le/$e,st=K+(Ee-K)*Ve,Mt=ne+(Ie-ne)*Ve;d(b,_.box,yd,st,.5,Mt,.17,1,.17),d(b,_.sph,Dc,st,1.035,Mt,.12,.08,.12,{s:!1})}const xe=(K+Ee)/2,Je=(ne+Ie)/2,Oe=Math.atan2(Ee-K,Ie-ne);for(const Le of[.38,.74])d(b,_.box,_d,xe,Le,Je,.09,.12,He,{r:[0,Oe,0]})};E(u.x1,u.z1,u.x2,u.z1),E(u.x2,u.z1,u.x2,u.z2),E(u.x1,u.z1,u.x1,u.z2);const V=u.gateX-1,$=u.gateX+1;E(u.x1,u.z2,V,u.z2),E($,u.z2,u.x2,u.z2);for(const K of[V,$])d(b,_.box,bd,K,.72,u.z2,.24,1.44,.24),d(b,_.sph,Dc,K,1.53,u.z2,.19,.13,.19,{s:!1});d(b,_.cyl,L(Ce.trunk),u.gateX+1.8,.5,u.z2+.25,.05,1,.05,{s:!1}),d(b,_.box,L(Ce.wall,{rough:.95}),u.gateX+1.8,1,u.z2+.25,.9,.5,.06,{s:!1}),d(b,_.box,L(Ce.fencePost,{rough:.95}),u.gateX+1.8,1,u.z2+.22,1,.6,.04,{s:!1}),jn.push({x1:u.x1-.1,x2:u.x1+.1,z1:u.z1,z2:u.z2}),jn.push({x1:u.x2-.1,x2:u.x2+.1,z1:u.z1,z2:u.z2}),jn.push({x1:u.x1,x2:u.x2,z1:u.z1-.1,z2:u.z1+.1}),jn.push({x1:u.x1,x2:u.gateX-1,z1:u.z2-.1,z2:u.z2+.1}),jn.push({x1:u.gateX+1,x2:u.x2,z1:u.z2-.1,z2:u.z2+.1})},Rg=()=>{for(const u of Ui)u.built&&u.id!==0&&Ag(u)},hf=new Map,Cg=u=>{if(hf.has(u.id)||u.built||u.id===0)return;const b=new it;b.position.set(u.gateX,0,u.z2+.3),s.add(b),hf.set(u.id,b),d(b,_.cyl,L(Ce.trunk),0,.6,0,.06,1.2,.06,{s:!1}),d(b,_.box,L(Ce.wall,{rough:.95}),0,1.2,0,1.1,.65,.08,{s:!1}),d(b,_.box,L(Ce.fencePost,{rough:.95}),0,1.2,-.04,1.2,.75,.04,{s:!1})};for(const u of Ui)Cg(u);Ic=()=>{Rg();for(const u of Ui){const b=hf.get(u.id);b&&(b.visible=!u.built)}},Ic();const dr=new it;dr.position.set(7.7,0,-2.15),s.add(dr),d(dr,_.box,L(14190959,{rough:.92}),0,.62,0,1.9,1.24,1.55),d(dr,_.box,L(Ce.wallTrim,{rough:.95}),0,1.34,0,2.2,.12,1.95,{r:[.16,0,0]}),d(dr,_.box,L(Ce.beam,{rough:.95}),0,.4,.79,.5,.62,.06,{s:!1}),d(dr,_.box,L(Ce.amber,{emissive:Ce.amberEmissive,ei:.55}),0,1.02,.78,.32,.26,.05,{s:!1}),d(dr,_.box,L(Ce.wall,{rough:.95}),0,1.24,.78,.36,.06,.06,{s:!1}),d(dr,_.box,L(Ce.wall,{rough:.95}),0,1.02,.8,.06,.26,.05,{s:!1});const df=L(Ce.hay,{rough:1});d(s,_.cyl,df,11.5,.5,-2.45,.5,.95,.5,{r:[Math.PI/2,0,0]}),d(s,_.cyl,L(14926202,{rough:1}),11.42,1.4,-2.45,.46,.9,.46,{r:[Math.PI/2,0,.15]});const Ms=new it;Ms.position.set(7.75,0,2.65),s.add(Ms);const Ea=L(11964776,{rough:.95});for(const u of[-.6,.6])d(Ms,_.box,L(Ce.fencePostDark,{rough:.95}),u,.18,0,.12,.36,.5);d(Ms,_.box,Ea,0,.36,0,1.55,.14,.62),d(Ms,_.box,Ea,0,.52,.28,1.55,.3,.07),d(Ms,_.box,Ea,0,.52,-.28,1.55,.3,.07),d(Ms,_.box,Ea,.76,.52,0,.07,.3,.56),d(Ms,_.box,Ea,-.76,.52,0,.07,.3,.56),d(Ms,_.box,L(Ce.beam),0,.43,0,1.42,.06,.5,{s:!1});const Hr=new it;Hr.position.set(0,.48,0),Ms.add(Hr),d(Hr,_.sph,df,-.35,.04,0,.32,.18,.24,{s:!1}),d(Hr,_.sph,df,.12,.06,.04,.36,.2,.26,{s:!1}),d(Hr,_.sph,L(14663022),.5,.04,-.03,.28,.16,.22,{s:!1});const Wn=new it;Wn.position.set(-2.6,0,-5.5),s.add(Wn);const wd=De(128,128,u=>{u.fillStyle="#c7bfb0",u.fillRect(0,0,128,128);for(let b=0;b<128;b+=20)for(let E=b%40?0:10;E<128;E+=24)u.fillStyle="rgba(126,112,96,0.2)",u.fillRect(E,b,22,18),u.strokeStyle="rgba(232,222,204,0.4)",u.lineWidth=2,u.strokeRect(E,b,22,18);for(let b=0;b<260;b++)u.fillStyle="rgba(255,248,236,"+Math.random()*.07+")",u.fillRect(Math.random()*128,Math.random()*128,2,2)},2,1),pr=De(128,128,u=>{u.fillStyle="#b08a66",u.fillRect(0,0,128,128);for(let b=0;b<128;b+=16)u.fillStyle="rgba(110,80,54,0.22)",u.fillRect(0,b,128,3);for(let b=0;b<128;b+=18)u.fillStyle="rgba(92,64,42,0.24)",u.fillRect(b,0,3,128);for(let b=0;b<120;b++)u.fillStyle="rgba(240,214,178,0.12)",u.fillRect(Math.random()*128,Math.random()*128,2,6)},2,1);d(Wn,_.cyl,L(16777215,{rough:1,map:wd}),0,.35,0,.95,.7,.95),d(Wn,_.cyl,L(Ce.stoneLight,{rough:1,map:wd}),0,.74,0,1.02,.14,1.02),d(Wn,_.cyl,L(8024424,{rough:1}),0,.45,0,.72,.75,.72,{s:!1});const Sd=d(Wn,_.cyl,L(Ce.water,{rough:.22,metal:.08,emissive:Ce.waterDeep,ei:.22}),0,.45,0,.66,.5,.66,{s:!1});d(Wn,_.box,L(16777215,{rough:.95,map:pr}),-.72,1.25,0,.14,1.2,.14,{s:!1}),d(Wn,_.box,L(16777215,{rough:.95,map:pr}),.72,1.25,0,.14,1.2,.14,{s:!1}),d(Wn,_.sph,L(Ce.fenceCap,{rough:.9}),-.72,1.87,0,.1,.07,.1,{s:!1}),d(Wn,_.sph,L(Ce.fenceCap,{rough:.9}),.72,1.87,0,.1,.07,.1,{s:!1}),d(Wn,_.box,L(Ce.trunk,{rough:.95,map:pr}),0,1.86,0,1.8,.12,.18,{s:!1}),d(Wn,_.box,L(Ce.roof,{rough:.95,map:pr}),-.55,2.02,0,1.2,.08,1.15,{s:!1,r:[0,0,.45]}),d(Wn,_.box,L(Ce.roof,{rough:.95,map:pr}),.55,2.02,0,1.2,.08,1.15,{s:!1,r:[0,0,-.45]}),d(Wn,_.box,L(Ce.roofDark,{rough:.95,map:pr}),0,2.2,0,.16,.08,1.2,{s:!1}),d(Wn,_.cyl,L(12104360,{rough:.55,metal:.35}),0,1.55,0,.04,.7,.04,{s:!1}),d(Wn,_.cyl,L(16777215,{rough:.9,map:pr}),0,1.55,0,.18,.42,.18,{s:!1,r:[0,0,Math.PI/2]}),d(Wn,_.cyl,L(12104360,{rough:.5,metal:.4}),0,1.2,0,.03,.45,.03,{s:!1}),d(Wn,_.cyl,L(16777215,{rough:.9,map:pr}),0,.95,0,.16,.18,.16,{s:!1}),d(Wn,_.cyl,L(Ce.fencePostDark,{rough:.9}),0,1.05,0,.17,.03,.17,{s:!1}),d(Wn,_.box,L(9076592),.98,.75,0,.06,.7,.16,{s:!1});const Ed=d(Wn,_.box,L(10475748,{emissive:8177624,ei:.45}),.99,.42,0,.05,.06,.12,{s:!1});jn.push({x1:-3.7,x2:-1.5,z1:-6.6,z2:-4.4});const pf=te("💧");d(s,_.box,L(Ce.dirtDark,{rough:1}),-13,.025,-3.8,2.6,.05,14,{s:!1,rec:!0}),d(s,_.box,L(Ce.dirt,{rough:1}),-13,.03,-3.8,2,.05,13.5,{s:!1,rec:!0});for(let u=-10.2;u<=2.8;u+=1.4)d(s,_.box,L(Ce.dirtLight,{rough:1}),-13,.035,u,.5,.02,.25,{s:!1});const Dn=new it;Dn.position.set(-12.9,0,-.5),Dn.rotation.y=Math.PI,s.add(Dn);const Td=L(Ce.truck,{rough:.68}),Nc=L(Ce.truckDark,{rough:.82}),Pg=L(Ce.metal,{rough:.38,metal:.3}),mf=L(Ce.truckGlass,{rough:.14,metal:.2,emissive:9421782,ei:.14});le(Dn,2.25,5.1,.026),d(Dn,_.box,L(Ce.dirtDark,{rough:.9}),0,.72,-.9,1.8,.16,2.2),d(Dn,_.box,Nc,0,1.05,-1.95,1.8,.7,.1),d(Dn,_.box,Nc,-.86,1.05,-.9,.08,.7,2.1),d(Dn,_.box,Nc,.86,1.05,-.9,.08,.7,2.1),d(Dn,_.box,Nc,0,1.05,.15,1.8,.7,.1),d(Dn,_.box,Td,0,.95,.95,1.7,1.1,1.3),d(Dn,_.box,Td,0,1.55,.75,1.62,.55,1),d(Dn,_.box,L(Ce.truckLight,{rough:.7}),0,1.84,.75,1.5,.06,.86,{s:!1}),d(Dn,_.box,mf,0,1.58,1.18,1.35,.42,.08,{s:!1}),d(Dn,_.box,mf,-.82,1.55,.72,.06,.38,.7,{s:!1}),d(Dn,_.box,mf,.82,1.55,.72,.06,.38,.7,{s:!1}),d(Dn,_.box,Pg,0,.58,1.62,1.75,.22,.12),d(Dn,_.box,L(16773296,{emissive:16770720,ei:.7}),-.6,.62,1.69,.28,.16,.05,{s:!1}),d(Dn,_.box,L(16773296,{emissive:16770720,ei:.7}),.6,.62,1.69,.28,.16,.05,{s:!1}),d(Dn,_.box,L(15235436,{emissive:14246234,ei:.4}),-.65,.78,-1.98,.25,.12,.05,{s:!1}),d(Dn,_.box,L(15235436,{emissive:14246234,ei:.4}),.65,.78,-1.98,.25,.12,.05,{s:!1});for(const u of[-1,1])for(const b of[1.05,-1.35])d(Dn,_.cyl,L(Ce.truckWheel,{rough:.9}),u*.92,.34,b,.34,.22,.34,{r:[0,0,Math.PI/2],s:!1}),d(Dn,_.cyl,L(Ce.metal,{rough:.42,metal:.35}),u*.93,.34,b,.16,.24,.16,{r:[0,0,Math.PI/2],s:!1});const gf=new it;gf.position.set(0,.82,-.85),Dn.add(gf);const xf=[],Ad=[15517830,15114876,14916240,11520394,9882032];for(let u=0;u<10;u++){const b=Math.floor(u/5),E=u%5,V=new ct(_.box,L(Ad[u%Ad.length],{rough:.9}));V.position.set(-.56+E*.28,b*.28,-.35+b*.25),V.scale.set(.24,.22,.24),V.castShadow=!0,V.visible=!1,gf.add(V),xf.push(V)}const vf=()=>{const u=Pf();for(let b=0;b<xf.length;b++)xf[b].visible=b<Math.min(10,u)},yf=te("🚚");d(s,_.cyl,L(9067062),-11.8,.7,-2.3,.06,1.4,.06,{s:!1}),d(s,_.box,L(16181192),-11.8,1.45,-2.3,1.2,.7,.08,{s:!1}),d(s,_.box,L(13208162),-11.8,1.45,-2.34,1.32,.82,.04,{s:!1});const Lg=(()=>{const u=document.createElement("canvas");u.width=256,u.height=128;const b=u.getContext("2d");b.fillStyle="#f6e7c8",b.fillRect(0,0,256,128),b.strokeStyle="#c98a62",b.lineWidth=10,b.strokeRect(8,8,240,112),b.fillStyle="#7a4a2a",b.font="bold 52px Georgia, serif",b.textAlign="center",b.textBaseline="middle",b.fillText("VENTA",128,52),b.fillStyle="#8a6a45",b.font="24px Georgia, serif",b.fillText("frutas y verduras",128,92);const E=new Qo(u);return E.colorSpace=un,E})(),Uc=new ct(_.plane,L(16777215,{map:Lg,rough:.9}));Uc.position.set(-11.76,1.45,-2.3),Uc.rotation.y=Math.PI/2,Uc.scale.set(1.15,.62,1),s.add(Uc),d(s,_.box,L(13146722,{rough:.95}),-11.4,.22,1.2,.5,.44,.5,{s:!1}),d(s,_.box,L(12093266,{rough:.95}),-11.4,.58,1.2,.42,.34,.42,{s:!1,r:[0,.2,0]}),d(s,_.box,L(13806194,{rough:.95}),-10.9,.18,1.7,.4,.36,.4,{s:!1,r:[0,-.15,0]});const os=new it;os.position.set(5.2,0,.8),os.rotation.y=-.5,s.add(os),d(os,_.box,L(10512959),0,.42,0,.9,.18,.55),d(os,_.box,L(9263669),0,.58,-.24,.9,.22,.08),d(os,_.box,L(9263669),0,.58,.24,.9,.22,.08),d(os,_.box,L(9263669),-.42,.58,0,.08,.22,.48),d(os,_.cyl,L(5916210),0,.52,.55,.04,.7,.04,{r:[Math.PI/2,0,0]}),d(os,_.cyl,L(8020800),0,.52,.88,.06,.12,.06,{r:[Math.PI/2,0,0]});for(const u of[-1,1])d(os,_.cyl,L(4143669),u*.46,.2,0,.2,.1,.2,{r:[0,0,Math.PI/2],s:!1});for(const u of[-1,1])d(os,_.cyl,L(12101770),u*.47,.2,0,.08,.12,.08,{r:[0,0,Math.PI/2],s:!1});zn.push({x:5.2,z:.8,r:.55}),jn.push({x1:-13.9,x2:-12,z1:-2.4,z2:1.4});const uo="./art/",Ig={farmer:uo+"farmer/3d_6425731ed8c348b1a37e40ff_1784360151678.glb",cow:uo+"cow/3d_785ef7a3f6864fe59fa465c7_1789083132834.glb",sheep:uo+"sheep/3d_834b965170e44da398486680_1788121692057.glb",chicken:uo+"chicken/3d_1782483095223.glb",dog:uo+"dog/3d_599da9af7cbc49bfb71a2998_1794272035206.glb",pig:uo+"pig/3d_1781346002611.glb"},Ta={farmer:{h:1.78},cow:{len:2.15,trimY:-.38},sheep:{h:1.1},chicken:{h:.78},dog:{h:.95},pig:{h:.82}},Dg=new fg,Rd=new Map,_f=u=>{let b=Rd.get(u);return b||(b=Dg.loadAsync(Ig[u]).then(E=>E.scene).catch(E=>(console.warn("[farm] no se pudo cargar",u,E),null)),Rd.set(u,b)),b},bf=(u,b)=>{if(u.traverse(Ee=>{Ee.isMesh&&(Ee.castShadow=!0,Ee.receiveShadow=!0)}),b.trimY!==void 0){const Ee=b.trimY;u.traverse(Ie=>{const He=Ie;if(!He.isMesh)return;const $e=He.geometry.getAttribute("position"),xe=He.geometry.getIndex();if(!$e||!xe)return;const Je=[];for(let Oe=0;Oe<xe.count;Oe+=3){const Le=xe.getX(Oe),Ve=xe.getX(Oe+1),st=xe.getX(Oe+2);$e.getY(Le)<Ee&&$e.getY(Ve)<Ee&&$e.getY(st)<Ee||Je.push(Le,Ve,st)}He.geometry.setIndex(Je),He.geometry.computeBoundingBox(),He.geometry.computeBoundingSphere()})}const E=new it;E.add(u),u.rotation.set(b.rotX??0,b.yaw??0,0),E.updateMatrixWorld(!0);let V=new Zn().setFromObject(E);const $=V.getSize(new z),K=b.h?b.h/$.y:b.len?b.len/$.z:b.w?b.w/$.x:1;u.scale.setScalar(K),E.updateMatrixWorld(!0),V=new Zn().setFromObject(E);const ne=V.getCenter(new z);return u.position.x-=ne.x,u.position.z-=ne.z,u.position.y-=V.min.y,Vw(E),E},Mf=(u,b)=>bf(u.clone(!0),b),Cd=(u,b)=>{const E=new hn;for(const V of Object.keys(u.attributes))E.setAttribute(V,u.getAttribute(V));return E.setIndex(b),E.computeBoundingBox(),E.computeBoundingSphere(),E},Ng=u=>{const b=Mt=>{if(Mt.isMesh)return Mt;for(const vt of Mt.children){const kt=b(vt);if(kt)return kt}return null},E=b(u);if(!E)return null;const V=E.geometry,$=V.getAttribute("position"),K=V.getIndex();if(!$||!K)return null;const ne=[[],[],[],[],[],[]];for(let Mt=0;Mt<K.count;Mt+=3){const vt=K.getX(Mt),kt=K.getX(Mt+1),$t=K.getX(Mt+2),yt=($.getX(vt)+$.getX(kt)+$.getX($t))/3,Kt=($.getY(vt)+$.getY(kt)+$.getY($t))/3;let Un=0;Kt>.335?Un=1:Math.abs(yt)>.29&&Kt>-.2&&Kt<.35?Un=yt>0?2:3:Kt<-.44&&(Un=yt>=0?4:5),ne[Un].push(vt,kt,$t)}const Ee=E.material,Ie=new it,He=new it;He.position.set(0,-.44,0),Ie.add(He);const $e=new ct(Cd(V,ne[0]),Ee);$e.position.set(0,.44,0),He.add($e);const xe=(Mt,vt,kt,$t)=>{const yt=new it;yt.position.set(vt,kt+.44,$t);const Kt=new ct(Cd(V,Mt),Ee);return Kt.position.set(-vt,-(kt+.44),-$t),yt.add(Kt),He.add(yt),yt},Je=xe(ne[1],0,.335,0),Oe=xe(ne[2],.29,.115,0),Le=xe(ne[3],-.29,.115,0),Ve=xe(ne[4],.115,-.44,0),st=xe(ne[5],-.115,-.44,0);return Oe.rotation.z=-1.2,Le.rotation.z=1.2,{root:Ie,rig:{hips:He,head:Je,armL:Oe,armR:Le,legL:Ve,legR:st}}},Ug=u=>{const b=Oe=>{if(Oe.isMesh)return Oe;for(const Le of Oe.children){const Ve=b(Le);if(Ve)return Ve}return null},E=b(u);if(!E)return null;const V=E.geometry,$=V.getAttribute("position"),K=V.getIndex();if(!$||!K)return null;const ne=[[],[],[],[],[]];for(let Oe=0;Oe<K.count;Oe+=3){const Le=K.getX(Oe),Ve=K.getX(Oe+1),st=K.getX(Oe+2),Mt=$.getY(Le),vt=$.getY(Ve),kt=$.getY(st);if(Mt<-.38&&vt<-.38&&kt<-.38)continue;const $t=($.getX(Le)+$.getX(Ve)+$.getX(st))/3,yt=(Mt+vt+kt)/3,Kt=($.getZ(Le)+$.getZ(Ve)+$.getZ(st))/3;let Un=0;yt<-.17&&Kt>.055&&Kt<.34?Un=$t<0?1:2:yt<-.2&&Kt<-.235&&Kt>-.46&&(Un=$t<0?3:4),ne[Un].push(Le,Ve,st)}const Ee=[],Ie=Oe=>{const Le=new hn;for(const Ve of Object.keys(V.attributes))Le.setAttribute(Ve,V.getAttribute(Ve));return Le.setIndex(Oe),Le.computeBoundingBox(),Le.computeBoundingSphere(),Ee.push(Le),Le},He=E.material,$e=new it;$e.add(new ct(Ie(ne[0]),He));const xe=[],Je=new z;for(let Oe=1;Oe<=4;Oe++){const Le=new Zn;for(const vt of ne[Oe])Le.expandByPoint(Je.fromBufferAttribute($,vt));const Ve=Le.getCenter(new z),st=new it;st.position.set(Ve.x,-.11,Ve.z);const Mt=new ct(Ie(ne[Oe]),He);Mt.position.set(-st.position.x,-st.position.y,-st.position.z),st.add(Mt),$e.add(st),xe.push(st)}return{root:$e,legs:xe,geos:Ee}},kc=u=>{_f(u.kind).then(b=>{if(!b||_o||!xn.includes(u)||!u.group.parent)return;let E=null;if(u.kind==="cow"){const V=Ug(b);V&&(E=bf(V.root,{len:Ta.cow.len}),u.legs=V.legs,u.owned=V.geos)}E||(E=Mf(b,Ta[u.kind]));for(const V of u.group.children)V.visible=!1;u.group.add(E),u.glb=E})},xn=[],Pd=u=>{if(u.group.removeFromParent(),u.bubble&&(u.bubble.remove(),u.bubble=null),u.owned){for(const b of u.owned)b.dispose();u.owned=null}u.glb=null,u.legs=null},Fc=(u,b,E,V,$=0,K=!1,ne=1,Ee=mt(20,40))=>{const Ie=new it,He=L(Ce.chicken),$e=L(Ce.cream),xe=L(Ce.coral),Je=L(15118430),Oe=L(Ce.charcoal);le(Ie,.48,.52),d(Ie,_.sph,He,0,.3,0,.2,.2,.26);for(const st of[-1,1])d(Ie,_.sph,$e,st*.17,.31,-.02,.07,.11,.14,{s:!1});for(let st=0;st<3;st++)d(Ie,_.cone,st===1?$e:He,(st-1)*.06,.46,-.22,.06,.24,.06,{s:!1,r:[-.6+st*.1,0,(st-1)*.35]});const Le=new it;Le.position.set(0,.46,.15),Ie.add(Le),d(Le,_.sph,He,0,.06,.04,.13,.13,.13),d(Le,_.sph,xe,0,.19,.02,.055,.07,.09,{s:!1}),d(Le,_.sph,xe,0,-.04,.1,.035,.055,.035,{s:!1}),d(Le,_.cone,Je,0,.04,.19,.045,.11,.045,{s:!1,r:[Math.PI/2,0,0]});for(const st of[-1,1])d(Le,_.sph,Oe,st*.085,.09,.085,.024,.024,.024,{s:!1});for(const st of[-1,1])d(Ie,_.cyl,Je,st*.07,.08,.02,.018,.16,.018,{s:!1});Ie.position.set(u,0,b),s.add(Ie);const Ve={kind:"chicken",group:Ie,glb:null,legs:null,gait:0,head:Le,tail:null,fluff:null,x:u,z:b,yaw:mt(0,zi),tx:u,tz:b,hasTarget:!1,wait:mt(.4,1.8),phase:mt(0,5),speed:1.15,timer:E,slot:V,eat:0,bubble:null,penId:$,baby:K,grow:ne,breedCd:Ee};return xn.push(Ve),kc(Ve),Ve},wf=(u,b,E,V,$=0,K=!1,ne=1,Ee=mt(25,45))=>{const Ie=new it,He=L(Ce.wool,{rough:1,flat:!0}),$e=L(5917506),xe=L(15519936,{rough:1}),Je=L(Ce.charcoal);le(Ie,.82,1.02),d(Ie,_.sph,xe,0,.5,0,.24,.2,.3,{s:!1});const Oe=new it;Ie.add(Oe),d(Oe,_.puff,He,0,.55,0,.34,.3,.42),d(Oe,_.puff,He,.2,.58,.1,.2,.2,.24,{s:!1}),d(Oe,_.puff,He,-.2,.58,.08,.2,.2,.24,{s:!1}),d(Oe,_.puff,He,.16,.6,-.2,.2,.2,.22,{s:!1}),d(Oe,_.puff,He,-.16,.62,-.2,.2,.2,.22,{s:!1}),d(Oe,_.puff,He,0,.78,-.02,.22,.18,.26,{s:!1});const Le=new it;Le.position.set(0,.64,.38),Ie.add(Le),d(Le,_.sph,$e,0,0,.05,.15,.16,.17),d(Le,_.puff,He,0,.14,0,.11,.09,.11,{s:!1});for(const st of[-1,1])d(Le,_.sph,$e,st*.16,.03,0,.07,.04,.05,{s:!1,r:[0,0,st*.5]}),d(Le,_.sph,L(16777215),st*.07,.04,.2,.028,.032,.02,{s:!1}),d(Le,_.sph,Je,st*.07,.04,.215,.016,.02,.012,{s:!1});for(const st of[-1,1])for(const Mt of[-1,1])d(Ie,_.cyl,$e,st*.15,.15,Mt*.2,.055,.3,.055,{s:!1});Ie.position.set(u,0,b),s.add(Ie);const Ve={kind:"sheep",group:Ie,glb:null,legs:null,gait:0,head:Le,tail:null,fluff:Oe,x:u,z:b,yaw:mt(0,zi),tx:u,tz:b,hasTarget:!1,wait:mt(.6,2),phase:mt(0,5),speed:.85,timer:E,slot:V,eat:0,bubble:te("🧶"),penId:$,baby:K,grow:ne,breedCd:Ee};return xn.push(Ve),kc(Ve),Ve},Ld=(u,b,E,V,$=0,K=!1,ne=1,Ee=mt(30,55))=>{const Ie=new it,He=L(Ce.wool),$e=L(6049865),xe=L(15579314),Je=L(15392708),Oe=L(Ce.charcoal);le(Ie,1.18,1.56),d(Ie,_.sph,He,0,.84,0,.42,.36,.62),d(Ie,_.sph,$e,.34,.98,.12,.1,.2,.26,{s:!1}),d(Ie,_.sph,$e,-.36,.78,-.18,.08,.2,.24,{s:!1}),d(Ie,_.sph,$e,.1,1.17,-.22,.2,.06,.26,{s:!1});for(const Mt of[-1,1])for(const vt of[-1,1])d(Ie,_.cyl,He,Mt*.24,.26,vt*.4,.09,.52,.09),d(Ie,_.cyl,$e,Mt*.24,.055,vt*.4,.095,.11,.095,{s:!1});const Le=new it;Le.position.set(0,1.02,.56),Ie.add(Le),d(Le,_.box,He,0,.12,.14,.32,.3,.34),d(Le,_.box,xe,0,0,.36,.3,.19,.18);for(const Mt of[-1,1])d(Le,_.sph,Oe,Mt*.068,.03,.455,.024,.03,.02,{s:!1}),d(Le,_.sph,Oe,Mt*.13,.18,.31,.03,.035,.03,{s:!1}),d(Le,_.sph,He,Mt*.2,.22,.08,.12,.05,.08,{s:!1,r:[0,0,Mt*.35]}),d(Le,_.cone,Je,Mt*.1,.33,.1,.045,.16,.045,{s:!1,r:[0,0,-Mt*.35]});const Ve=new it;Ve.position.set(0,.9,-.58),Ie.add(Ve),d(Ve,_.cyl,He,0,-.22,0,.03,.46,.03,{s:!1}),d(Ve,_.sph,$e,0,-.46,0,.06,.09,.06,{s:!1}),Ie.position.set(u,0,b),s.add(Ie);const st={kind:"cow",group:Ie,glb:null,legs:null,gait:0,head:Le,tail:Ve,fluff:null,x:u,z:b,yaw:mt(0,zi),tx:u,tz:b,hasTarget:!1,wait:mt(.5,1.8),phase:mt(0,5),speed:.85,timer:E,slot:V,eat:0,bubble:te("🥛"),penId:$,baby:K,grow:ne,breedCd:Ee};return xn.push(st),kc(st),st},Id=(u,b,E,V,$=0,K=!1,ne=1,Ee=mt(25,45))=>{const Ie=new it,He=L(Ce.pig),$e=L(Ce.pigDark),xe=L(Ce.charcoal);le(Ie,.72,.92),d(Ie,_.sph,He,0,.42,0,.3,.28,.44);for(const Le of[-1,1])for(const Ve of[-1,1])d(Ie,_.cyl,$e,Le*.16,.12,Ve*.26,.07,.24,.07,{s:!1});const Je=new it;Je.position.set(0,.5,.34),Ie.add(Je),d(Je,_.sph,He,0,0,.05,.2,.19,.2),d(Je,_.cyl,$e,0,-.03,.22,.11,.08,.11,{r:[Math.PI/2,0,0],s:!1});for(const Le of[-1,1])d(Je,_.cone,He,Le*.12,.17,.02,.06,.12,.05,{s:!1,r:[0,0,Le*-.35]}),d(Je,_.sph,xe,Le*.085,.07,.16,.024,.028,.02,{s:!1});Ie.position.set(u,0,b),s.add(Ie);const Oe={kind:"pig",group:Ie,glb:null,legs:null,gait:0,head:Je,tail:null,fluff:null,x:u,z:b,yaw:mt(0,zi),tx:u,tz:b,hasTarget:!1,wait:mt(.5,1.8),phase:mt(0,5),speed:.62,timer:E,slot:V,eat:0,bubble:te("🍄"),penId:$,baby:K,grow:ne,breedCd:Ee};return xn.push(Oe),kc(Oe),Oe},Sf=(u,b,E,V,$=0,K=!1,ne=1)=>{const Ee=xn.length;return(u==="chicken"?Fc:u==="sheep"?wf:u==="cow"?Ld:Id)(b,E,V,Ee,$,K,ne)},kg=(u,b)=>{const E=qs(b),V=on(E.gateX+mt(-1.2,1.2),E.x1+.9,E.x2-.9),$=on((E.z1+E.z2)/2+mt(-.8,.8),E.z1+.9,E.z2-.9),K=Sf(u,V,$,999,b,!0,.15);return rn(new z(V,1.6,$),u==="cow"?"🐄 ¡Nació un ternero!":u==="sheep"?"🐑 ¡Nació un corderito!":u==="pig"?"🐷 ¡Nació un lechón!":"🐣 ¡Nació un pollito!","#ffe36e",20),$n(new z(V,.8,$),[16773288,16758741,16777215],10,2.6),Lt.ready(),qn(),K};Fc(8.45,1.55,3,0),Fc(10.2,2.05,6.5,1),Fc(11.8,-.85,10,2),wf(9.1,.55,5,3),wf(11.35,1,13,4),Ld(10.55,-.55,6,5),Id(9.4,2.35,8,6);const Fg=(u,b,E)=>{const V=qs(u);return!(!V.built||b<V.x1+.7||b>V.x2-.7||E<V.z1+.7||E>V.z2-.7||u===0&&(b<9.05&&E<-1.05||b>10.65&&E<-1.75||b<8.8&&E>2))},Dd=(u,b,E,V,$)=>{const K=b-u.x,ne=E-u.z,Ee=Math.hypot(K,ne);if(Ee<=.06)return!1;const Ie=Math.min(Ee,V*$);return u.x+=K/Ee*Ie,u.z+=ne/Ee*Ie,u.yaw=Vo(u.yaw,Math.atan2(K,ne),1-Math.exp(-7*$)),u.phase+=$*V*4.4,!0},ws=new it;s.add(ws);const Nd=L(Ce.skin),Ud=L(Ce.shirt),Ef=L(Ce.overalls),kd=L(Ce.hat),zg=L(Ce.boot),Tf=L(Ce.charcoal);le(ws,.78,.74);const zc=[],Aa=[];for(const u of[-1,1]){const b=new it;b.position.set(u*.115,.52,0),ws.add(b),d(b,_.box,Ef,0,-.2,0,.17,.4,.19),d(b,_.box,zg,0,-.44,.035,.19,.15,.27,{s:!1}),zc.push(b)}const Ss=new it;ws.add(Ss),d(Ss,_.box,Ef,0,.76,0,.5,.46,.34),d(Ss,_.box,Ud,0,.98,0,.54,.2,.36),d(Ss,_.box,Ef,0,.92,.18,.28,.24,.03,{s:!1});for(const u of[-1,1])d(Ss,_.sph,L(16767050,{rough:.5}),u*.09,.97,.2,.03,.03,.02,{s:!1});for(const u of[-1,1]){const b=new it;b.position.set(u*.34,.97,0),Ss.add(b),d(b,_.box,Ud,0,-.13,0,.15,.3,.17),d(b,_.sph,Nd,0,-.34,0,.085,.085,.085,{s:!1}),Aa.push(b)}const Es=new it;Es.position.set(0,1.13,0),Ss.add(Es),d(Es,_.sph,Nd,0,.12,0,.23,.23,.22);for(const u of[-1,1])d(Es,_.sph,Tf,u*.082,.15,.195,.03,.036,.02,{s:!1}),d(Es,_.sph,L(16095898),u*.14,.08,.172,.048,.036,.03,{s:!1});d(Es,_.sph,L(15774084),0,.09,.225,.038,.034,.03,{s:!1}),d(Es,_.cyl,kd,0,.28,0,.43,.045,.43),d(Es,_.cyl,kd,0,.4,0,.21,.21,.21),d(Es,_.cyl,L(14240573),0,.325,0,.222,.06,.222,{s:!1}),ws.position.set(-3.25,0,3.85),ws.rotation.y=.85;let mr=null,Af=null;_f("farmer").then(u=>{if(!u||_o)return;const b=Ng(u),E=b?bf(b.root,Ta.farmer):Mf(u,Ta.farmer);for(const V of zc)V.visible=!1;Ss.visible=!1,ws.add(E),mr=E,b&&(Af=b.rig)});const Gi=new it;s.add(Gi);const Oc=L(13211490),Fd=L(15719616),Og=L(5915702);le(Gi,.46,.68),d(Gi,_.sph,Oc,0,.38,0,.2,.19,.32),d(Gi,_.sph,Fd,0,.36,.2,.15,.15,.16,{s:!1});for(const u of[-1,1])for(const b of[-1,1])d(Gi,_.box,Oc,u*.11,.1,b*.2,.075,.2,.075,{s:!1});const gr=new it;gr.position.set(0,.56,.26),Gi.add(gr),d(gr,_.sph,Oc,0,0,0,.16,.15,.15),d(gr,_.sph,Fd,0,-.035,.14,.085,.07,.11,{s:!1}),d(gr,_.sph,Tf,0,-.02,.24,.035,.03,.03,{s:!1});for(const u of[-1,1])d(gr,_.box,Og,u*.13,.09,-.03,.07,.17,.06,{r:[0,0,u*.3],s:!1}),d(gr,_.sph,Tf,u*.07,.05,.13,.024,.028,.02,{s:!1});const Bc=new it;Bc.position.set(0,.45,-.3),Gi.add(Bc),d(Bc,_.box,Oc,0,.12,-.08,.06,.06,.26,{r:[-.7,0,0],s:!1});const Nt={x:-4.7,z:-1.5,yaw:.4,phase:0,happy:0};Gi.position.set(Nt.x,0,Nt.z);let Hc=null;_f("dog").then(u=>{if(!u||_o)return;const b=Mf(u,Ta.dog);for(const E of Gi.children)E.name!=="blobShadow"&&(E.visible=!1);Gi.add(b),Hc=b});const zd=[],Od=[16767050,16777215,16224179,9425919,16757611];for(let u=0;u<5;u++){const b=new it,E=L(Od[u],{rough:.6,emissive:Od[u],ei:.2}),V=d(b,_.quad,E,-.1,0,0,.22,1,.16,{s:!1}),$=d(b,_.quad,E,.1,0,0,.22,1,.16,{s:!1});s.add(b),zd.push({g:b,w1:V,w2:$,cx:mt(-1.5,4),cz:mt(0,5.2),r:mt(1.2,3),sp:mt(.4,.8),ph:mt(0,6)})}const Rf=520,Bd=15,Ts=new Float32Array(Rf*6);{const u=Ll(99);for(let b=0;b<Rf;b++){const E=u()*34-15,V=u()*27-12,$=u()*Bd;Ts[b*6]=E,Ts[b*6+1]=$,Ts[b*6+2]=V,Ts[b*6+3]=E+.06,Ts[b*6+4]=$-.45,Ts[b*6+5]=V}}const Hd=new hn,Cf=new Sn(Ts,3);Cf.setUsage(ix),Hd.setAttribute("position",Cf);const Vd=new Jl({color:13625855,transparent:!0,opacity:0,depthWrite:!1}),ho=new Zh(Hd,Vd);ho.frustumCulled=!1,ho.visible=!1,s.add(ho);const Gd=[];for(let u=0;u<14;u++){const b=new ct(new ao(.05,6,6),new Pn({color:16774554,transparent:!0,opacity:0}));b.position.set(-6+Math.random()*16,.6+Math.random()*1.6,-4+Math.random()*10),s.add(b),Gd.push({m:b,base:b.position.clone(),phase:Math.random()*Math.PI*2,sp:.6+Math.random()*.8})}let cn=30,Ys=0,js=!1,Ra=!0,po=0,As=!0,Ri=0,mo=0,Wd=!1,Xd=!1;const ii=[],Ca=[],go=2,xo=60;let Pa=0,Vc=0,vo=0,qd=-1;const Nn={wheat:0,carrot:0,berry:0,fish:0,pumpkin:0,melon:0,egg:0,milk:0,wool:0,truffle:0},ui={wheat:0,carrot:0,berry:0,pumpkin:0,melon:0,egg:0,milk:0,wool:0,truffle:0,fish:0},Yd={wheat:6,carrot:14,berry:24,pumpkin:30,melon:35,egg:6,milk:14,wool:18,truffle:12,fish:8},Gc={wheat:{name:"Trigo",icon:"🌾",key:"1"},carrot:{name:"Zanahoria",icon:"🥕",key:"2"},berry:{name:"Fresa",icon:"🍓",key:"3"},pumpkin:{name:"Calabaza",icon:"🎃",key:"4"},melon:{name:"Melón",icon:"🍈",key:"5"},egg:{name:"Huevo",icon:"🥚",key:"6"},milk:{name:"Leche",icon:"🥛",key:"7"},wool:{name:"Lana",icon:"🧶",key:"8"},truffle:{name:"Trufa",icon:"🍄",key:"9"},fish:{name:"Pescado",icon:"🐟",key:"0"}},Pf=()=>Object.keys(ui).reduce((u,b)=>u+ui[b],0),jd=()=>Object.keys(ui).reduce((u,b)=>u+ui[b]*Yd[b],0),$d=()=>{const u=Object.keys(Gc),b=u[Math.floor(Math.random()*u.length)],E=3+Math.floor(Math.random()*4),V=E*Yd[b]+10+Math.floor(Math.random()*15);Xn={id:b,need:E,done:0,reward:V},Lf()},Lf=()=>{if(!Xn){D.style.display="none";return}const u=Gc[Xn.id];D.style.display="",D.innerHTML=`<span class="g-ico">📦</span><span><b>Pedido</b> · ${u.icon} ${Xn.done}/${Xn.need} · premio <b>+${Xn.reward} 🪙</b></span>`},Bg=()=>{Xn&&(Xn.done>=Xn.need?(Ks(Xn.reward),rn(new z(-12.4,2.6,-.5),`Pedido +${Xn.reward} 🪙`,"#9df58a",24),Ut(`Pedido completado: +${Xn.reward} 🪙`,2.2),$d(),qn()):Lf())},Yt={state:"idle",t:0,x:13.2,z:8.4};let vn=1,La=1,Wc=0,Rs=0,Wi=0,Hn=24,bn=10,Ia=8,as="auto",Xn=null;const cs={well:!1,can:!1,boots:!1};let Xc=0,$s=0,Da=0,jt=0,Na="",Cs=null;const Qn={planted:0,harvests:0,animalGoods:0,golden:0,fish:0,pets:0,sales:0},Me={x:-3.25,z:3.85,yaw:.85,pitch:0,phase:0,move:0,act:0},Ps={x:Me.x,z:Me.z},gi=[],xr=[],qc=[],If=26,Hg=22,Vg=18,Kd=26;let Ci=null,Ls=null;const Gg=u=>{if(!Ls)try{const b=u.createBuffer(1,Math.floor(u.sampleRate*2),u.sampleRate),E=b.getChannelData(0);for(let Ee=0;Ee<E.length;Ee++)E[Ee]=Math.random()*2-1;const V=u.createBufferSource();V.buffer=b,V.loop=!0;const $=u.createBiquadFilter();$.type="highpass",$.frequency.value=380;const K=u.createBiquadFilter();K.type="lowpass",K.frequency.value=1900;const ne=u.createGain();ne.gain.value=0,V.connect($).connect(K).connect(ne).connect(u.destination),V.start(),Ls={src:V,gain:ne}}catch{Ls=null}},yo=()=>{if(!Ci)try{const u=window.AudioContext??window.webkitAudioContext;u&&(Ci=new u)}catch{Ci=null}return Ci&&Ci.state==="suspended"&&Ci.resume().catch(()=>{}),Ci&&Gg(Ci),Ci},an=(u,b=.12,E="sine",V=.07,$=0,K=0)=>{const ne=Ci;if(!ne)return;const Ee=ne.currentTime+K,Ie=ne.createOscillator(),He=ne.createGain();Ie.type=E,Ie.frequency.setValueAtTime(u,Ee),$&&Ie.frequency.exponentialRampToValueAtTime(Math.max(30,u+$),Ee+b),He.gain.setValueAtTime(1e-4,Ee),He.gain.exponentialRampToValueAtTime(V,Ee+.012),He.gain.exponentialRampToValueAtTime(1e-4,Ee+b),Ie.connect(He).connect(ne.destination),Ie.start(Ee),Ie.stop(Ee+b+.03)},Is=(u=.12,b=.05,E=0)=>{const V=Ci;if(!V)return;const $=V.currentTime+E,K=Math.max(1,Math.floor(V.sampleRate*u)),ne=V.createBuffer(1,K,V.sampleRate),Ee=ne.getChannelData(0);for(let $e=0;$e<K;$e++)Ee[$e]=(Math.random()*2-1)*(1-$e/K);const Ie=V.createBufferSource();Ie.buffer=ne;const He=V.createGain();He.gain.value=b,Ie.connect(He).connect(V.destination),Ie.start($)},Lt={plant:()=>{Is(.08,.05),an(300,.1,"triangle",.08,160)},harvest:(u=!1)=>{an(660,.09,"triangle",.07),an(880,.09,"triangle",.07,0,.07),an(u?1320:1100,.16,"triangle",.075,0,.14),u&&an(1760,.22,"sine",.06,0,.24)},egg:()=>{an(520,.08,"sine",.07,220)},coin:()=>{an(988,.08,"triangle",.06),an(1319,.14,"triangle",.06,0,.07)},milk:()=>{an(300,.12,"triangle",.08,180),an(520,.1,"triangle",.06,0,.09)},shear:()=>{Is(.14,.06),Is(.09,.045,.1),an(620,.1,"triangle",.06,120,.16)},feed:()=>{Is(.07,.06),Is(.07,.05,.1),Is(.07,.055,.2),an(700,.12,"sine",.05,0,.26)},water:()=>{Is(.16,.05),an(620,.1,"sine",.05,260,.03),an(880,.14,"sine",.04,320,.11)},cast:()=>{Is(.09,.04),an(420,.12,"sine",.05,240)},bite:()=>{an(880,.08,"triangle",.07),an(1180,.1,"triangle",.07,0,.09)},catch:()=>{[660,880,1320].forEach((u,b)=>an(u,.14,"triangle",.07,0,b*.08))},pet:()=>{an(720,.09,"sine",.05,180),an(980,.12,"sine",.05,140,.09)},upgrade:()=>{[523,659,784,1047,1319].forEach((u,b)=>{an(u,.22,"triangle",.08,0,b*.09),an(u*2,.18,"sine",.03,0,b*.09)})},goal:()=>{[784,988,1175].forEach((u,b)=>an(u,.16,"sine",.06,0,b*.07))},error:()=>{an(180,.1,"square",.035,-40)},ready:()=>{an(880,.08,"sine",.035)}},xi={bird:2.5,cricket:1.2,moo:7,cluck:4,wave:2.5},Wg=(u,b)=>{const E=Ci;if(!E||!Ls)return;const V=As&&E.state==="running"&&!document.hidden;if(Ls.gain.gain.setTargetAtTime(V&&p?.075:0,E.currentTime,.45),!V||js)return;const $=b>.38,K=b<.22;if(xi.bird-=u,xi.bird<=0&&(xi.bird=mt(2.4,6.8),$&&!p)){const ne=mt(2200,3300),Ee=2+Math.floor(Math.random()*3);for(let Ie=0;Ie<Ee;Ie++)an(ne+mt(-180,260),mt(.05,.09),"sine",mt(.009,.018),mt(420,950),Ie*mt(.09,.15))}if(xi.cricket-=u,xi.cricket<=0&&(xi.cricket=mt(1.1,3),K&&!p)){const ne=mt(3900,4500),Ee=3+Math.floor(Math.random()*3);for(let Ie=0;Ie<Ee;Ie++)an(ne,.032,"sine",.007,0,Ie*.075)}if(xi.moo-=u,xi.moo<=0&&(xi.moo=mt(10,22),!p)){const ne=xn.find(Ee=>Ee.kind==="cow"&&Math.hypot(Ee.x-Me.x,Ee.z-Me.z)<12);if(ne){const Ee=on(1-Math.hypot(ne.x-Me.x,ne.z-Me.z)/14,.2,1)*.03;an(150,.17,"triangle",Ee,26),an(134,.62,"triangle",Ee*1.15,-50,.14)}}if(xi.cluck-=u,xi.cluck<=0&&(xi.cluck=mt(4,9),!p)){const ne=xn.find(Ee=>Ee.kind==="chicken"&&Math.hypot(Ee.x-Me.x,Ee.z-Me.z)<8);if(ne){const Ee=on(1-Math.hypot(ne.x-Me.x,ne.z-Me.z)/10,.25,1)*.022;an(780,.055,"triangle",Ee,150),an(650,.07,"triangle",Ee,-50,.1),Math.random()<.6&&an(730,.055,"triangle",Ee,140,.24)}}if(xi.wave-=u,xi.wave<=0){xi.wave=mt(2.6,5.4);const ne=Math.hypot(Me.x-13.8,Me.z-8.8);if(ne<10.5&&!p){const Ee=on(1-ne/11.5,.2,1)*.03;Is(.9,Ee),Is(.65,Ee*.55,.32)}}};o("keydown",()=>{yo()}),o("pointerdown",()=>{yo()}),o("pointerdown",()=>{Pt&&document.pointerLockElement!==t&&t.requestPointerLock?.()}),o("mousemove",u=>{Pt&&document.pointerLockElement===t&&(Me.yaw-=u.movementX*.0032,Me.pitch=on(Me.pitch-u.movementY*.0026,-1.2,1.2))});let Df=0;const Nf=()=>{Ra&&(Ra=!1,ce.classList.add("hide"),yo(),window.clearTimeout(Df),Df=window.setTimeout(()=>{ce.isConnected&&(ce.style.display="none")},480))};de.addEventListener("click",u=>{u.preventDefault(),u.stopPropagation(),Nf()}),ce.addEventListener("pointerdown",u=>{de.contains(u.target)||Nf()}),o("keydown",u=>{Ra&&(u.code==="Enter"||u.code==="Space"||u.code==="KeyE")&&(u.preventDefault(),Nf())});let _o=!1;const Zd=()=>{if(_o)return;_o=!0,window.clearTimeout(Df);for(const b of xr)b.el.remove();xr.length=0;for(const b of xn)Pd(b);if(xn.length=0,fp(),Ls){try{Ls.src.stop()}catch{}try{Ls.src.disconnect(),Ls.gain.disconnect()}catch{}Ls=null}const u=Ci;if(Ci=null,u)try{u.close().catch(()=>{})}catch{}ke.dispose(),s.background=Re,s.fog=_e,document.pointerLockElement===t&&document.exitPointerLock?.()};a.addEventListener("abort",Zd);const Ut=(u,b=1.9)=>{j.textContent=u,Xc=b,j.style.opacity="1"},rn=(u,b,E="#ffffff",V=20,$=1.1)=>{xr.length>34&&xr.shift().el.remove();const K=document.createElement("div");K.className="farm-float",K.textContent=b,K.style.color=E,K.style.fontSize=V+"px",n.appendChild(K),xr.push({el:K,pos:u.clone(),life:$,max:$,vel:1.15})},$n=(u,b,E=8,V=3)=>{for(let $=0;$<E;$++){let K=qc.find(Ie=>Ie.life<=0);if(!K){if(qc.length>=96)break;const Ie=new ct(_.box,k(b[0]));Ie.castShadow=!1,s.add(Ie),K={mesh:Ie,v:new z,spin:new z,life:0,max:1},qc.push(K)}K.mesh.visible=!0,K.mesh.material=k(b[$%b.length]),K.mesh.position.set(u.x+mt(-.15,.15),u.y+mt(-.1,.15),u.z+mt(-.15,.15));const ne=mt(0,zi),Ee=mt(.4,1)*V;K.v.set(Math.cos(ne)*Ee*.7,mt(.6,1.3)*V,Math.sin(ne)*Ee*.7),K.spin.set(mt(-8,8),mt(-8,8),mt(-8,8)),K.max=K.life=mt(.55,.95),K.mesh.scale.setScalar(mt(.06,.11))}},Uf=()=>vn===1?150:vn===2?320:0,bo=[{text:"Planta tu primer cultivo",done:()=>Qn.planted>=1},{text:"Cosecha 3 cultivos",done:()=>Qn.harvests>=3},{text:"Vende una carga en la camioneta",done:()=>Qn.sales>=1},{text:"Recoge 3 productos de tus animales",done:()=>Qn.animalGoods>=3},{text:"Ahorra 150 🪙 y mejora tu casa",done:()=>vn>=2},{text:"Ahorra 320 🪙 y amplía la granja",done:()=>vn>=3}],Jd=()=>{Da=1,N.innerHTML=$s<bo.length?`<span class="g-ico">${l}</span><span><b>Tu tarea</b> · ${bo[$s].text}</span>`:'<span class="g-ico">🌟</span><span><b>¡Granja de ensueño!</b> · Sigue cultivando</span>'},Qd=()=>{const u=Math.floor(h/1440)+1,b=Math.floor(h%1440),E=String(Math.floor(b/60)).padStart(2,"0"),V=String(b%60).padStart(2,"0"),$=p?"🌧️":b>=360&&b<1140?"🌤️":"🌙";y.textContent=`${$} Día ${u} · ${E}:${V}`},Ds=()=>{R.innerHTML=`<span>🌾<b>${Nn.wheat}</b></span><span>🥕<b>${Nn.carrot}</b></span><span>🍓<b>${Nn.berry}</b></span><span>🎃<b>${Nn.pumpkin}</b></span><span>🍈<b>${Nn.melon}</b></span><span>🥚<b>${Nn.egg}</b></span><span>🥛<b>${Nn.milk}</b></span><span>🧶<b>${Nn.wool}</b></span><span>🍄<b>${Nn.truffle}</b></span><span>🐟<b>${Nn.fish}</b></span>`},Yc=()=>{ee.forEach((u,b)=>{u.classList.toggle("sel",b===Ys),u.classList.toggle("off",cn<Ar[b].cost)})},Xg=()=>{Hn=cs.well?40:24,Ia=(cs.well?16:8)+(cs.can?4:0),bn=Math.min(bn,Hn)},qg=u=>{if(cs[u]){Ut("Ya tienes esa mejora",1.1);return}const b=u==="well"?120:u==="can"?90:80;if(cn<b){Lt.error(),Rs=.4,Ut(`Te faltan ${b-cn} 🪙`,1.4);return}Ks(-b),cs[u]=!0,Xg(),tp(),Ua(),Lt.coin(),qn(),Ut(u==="well"?"Pozo mejorado: más agua":u==="can"?"Regadera mejorada: riega más rápido":"Botas: te mueves más rápido",1.8)},kf=[],Yg=u=>{as=u,kf.forEach((b,E)=>b.classList.toggle("sel",["auto","harvest","water","animals"][E]===u)),Ut("Modo empleados: "+(u==="auto"?"auto":u==="harvest"?"cosechar":u==="water"?"regar":"animales"),1),qn()};["Auto","Cosecha","Riego","Animales"].forEach((u,b)=>{const E=document.createElement("button");E.textContent=u,E.onclick=()=>Yg(["auto","harvest","water","animals"][b]),U.appendChild(E),kf.push(E)});const ep=[],jc=[{key:"well",label:"Pozo+ (120)"},{key:"can",label:"Regadera+ (90)"},{key:"boots",label:"Botas (80)"}];jc.forEach(u=>{const b=document.createElement("button");b.textContent=u.label,b.onclick=()=>qg(u.key),B.appendChild(b),ep.push(b)});function tp(){ep.forEach((u,b)=>{const E=cs[jc[b].key];u.classList.toggle("on",!!E),u.textContent=E?jc[b].label.replace(/s*(.+)/," ✓"):jc[b].label}),kf.forEach((u,b)=>u.classList.toggle("sel",["auto","harvest","water","animals"][b]===as))}const jg=[[-3.25,3.85,"#c96a4b"],[-10.5,-.55,"#66a8d8"],[11.6,-.2,"#8a6a4a"],[-14.6,-.2,"#8d6a52"]],$g=()=>{const u=W.width,b=W.height,E=u/36,V=b/24;q.clearRect(0,0,u,b),q.fillStyle="#dff3c8",q.fillRect(0,0,u,b),q.fillStyle="#c7dba2",q.fillRect(0,b*.45,u,b*.55),q.strokeStyle="#d7c39a",q.lineWidth=6,q.beginPath(),q.moveTo(u*.45,0),q.lineTo(u*.45,b*.55),q.lineTo(u*.15,b*.78),q.lineTo(u*.15,b),q.stroke();for(const $ of Tn){const K=($.x+18)*E,ne=($.z+12)*V;q.fillStyle=$.state==="ready"?"#f2c24f":$.state==="growing"?"#7ecb63":"#b98a5a",q.fillRect(K-2,ne-2,4,4)}for(const[$,K,ne]of jg){const Ee=($+18)*E,Ie=(K+12)*V;q.fillStyle=ne,q.fillRect(Ee-3,Ie-3,6,6)}{const $=(Me.x+18)*E,K=(Me.z+12)*V;q.fillStyle="#ff4f6a",q.beginPath(),q.arc($,K,3,0,Math.PI*2),q.fill(),q.strokeStyle="#fff",q.lineWidth=1,q.stroke()}q.fillStyle="#3f7ad6";for(const $ of ii){const K=($.x+18)*E,ne=($.z+12)*V;q.fillRect(K-2,ne-2,3,3)}{const $=5.6*E,K=(-.5+12)*V;q.fillStyle="#4d79ff",q.fillRect($-3,K-2,6,4)}},Ua=()=>{I.textContent=js?"▶️":"⏸️",I.title=js?"Reanudar (P)":"Pausar (P)",P.textContent=`⏩ ${$a[po]}x`,P.classList.toggle("off",$a[po]===1),A.textContent=As?"🎵":"🔇",A.classList.toggle("off",!As),A.title=As?"Sonido ambiente: activado (M)":"Sonido ambiente: silenciado (M)",oe.style.display=js?"block":"none"},np=u=>{js!==u&&(js=u,Ua())},ip=()=>{po=(po+1)%$a.length,Ua(),Ut(`Velocidad del tiempo: ${$a[po]}x ⏩`,1.2),Lt.ready()},sp=()=>{As=!As,Ua(),Ut(As?"Sonido ambiente activado 🎵":"Sonido ambiente silenciado 🔇",1.3),As&&yo()},qn=()=>{(mo>2||mo<=0)&&(mo=2)},Ks=u=>{cn+=u,Wc=1,u<0&&(Rs=.35),M.textContent=String(cn),Yc(),qn()},rp=()=>{rf.group.visible=vn===1,Br.visible=vn===1,Ai.visible=vn>=2,ss.visible=vn>=3;const u=vn>=3?ba:co;lo.front.material=u,lo.back.material=u,x.textContent=vn===1?"🛖 Choza · nivel 1":`🏡 Casa · nivel ${vn}`},Kg=u=>{const b=Ar[Ys];if(cn<b.cost){Lt.error(),Rs=.5,Ut(`Te faltan ${b.cost-cn} 🪙 para sembrar ${b.name.toLowerCase()}`);return}Ks(-b.cost),u.state="growing",u.watered=!1,u.waterDrop.visible=!1,u.crop=b,u.stage=0,u.t=0,uf(u,0),Qn.planted++,rn(new z(u.x,1,u.z),`${b.icon} ${b.name}`,"#fff8e8",15),$n(new z(u.x,.3,u.z),[10119743,8146477,12552792],5,1.8),Lt.plant()},op=u=>{const b=u.crop,E=Math.random()<.12,V=E?2:1;Qn.harvests++,Nn[b.id]+=V,Ds(),E&&Qn.golden++,u.state="empty",u.t=0,u.watered=!1,u.waterDrop.visible=!1,u.glow.visible=!1,u.cropGroup&&(u.cropGroup.removeFromParent(),u.cropGroup=null),rn(new z(u.x,1.25,u.z),E?`¡Dorada! +${V} ${b.icon}`:`+${V} ${b.icon}`,E?"#ffe36e":"#fff2b0",E?24:22),rn(new z(u.x,.85,u.z),b.icon,"#ffffff",20,.9),$n(new z(u.x,.7,u.z),E?[16767050,16774056,16756778]:[16767050,16773560,9425770],E?18:11,2.8),Lt.harvest(E),E?Ut("¡Cosecha dorada! Doble cosecha ✨ (véndela en la camioneta)"):Qn.harvests===1&&Ut("Lleva la cosecha a la camioneta para venderla 🚚",2.2),qn()},Zg=()=>{if(vn>=3){Lt.error();return}const u=Uf();if(cn<u){Lt.error(),Ut(`Faltan ${u-cn} 🪙 para mejorar la casa`);return}Ks(-u),vn++,rp(),La=0,Lt.upgrade(),Ut(vn===2?"¡Casa ampliada! Nivel 2 🏡":"¡Casa de ensueño! Nivel 3 ✨",2.4);const b=new z(-6.2,2.6,-2.9);$n(b,[16739179,16767050,6538685,16224179,9425770],28,5.6),$n(new z(-7.8,4.6,-3),[16767050,16777215],14,4.6),$n(new z(-4.6,4.6,-3),[16767050,16777215],14,4.6),rn(new z(-6.2,4.8+vn*1.1,-4.6),`¡Nivel ${vn}!`,"#ffe36e",28,1.6)},Jg={chicken:25,sheep:45,cow:90,pig:60},Qg={chicken:"gallina",sheep:"oveja",cow:"vaca",pig:"cerdo"},e1={chicken:"🐔",sheep:"🐑",cow:"🐄",pig:"🐷"},ap=(u,b)=>{const E=qs(b);if(!E.built){Lt.error(),Ut("Primero construye el corral",1.4);return}if(Pc(b).length>=Lc(b)){Lt.error(),Ut("Este corral est? lleno",1.6);return}const V=Jg[u];if(cn<V){Lt.error(),Rs=.5,Ut("Te faltan "+(V-cn)+" 🪙 para comprar "+Qg[u],1.6);return}Ks(-V);const $=on(E.gateX+mt(-1.2,1.2),E.x1+.9,E.x2-.9),K=on((E.z1+E.z2)/2+mt(-.8,.8),E.z1+.9,E.z2-.9);Sf(u,$,K,u==="chicken"?6:u==="cow"?18:u==="pig"?16:20,b,!1,1),rn(new z($,1.8,K),e1[u]+" ?Comprado!","#ffe36e",20),$n(new z($,.8,K),[16767050,9425770,16777215],10,2.6),Lt.ready(),qn()},t1=u=>{const b=qs(u);if(!(!b||b.built)){if(cn<b.cost){Lt.error(),Rs=.5,Ut("Te faltan "+(b.cost-cn)+" 🪙 para construir el corral",1.6);return}Ks(-b.cost),b.built=!0,Ic(),$n(new z(b.gateX,1,b.z2),[16767050,13208162,9425770],18,3.2),rn(new z(b.gateX,2,b.z2),"📦 ¡Corral listo!","#ffe36e",22),Lt.upgrade(),qn()}},n1=u=>{const b=Ui.filter(ne=>ne.built);if(b.length<2){Ut("Construye otro corral para mover animales",1.6);return}const E=b.map(ne=>ne.id),V=E.indexOf(u.penId),$=E[(V+1)%E.length],K=qs($);if(Pc($).length>=Lc($)){Lt.error(),Ut("Ese corral est? lleno",1.4);return}u.penId=$,u.x=on(K.gateX+mt(-1,1),K.x1+.9,K.x2-.9),u.z=on((K.z1+K.z2)/2+mt(-.8,.8),K.z1+.9,K.z2-.9),u.tx=u.x,u.tz=u.z,u.hasTarget=!1,u.wait=.2,u.group.position.set(u.x,0,u.z),rn(new z(u.x,1.6,u.z),"📦 Movido a "+K.name,"#cfefff",18),Lt.plant(),qn()},cp=u=>{if(u.baby){Lt.error(),Ut("Aún es pequeño, deja que crezca 🍼",1.4);return}if(u.timer>0){Lt.error(),Ut("Aún no está listo, espera un poco",1.1);return}const b=new z(u.x,u.kind==="cow"?1.45:1.05,u.z);Qn.animalGoods++,u.kind==="cow"?(Nn.milk++,Ds(),u.timer=Hg,rn(new z(u.x,2.35,u.z),"+1 🥛","#fff2b8",21),$n(b,[16777215,16774089,12576511],9,2.2),Lt.milk()):u.kind==="pig"?(Nn.truffle++,Ds(),u.timer=Vg,rn(new z(u.x,1.5,u.z),"+1 🍄","#ffd84a",21),$n(b,[10119743,14266442,16033720],9,2.2),Lt.shear()):(Nn.wool++,Ds(),u.timer=If,rn(new z(u.x,1.6,u.z),"+1 🧶","#fff2b8",21),$n(b,[16777215,16249315,15721161],11,2.2),Lt.shear()),rn(new z(u.x,u.kind==="cow"?2.4:2,u.z),"❤️","#ff6b81",19),qn()},lp=()=>{if(Wi>0){Lt.error(),Ut(`El comedero estará listo en ${Math.ceil(Wi)} s`);return}Wi=Kd,qn(),Hr.visible=!1,Lt.feed(),Ut("¡A comer! 🐔🐑🐄",1.6);for(const u of xn)u.eat=4.8,u.wait=0,u.hasTarget=!1,u.kind==="chicken"?u.timer=Math.max(.8,u.timer-5):u.kind==="cow"?u.timer=Math.max(0,u.timer-9):u.timer=Math.max(0,u.timer-10),rn(new z(u.x,u.kind==="cow"?1.9:u.kind==="sheep"?1.45:u.kind==="pig"?1.25:.95,u.z),"❤️","#ff6b81",u.kind==="chicken"?14:19,1.2);$n(new z(7.75,.8,2.35),[15253850,15913594,14266442],12,2.8);for(const u of Ui)if(u.built)for(const b of["chicken","sheep","cow","pig"]){const E=xn.filter(V=>V.penId===u.id&&V.kind===b&&!V.baby&&V.breedCd<=0);E.length>=2&&Pc(u.id).length<Lc(u.id)&&(E[0].breedCd=120,E[1].breedCd=120,kg(b,u.id))}},fp=()=>{for(const u of gi)u.group.removeFromParent();gi.length=0},up=(u,b,E)=>{const V=new it;V.position.set(u,.1,b),V.scale.setScalar(.01),s.add(V),d(V,_.sph,L(16775920,{rough:.45}),0,.11,0,.09,.12,.09,{s:!1});const $=new ct(_.ring,ke);$.rotation.x=-Math.PI/2,$.position.y=.02,$.scale.setScalar(.28),V.add($),gi.push({group:V,x:u,z:b,age:E})},i1=u=>{const b=on(u.x+Math.sin(u.yaw)*.42,7.05,11.9),E=on(u.z+Math.cos(u.yaw)*.42,-2.7,3.35);up(b,E,0),Lt.egg(),qn()},hp=u=>u.watered||u.state!=="growing"?!1:bn<=0&&!p?(Lt.error(),Ut("No tienes agua. Recógela en el barril o en el estanque 💧",1.8),!1):(p||(bn=Math.max(0,bn-1)),u.watered=!0,u.waterDrop.visible=!0,u.t=Math.min(u.crop.grow,u.t+u.crop.grow*.3),qn(),rn(new z(u.x,1,u.z),p?"🌧️ ¡Regada!":"💧 ¡Regada!","#8fd3ff",16),$n(new z(u.x,.45,u.z),[9425919,12576511,16777215],8,2),Lt.water(),!0),dp=(u=Hn)=>{if(bn>=Hn)return Ut("El agua ya está llena 💧",1.2),!1;const b=bn;return bn=on(bn+u,0,Hn),rn(new z(Me.x,1.6,Me.z),`+${Math.round(bn-b)} 💧`,"#8fd3ff",18),Lt.water(),qn(),!0},s1=()=>{const u=Me.x-13.8,b=Me.z-8.8,E=Math.hypot(u,b)||1;Yt.state="cast",Yt.t=mt(1.3,2.9),Yt.x=13.8+u/E*1,Yt.z=8.8+b/E*.72,Ye.position.set(Yt.x,.07,Yt.z),Ye.visible=!0,ot.position.set(Yt.x,.045,Yt.z),ot.visible=!0,Lt.cast(),Ut("🎣 Lanzas el anzuelo… espera a que pique",1.8)},r1=()=>{const u=Gw();Yt.state="idle",Yt.t=0,Ye.visible=!1,ot.visible=!1,Qn.fish++,Nn.fish++,Ds(),rn(new z(Me.x,1.8,Me.z),`${u.icon} +1`,"#ffe36e",23),rn(new z(Me.x,1.35,Me.z),`${u.name}`,"#ffffff",16,1.3),$n(new z(Me.x,1,Me.z),u.id==="dorado"?[16767050,16774056,16756778]:[9425919,16777215,12576511],u.id==="dorado"?20:12,3),Lt.catch(),Ut(u.id==="dorado"?"✨ ¡Pez dorado! (vende en la camioneta)":`¡Has pescado ${u.name.toLowerCase()}! (vende en la camioneta)`,2.2),qn()},o1=()=>{Nt.happy=2.2,Qn.pets++,rn(new z(Nt.x,1.05,Nt.z),"❤️","#ff6b81",24),rn(new z(Nt.x,1.35,Nt.z),"¡Guau!","#fff8e8",15,1.1),$n(new z(Nt.x,.7,Nt.z),[16748453,16765404,16777215],9,2.3),Lt.pet(),qn()},nn=(u,b,E=-1/0,V=1/0)=>typeof u=="number"&&Number.isFinite(u)?on(u,E,V):b,$c=()=>{if(!(Wd||_o||!n.isConnected))try{localStorage.setItem(Iu,JSON.stringify({v:1,savedAt:Date.now(),coins:cn,selected:Ys,houseLevel:vn,feedT:Wi,goalIndex:$s,worldMinutes:h,isRaining:p,rainTimer:Pa,rainDuration:Vc,rainCheckTimer:vo,ambientOn:As,waterStored:bn,WATER_MAX:Hn,waterRefillPower:Ia,workerMode:as,contract:Xn,upgrades:cs,pantry:{...Nn},truckCargo:{...ui},stats:{...Qn},player:[Me.x,Me.z,Me.yaw],homeItems:{...Mn},pens:Ui.map(u=>({id:u.id,built:u.built})),workers:ii.map(u=>({x:+u.x.toFixed(2),z:+u.z.toFixed(2)})),plots:Tn.map(u=>[u.state,u.crop.id,Math.round(u.t*100)/100,u.watered?1:0]),animals:xn.map(u=>({kind:u.kind,x:+u.x.toFixed(2),z:+u.z.toFixed(2),timer:Math.round(Math.max(0,u.timer)*10)/10,penId:u.penId,baby:u.baby?1:0,grow:+u.grow.toFixed(3),breedCd:Math.round(Math.max(0,u.breedCd)*10)/10})),eggs:gi.map(u=>[u.x,u.z,u.age])}))}catch{}},a1=()=>{let u;try{const b=localStorage.getItem(Iu);if(!b)return!1;const E=JSON.parse(b);if(!E||typeof E!="object")return!1;u=E}catch{return!1}if(!u||u.v!==1)return!1;try{cn=Math.round(nn(u.coins,30,0,1e9)),Ys=Math.round(nn(u.selected,0,0,Ar.length-1)),vn=Math.round(nn(u.houseLevel,1,1,3)),$s=Math.round(nn(u.goalIndex,0,0,bo.length)),Wi=nn(u.feedT,0,0,Kd),Hn=Math.round(nn(u.WATER_MAX,24,24,60)),Ia=Math.round(nn(u.waterRefillPower,8,8,30)),bn=nn(u.waterStored,10,0,Hn);const b=u.workerMode;as=b==="harvest"||b==="water"||b==="animals"?b:"auto";const E=u.contract;E&&typeof E=="object"&&typeof E.id=="string"&&Gc[E.id]?Xn={id:E.id,need:Math.round(nn(E.need,5,1,99)),done:Math.round(nn(E.done,0,0,99)),reward:Math.round(nn(E.reward,30,5,9999))}:Xn=null;const V=u.upgrades;V&&typeof V=="object"&&(cs.well=!!V.well,cs.can=!!V.can,cs.boots=!!V.boots,cs.well&&(Hn=Math.max(Hn,40),Ia=Math.max(Ia,16))),h=nn(u.worldMinutes,540,0,1e9),p=u.isRaining===!0,Pa=nn(u.rainTimer,0,0,7200),Vc=nn(u.rainDuration,0,0,7200),vo=nn(u.rainCheckTimer,10,0,10),As=u.ambientOn!==!1;const $=Array.isArray(u.pens)?u.pens:[];for(const Oe of $){if(!Oe||typeof Oe!="object")continue;const Le=Oe,Ve=Ui.find(st=>st.id===Math.round(nn(Le.id,-1)));Ve&&Ve.id!==0&&(Ve.built=Le.built===!0)}const K=u.homeItems;if(K&&typeof K=="object"){const Oe=K;for(const Le of Object.keys(Mn))Mn[Le]=Oe[Le]===!0}const ne=u.pantry;if(ne&&typeof ne=="object"){const Oe=ne;for(const Le of Object.keys(Nn))Nn[Le]=Math.round(nn(Oe[Le],0,0,1e9))}const Ee=u.truckCargo;if(Ee&&typeof Ee=="object"){const Oe=Ee;for(const Le of Object.keys(ui))ui[Le]=Math.round(nn(Oe[Le],0,0,999))}const Ie=u.stats;if(Ie&&typeof Ie=="object"){const Oe=Ie;for(const Le of Object.keys(Qn))Qn[Le]=Math.round(nn(Oe[Le],0,0,1e9))}if(Array.isArray(u.player)){const Oe=nn(u.player[0],Me.x,-16,16),Le=nn(u.player[1],Me.z,-12,12);en(Oe,Le)||(Me.x=Oe,Me.z=Le,Me.yaw=nn(u.player[2],Me.yaw),Ps.x=Me.x,Ps.z=Me.z)}const He=Array.isArray(u.plots)?u.plots:[];for(let Oe=0;Oe<Tn.length&&Oe<He.length;Oe++){const Le=Tn[Oe],Ve=He[Oe];if(!Array.isArray(Ve))continue;const st=Ve[0]==="growing"||Ve[0]==="ready"?Ve[0]:"empty",Mt=Ar.find(kt=>kt.id===Ve[1]);if(st==="empty"||!Mt)continue;Le.crop=Mt,Le.state=st,Le.watered=Ve[3]===1||Ve[3]===!0,Le.t=nn(Ve[2],0,0,Mt.grow*6);const vt=Mt.grow*(Le.watered?.5:1);Le.stage=st==="ready"||Le.t>=vt?2:Le.t>=vt*.45?1:0,uf(Le,Le.stage),Le.glow.visible=st==="ready",Le.waterDrop.visible=Le.watered&&st==="growing"}const $e=Array.isArray(u.animals)?u.animals:[];if($e.length>0&&typeof $e[0]=="object"&&$e[0]!==null&&"kind"in $e[0]){for(const Oe of xn)Pd(Oe);xn.length=0;for(const Oe of $e.slice(0,30)){if(!Oe||typeof Oe!="object")continue;const Le=Oe,Ve=Le.kind==="sheep"||Le.kind==="cow"||Le.kind==="pig"?Le.kind:"chicken",st=Math.round(nn(Le.penId,0,0,2)),Mt=nn(Le.x,9,-12,12),vt=nn(Le.z,0,-10,10),kt=nn(Le.timer,10,0,600),$t=Le.baby===1||Le.baby===!0,yt=nn(Le.grow,$t?.2:1,0,1),Kt=nn(Le.breedCd,30,0,999),Un=Sf(Ve,Mt,vt,kt,st,$t,yt);Un&&(Un.breedCd=Kt)}}else xn.forEach((Oe,Le)=>{Oe.timer=nn($e[Le],Oe.timer,0,600)});fp();const xe=Array.isArray(u.eggs)?u.eggs:[];for(const Oe of xe.slice(0,8))Array.isArray(Oe)&&up(nn(Oe[0],9,7.05,11.9),nn(Oe[1],.5,-2.7,3.35),nn(Oe[2],0,0,60));ii.length=0;const Je=Array.isArray(u.workers)?u.workers:[];for(const Oe of Je.slice(0,go)){if(!Oe||typeof Oe!="object")continue;const Le=Oe;let Ve=nn(Le.x,-8.8,-13,13),st=nn(Le.z,-3.2,-10,10);en(Ve,st)&&(Ve=-8.2,st=-2.6),ii.push({x:Ve,z:st,yaw:0,phase:Math.random()*3,move:0,task:"idle",target:-1,workT:0,wait:mt(.3,1.2),tx:-7.8,tz:-2.4,cd:0})}return ff(),!0}catch{return!1}},Ff=[{key:"bed",label:"Cama de paja",icon:"🛏️",cost:25,level:1,x:-1.9,z:-1.4},{key:"table",label:"Mesa",icon:"🪑",cost:40,level:1,x:.2,z:.1},{key:"rug",label:"Alfombra",icon:"🧶",cost:55,level:2,x:-.2,z:.2},{key:"lamp",label:"Lámpara",icon:"🪔",cost:70,level:2,x:2.5,z:.9},{key:"kitchen",label:"Cocina",icon:"🍳",cost:120,level:3,x:-2.2,z:1.3}],c1=()=>{let u=null;const b=He=>{(!u||He.score<u.score)&&(u=He)};if(Pt){const He=Math.hypot(Me.x-60,Me.z-62.15);He<1.2&&b({kind:"exit",plot:null,animal:null,score:He/1.2});const $e=Math.hypot(Me.x-(60+2.1),Me.z-(60-1.8));$e<1.2&&b({kind:"workbench",plot:null,animal:null,score:$e/1.2+.05});for(const xe of Ff){if(Mn[xe.key])continue;const Je=Math.hypot(Me.x-(60+xe.x),Me.z-(60+xe.z));Je<1.1&&b({kind:"homeitem",plot:null,animal:null,score:Je/1.1+.1,item:xe.key})}return u}for(const He of Tn){const $e=Math.max(Math.abs(Me.x-He.x)-.675,0),xe=Math.max(Math.abs(Me.z-He.z)-.675,0),Je=Math.hypot($e,xe);Je<.55&&b({kind:"plot",plot:He,animal:null,score:Je/.55+.2})}const E=Math.hypot(Me.x+6.2,Me.z+3.05);E<1.35&&b({kind:"door",plot:null,animal:null,score:E/1.35+.1});const V=Math.hypot(Me.x-7.75,Me.z-2.65);V<1.45&&b({kind:"trough",plot:null,animal:null,score:V/1.45+.15});const $=Math.hypot(Me.x- -2.6,Me.z- -5.5);$<1.4&&b({kind:"barrel",plot:null,animal:null,score:$/1.4+.1});const K=Math.hypot(Me.x-13.8,Me.z-8.8);if(Yt.state!=="idle"&&K<3.6)return{kind:"pond",plot:null,animal:null,score:0};K<3.05&&b({kind:"pond",plot:null,animal:null,score:K/3.05*.5+.2});const ne=Math.hypot(Me.x-Nt.x,Me.z-Nt.z);ne<1.45&&b({kind:"dog",plot:null,animal:null,score:ne/1.45+.12});const Ee=Math.hypot(Me.x- -10.6,Me.z- -3.8);Ee<1.4&&b({kind:"hire",plot:null,animal:null,score:Ee/1.4+.1});const Ie=Math.hypot(Me.x- -11.6,Me.z- -.5);Ie<1.8&&b({kind:"truck",plot:null,animal:null,score:Ie/1.8+.1});for(const He of Ui){const $e=Math.hypot(Me.x-He.gateX,Me.z-(He.z2+.4));$e<1.5&&(He.built?b({kind:"buy",plot:null,animal:null,score:$e/1.5+.12,penId:He.id,buyKind:"chicken"}):b({kind:"pen",plot:null,animal:null,score:$e/1.5+.1,penId:He.id}))}for(const He of xn){const $e=He.kind==="cow"?1.5:He.kind==="chicken"?.85:1.05,xe=Math.hypot(Me.x-He.x,Me.z-He.z);xe<$e&&b({kind:He.kind,plot:null,animal:He,score:xe/$e+.15})}return u},l1=()=>{Pt=!0,ut.visible=!0,Me.x=60,Me.z=60+1.4,Me.yaw=Math.PI,Me.pitch=0,lf(),Ut("🛖 Dentro de tu casa. ¡Constrúyela a tu gusto!",2)},f1=()=>{Pt=!1,ut.visible=!1,Me.x=-6.2,Me.z=-2.2,Me.yaw=Math.PI,Ps.x=Me.x,Ps.z=Me.z,Ut("🌿 De vuelta a la granja",1.2)},u1=u=>{const b=Ff.find(E=>E.key===u);if(!(!b||Mn[u])){if(vn<b.level){Lt.error(),Ut(`Necesitas casa nivel ${b.level} para construir esto`,1.8);return}if(cn<b.cost){Lt.error(),Rs=.5,Ut(`Te faltan ${b.cost-cn} 🪙 para ${b.label.toLowerCase()}`,1.6);return}Ks(-b.cost),Mn[u]=!0,lf(),$n(new z(60+b.x,1,60+b.z),[16767050,16774056,9425770,16224179],16,3),rn(new z(60+b.x,1.5,60+b.z),`${b.icon} ¡Listo!`,"#ffe36e",22),Lt.upgrade(),qn()}},h1=()=>{const u=Cs;if(u)if((u.kind!=="pond"||Yt.state==="idle")&&(Me.act=1),u.kind==="plot"&&u.plot)u.plot.state==="empty"?Kg(u.plot):u.plot.state==="ready"?op(u.plot):u.plot.watered?Ut("Esta parcela ya está regada 💧",1.2):hp(u.plot);else if(u.kind==="door")l1();else if(u.kind==="exit")f1();else if(u.kind==="workbench")Zg();else if(u.kind==="homeitem"&&u.item)u1(u.item);else if(u.animal){const b=u.animal;!b.baby&&b.kind!=="chicken"&&b.timer<=0?cp(b):n1(b)}else if(u.kind==="trough")lp();else if(u.kind==="dog")o1();else if(u.kind==="hire")Mg();else if(u.kind==="pen"&&u.penId!=null)t1(u.penId);else if(u.kind==="buy"&&u.penId!=null)ap("chicken",u.penId);else if(u.kind==="truck"){const b=Pf(),E=jd();if(b<=0){Lt.error(),Ut("Carga la camioneta con 1-0 y luego pulsa E para vender",1.8);return}if(Xn){const V=Math.min(ui[Xn.id],Math.max(0,Xn.need-Xn.done));V>0&&(Xn.done+=V)}Ks(E);for(const V of Object.keys(ui))ui[V]=0;vf(),Qn.sales=(Qn.sales||0)+1,rn(new z(-12.4,2,-.5),`+${E} 🪙`,"#ffd84a",24),$n(new z(-12.4,1,-.5),[16767050,16773560,9425770],14,3),Lt.ready(),Ut(`¡Venta enviada! +${E} 🪙 🚚`,2),Bg(),qn()}else u.kind==="barrel"?bn>=Hn?Ut("El pozo ya está lleno 💧",1.2):dp(8):u.kind==="pond"&&(Yt.state==="bite"?r1():Yt.state==="cast"?Ut("Aún no pica… espera un poco 🎣",1.2):bn<Hn?dp(Hn-bn):s1())},zf=[];for(let u=0;u<12;u++){const b=new Yn({color:16777215,roughness:1,transparent:!0,opacity:0,emissive:8947848,emissiveIntensity:.4}),E=new ct(_.puff,b);E.visible=!1,E.castShadow=!1,s.add(E),zf.push({m:E,mt:b,v:new z,life:0,max:1})}let Of=0;Xd=a1(),rp(),Ic(),vf(),M.textContent=String(cn),Yc(),Jd(),Qd(),Ds(),Ua(),Xn?Lf():$d(),tp(),Xd&&(Ut("💾 Partida recuperada",2.2),Da=0),o("pagehide",()=>$c()),o("beforeunload",()=>$c()),document.addEventListener("visibilitychange",()=>{document.hidden&&$c()},{signal:a});const Bf=new z,oi=new z,Hf={x:0,y:0};let pp=1,mp=1;const Vf=(u,b,E)=>(Bf.set(u,b,E).project(e),Hf.x=(Bf.x*.5+.5)*pp,Hf.y=(1-(Bf.y*.5+.5))*mp,Hf),ka=(u,b,E,V,$)=>{if(!u)return;if(!$){u.style.display!=="none"&&(u.style.display="none");return}const K=Vf(b,E,V);u.style.display="block",u.style.transform=`translate(-50%,-100%) translate(${K.x.toFixed(1)}px,${(K.y+Math.sin(jt*4+b)*4).toFixed(1)}px)`},vr=(u,b,E)=>ii.some((V,$)=>$!==E&&V.task===u&&V.target===b),d1=u=>{ff();for(let b=0;b<ii.length;b++){const E=ii[b],V=Ca[b];E.cd=Math.max(0,E.cd-u);const $=()=>{for(let xe=0;xe<10;xe++){const Je=-10.4+mt(-2.2,2.2),Oe=-3.2+mt(-1.8,2.2);if(!en(Je,Oe)){E.tx=Je,E.tz=Oe;return}}E.tx=-9.2,E.tz=-2.4};if(E.task==="idle"&&(E.wait-=u,E.wait<=0&&E.cd<=0)){let xe=!1;const Je=as==="auto"||as==="harvest",Oe=as==="auto"||as==="water",Le=as==="auto"||as==="animals";if(Je){for(let Ve=0;Ve<Tn.length;Ve++)if(Tn[Ve].state==="ready"&&!vr("harvest",Ve,b)){E.task="harvest",E.target=Ve,xe=!0;break}}if(!xe&&Le){for(let Ve=0;Ve<gi.length;Ve++)if(!vr("egg",Ve,b)){E.task="egg",E.target=Ve,xe=!0;break}}if(!xe&&Le)for(let Ve=0;Ve<xn.length;Ve++){const st=xn[Ve];if(st.kind!=="chicken"&&!st.baby&&st.timer<=0&&!vr("animal",Ve,b)){E.task="animal",E.target=Ve,xe=!0;break}}if(!xe&&Oe&&(bn>0||p))for(let Ve=0;Ve<Tn.length;Ve++){const st=Tn[Ve];if(st.state==="growing"&&!st.watered&&!vr("water",Ve,b)){E.task="water",E.target=Ve,xe=!0;break}}if(!xe&&as!=="auto"){for(let Ve=0;Ve<Tn.length&&!xe;Ve++)if(Tn[Ve].state==="ready"&&!vr("harvest",Ve,b)){E.task="harvest",E.target=Ve,xe=!0;break}for(let Ve=0;Ve<gi.length&&!xe;Ve++)if(!vr("egg",Ve,b)){E.task="egg",E.target=Ve,xe=!0;break}for(let Ve=0;Ve<xn.length&&!xe;Ve++){const st=xn[Ve];if(st.kind!=="chicken"&&!st.baby&&st.timer<=0&&!vr("animal",Ve,b)){E.task="animal",E.target=Ve,xe=!0;break}}for(let Ve=0;Ve<Tn.length&&!xe;Ve++){const st=Tn[Ve];if((bn>0||p)&&st.state==="growing"&&!st.watered&&!vr("water",Ve,b)){E.task="water",E.target=Ve,xe=!0;break}}}xe||($(),E.wait=mt(1.2,2.4),E.cd=.6)}let K=E.tx,ne=E.tz,Ee=.35,Ie=!1,He=!1;const $e=Ui.find(xe=>xe.built&&xe.id!==0&&E.x>=xe.x1+.2&&E.x<=xe.x2-.2&&E.z>=xe.z1+.2&&E.z<=xe.z2-.2);if($e){let xe=E.task==="idle";if(!xe){if(E.task==="harvest"||E.task==="water"){const Je=Tn[E.target];Je&&(xe=!(Je.x>=$e.x1&&Je.x<=$e.x2&&Je.z>=$e.z1&&Je.z<=$e.z2))}else if(E.task==="animal"){const Je=xn[E.target];Je&&(xe=Je.penId!==$e.id)}else if(E.task==="egg"){const Je=gi[E.target];Je&&(xe=!(Je.x>=$e.x1&&Je.x<=$e.x2&&Je.z>=$e.z1&&Je.z<=$e.z2))}}if(xe){const Je=$e.gateX,Oe=$e.z2+1.1,Le=$e.z2-.75,Ve=Math.abs(E.x-Je)<.95&&E.z>Le-.2;K=Je,ne=Ve?Oe:Le,Ee=.28,He=!0}}if(!He){if(E.task==="harvest"||E.task==="water"){const xe=Tn[E.target];!xe||E.task==="harvest"&&xe.state!=="ready"||E.task==="water"&&!(xe.state==="growing"&&!xe.watered)?(E.task="idle",E.wait=.2):(K=xe.x,ne=xe.z+.55,Ee=.55,Ie=Math.hypot(E.x-K,E.z-ne)<Ee)}else if(E.task==="animal"){const xe=xn[E.target];if(!xe||xe.kind==="chicken"||xe.baby||xe.timer>0)E.task="idle",E.wait=.2;else{const Je=qs(xe.penId),Oe=xe.x,Le=xe.z+(xe.kind==="cow"?.9:.7);if(E.x>=Je.x1+.2&&E.x<=Je.x2-.2&&E.z>=Je.z1+.2&&E.z<=Je.z2-.2)K=Oe,ne=Le,Ee=.85,Ie=Math.hypot(E.x-Oe,E.z-Le)<.95;else{const st=Je.gateX,Mt=Je.z2+1,vt=Je.z2-.85,kt=Math.abs(E.x-st)<1&&Math.abs(E.z-Mt)<1.1,$t=Math.abs(E.x-st)<.95&&E.z<Mt&&E.z>vt-.3;K=st,ne=kt||$t?vt:Mt,Ee=.28,Ie=!1}}}else if(E.task==="egg"){const xe=gi[E.target];if(!xe)E.task="idle",E.wait=.2;else{const Je=Ui.find(Oe=>xe.x>=Oe.x1&&xe.x<=Oe.x2&&xe.z>=Oe.z1&&xe.z<=Oe.z2)??null;if(Je)if(E.x>=Je.x1+.2&&E.x<=Je.x2-.2&&E.z>=Je.z1+.2&&E.z<=Je.z2-.2)K=xe.x,ne=xe.z,Ee=.6,Ie=Math.hypot(E.x-xe.x,E.z-xe.z)<.7;else{const Le=Je.gateX,Ve=Je.z2+1,st=Je.z2-.85,Mt=Math.abs(E.x-Le)<1&&Math.abs(E.z-Ve)<1.1,vt=Math.abs(E.x-Le)<.95&&E.z<Ve&&E.z>st-.3;K=Le,ne=Mt||vt?st:Ve,Ee=.28,Ie=!1}else K=xe.x,ne=xe.z,Ee=.6,Ie=Math.hypot(E.x-K,E.z-ne)<Ee}}}if(Ie){if(E.move=Ns(E.move,0,10,u),E.workT+=u,E.workT>.45){if(E.task==="harvest"){const xe=Tn[E.target];xe&&xe.state==="ready"&&(op(xe),rn(new z(xe.x,1.8,xe.z),"✅","#fff2b8",16,.9))}else if(E.task==="water"){const xe=Tn[E.target];xe&&xe.state==="growing"&&!xe.watered&&hp(xe)&&rn(new z(xe.x,1.8,xe.z),"💧","#cfefff",16,.9)}else if(E.task==="animal"){const xe=xn[E.target];xe&&xe.kind!=="chicken"&&!xe.baby&&xe.timer<=0&&(cp(xe),rn(new z(xe.x,2.2,xe.z),"✅","#fff2b8",16,.9))}else if(E.task==="egg"){const xe=gi[E.target];if(xe){Nn.egg++,Qn.animalGoods++,Ds(),rn(new z(xe.x,.95,xe.z),"+1 🥚","#fff2b8",18),$n(new z(xe.x,.35,xe.z),[16767050,16774872,16769902],7,2.2),Lt.egg(),xe.group.removeFromParent();const Je=E.target;gi.splice(Je,1);for(const Oe of ii)Oe.task==="egg"&&(Oe.target===Je?(Oe.task="idle",Oe.target=-1):Oe.target>Je&&Oe.target--)}}E.task="idle",E.target=-1,E.workT=0,E.wait=mt(.4,1),E.cd=.4}}else{E.workT=0;const xe=K-E.x,Je=ne-E.z,Oe=Math.hypot(xe,Je);if(Oe>Ee){const Ve=E.x,st=E.z,Mt=Math.min(Oe-Ee*.5,2.4*u),vt=E.x+xe/Oe*Mt,kt=E.z+Je/Oe*Mt;let $t=!1,yt=!1;if(en(vt,E.z)||(E.x=vt,$t=!0),en(E.x,kt)||(E.z=kt,yt=!0),!$t&&!yt){const Un=-Je/Oe*Mt,dn=xe/Oe*Mt,ls=Math.random()<.5?1:-1;en(E.x+Un*ls,E.z+dn*ls)?en(E.x-Un*ls,E.z-dn*ls)?(E.task="idle",E.target=-1,E.wait=.8,E.cd=1,$()):(E.x-=Un*ls,E.z-=dn*ls,$t=!0):(E.x+=Un*ls,E.z+=dn*ls,$t=!0)}const Kt=Math.hypot(E.x-Ve,E.z-st);E.move=Ns(E.move,Kt>5e-4?1:0,10,u),E.phase+=Kt*3.4,Kt>1e-4&&(E.yaw=Vo(E.yaw,Math.atan2(E.x-Ve,E.z-st),1-Math.exp(-10*u)))}else E.move=Ns(E.move,0,10,u),E.task==="idle"&&(E.wait-=u*.5)}if(V){V.group.visible=!Pt,V.group.position.set(E.x,0,E.z),V.group.rotation.y=E.yaw;const xe=Math.sin(E.phase)*.6*E.move;V.legs[0].rotation.x=xe,V.legs[1].rotation.x=-xe,V.arms[0].rotation.x=-xe*.8,V.arms[1].rotation.x=xe*.8,V.head.rotation.y=Math.sin(jt*.9+b)*.15*(1-E.move),V.group.position.y=Math.abs(Math.sin(E.phase))*.04*E.move}}};function p1(u){const b=on(u,0,.05);!Ra&&r.has("KeyP")&&np(!js),r.has("KeyT")&&ip(),r.has("KeyM")&&sp();const E=js||Ra,V=E?0:b*$a[po];jt+=V,h+=V*1.5,Math.floor(h)!==qd&&(qd=Math.floor(h),Qd());const $=.5-.5*Math.cos(h%1440/1440*zi),K=Pt;Eg();const ne=on(1-$,0,1);Be.intensity=K?.3:ln.sunIntensity*(.62+.38*$)*(1-.32*Ri),Ke.intensity=K?ln.hemiIntensity*.95:ln.hemiIntensity*(.72+.28*$)*(1-.2*Ri),be.intensity=K?.18:ln.fillIntensity*(.7+.3*$)*(1-.18*Ri);const Ee=on(1-$*1.15,0,.55);K?(s.background=ze,s.backgroundIntensity=1,s.fog=null,Ke.color.copy(pe),Ke.groundColor.copy(Pe)):(s.fog=_e,_e.color.copy(Z).lerp(ve,Ee/.55),Ri>.001&&_e.color.lerp(G,Ri*.4),_e.near=ln.fogNear-Ri*8,_e.far=ln.fogFar-Ri*28,s.background=Re,s.backgroundIntensity=on(1-Ee*1.12,.38,1),Ke.color.copy(Q).lerp(Ue,Ee/.55*.85),Ke.groundColor.copy(fe).lerp(Xe,Ee/.55*.85)),Be.color.copy(tt).lerp(Y,ne*.8),Et.opacity=K?0:1-Ri*.35,Et.transparent=!0,Et.emissiveIntensity=.14+$*.2,Et.color.setHSL(0,0,on(1-Ee*.3,.6,1)),ho.visible=!K&&Ri>.01;const Ie=.1;Pa-=V;const He=10;if(vo=vo-V,vo<=0&&(vo=He,!p&&Math.random()<Ie*(He/60))){p=!0,Vc=mt(120,600),Pa=Vc;for(const vt of Tn)vt.state==="growing"&&!vt.watered&&(vt.watered=!0,vt.waterDrop.visible=!0);Ut("🌧️ ¡Empieza a llover! Tus cultivos se riegan solos y el barril se llena",2.6)}if(p&&Pa<=0&&(p=!1,Ut("🌤️ Vuelve a salir el sol",1.8)),Ri=Ns(Ri,p?1:0,2.2,b),ho.visible=!Pt&&Ri>.01,cf.intensity=Pt?1.4:0,Ri>.01&&V>0){const vt=15*V;for(let kt=0;kt<Rf;kt++){let $t=Ts[kt*6+1]-vt;$t<0&&($t+=Bd),Ts[kt*6+1]=$t,Ts[kt*6+4]=$t-.45}Cf.needsUpdate=!0}ho.visible&&(Vd.opacity=.46*Ri);const $e=on((Ee-.18)/.35,0,1)*(Pt?0:1);for(const vt of Gd){vt.phase+=b*vt.sp,vt.m.position.x=vt.base.x+Math.sin(vt.phase)*.6,vt.m.position.z=vt.base.z+Math.cos(vt.phase*.8)*.6,vt.m.position.y=vt.base.y+Math.sin(vt.phase*1.6)*.25;const kt=vt.m.material;kt.opacity=$e*(.35+.65*(.5+.5*Math.sin(vt.phase*2.3))),vt.m.visible=kt.opacity>.02}p&&(bn=on(bn+V*.8,0,Hn));const xe=on(bn/Hn,0,1),Je=Math.max(.02,xe);Sd.scale.set(1,Je,1),Sd.position.y=.2+.5*Je/2,Ed.scale.y=Math.max(.05,xe*11),Ed.position.y=.4+.06*Math.max(.05,xe*11)/2,Wg(b,$),mo-=b,mo<=0&&($c(),mo=20),pp=n.clientWidth||t.clientWidth||1,mp=n.clientHeight||t.clientHeight||1;const Oe=`💧 Agua: ${Math.floor(bn)}/${Hn}`;me.textContent!==Oe&&(me.textContent=Oe);const Le=Pt?"none":"block";me.style.display!==Le&&(me.style.display=Le);const Ve=e.aspect||1,st=Pt?45:40;if(e.fov!==st&&(e.fov=st,e.near=.1,e.far=Pt?40:160,e.updateProjectionMatrix()),Pt){const $t=Math.cos(Me.pitch);e.position.set(Me.x,1.62,Me.z),e.lookAt(Me.x+Math.sin(Me.yaw)*$t*2.2,1.62+Math.sin(Me.pitch)*2.2,Me.z+Math.cos(Me.yaw)*$t*2.2)}else{const vt=on(13.6/(Math.tan(mi.degToRad(st/2))*Ve),22,40),kt=mi.degToRad(50),$t=on(Me.x,-10.5,12.5),yt=on(Me.z,-7.5,7.5);Ps.x=Ns(Ps.x,$t,4.5,b),Ps.z=Ns(Ps.z,yt,4.5,b);const Kt=Ps.x,Un=Ps.z;e.position.set(Kt,.6+Math.sin(kt)*vt,Un+Math.cos(kt)*vt),e.lookAt(Kt,.6,Un)}e.updateMatrixWorld();const Mt=r.has("Digit1")?0:r.has("Digit2")?1:r.has("Digit3")?2:r.has("Digit4")?3:r.has("Digit5")?4:r.has("Digit6")?5:r.has("Digit7")?6:r.has("Digit8")?7:r.has("Digit9")?8:r.has("Digit0")?9:-1;if(Mt>=0)if(!Pt&&Cs&&Cs.kind==="buy"&&Cs.penId!=null&&Mt<=3){const kt=["chicken","sheep","cow","pig"][Mt];ap(kt,Cs.penId)}else if(!Pt&&Cs&&Cs.kind==="truck"){const $t=["wheat","carrot","berry","pumpkin","melon","egg","milk","wool","truffle","fish"][Mt],yt=Gc[$t];Nn[$t]>0?(Nn[$t]--,ui[$t]++,Ds(),vf(),Lt.plant(),rn(new z(-12.4,1.2,-.5),`${yt.icon} cargado`,"#ffe36e",16,.8)):(Lt.error(),Ut(`No tienes ${yt.name.toLowerCase()} en la despensa`,1.2))}else Mt<=4&&Mt!==Ys&&(Ys=Mt,Yc());if(E){se.style.display="none",Na="";for(const vt of Tn)vt.frame.visible=!1;Cs=null}else{let vt=0;if(Pt){let F=0;(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);let je=0;if((i.has("KeyW")||i.has("ArrowUp"))&&(je+=1),(i.has("KeyS")||i.has("ArrowDown"))&&(je-=1),Me.yaw+=F*V*2.6,je!==0){const Dt=(i.has("ShiftLeft")||i.has("ShiftRight")?4.2:2.8)*je,yn=Me.x,ei=Me.z,fs=Me.x+Math.sin(Me.yaw)*Dt*V;en(fs,Me.z)||(Me.x=fs);const Zs=Me.z+Math.cos(Me.yaw)*Dt*V;en(Me.x,Zs)||(Me.z=Zs),vt=Math.hypot(Me.x-yn,Me.z-ei)}}else{let F=0,je=0;(i.has("KeyW")||i.has("ArrowUp"))&&(je-=1),(i.has("KeyS")||i.has("ArrowDown"))&&(je+=1),(i.has("KeyA")||i.has("ArrowLeft"))&&(F-=1),(i.has("KeyD")||i.has("ArrowRight"))&&(F+=1);const Dt=Math.hypot(F,je);if(Dt>0){F/=Dt,je/=Dt;const yn=i.has("ShiftLeft")||i.has("ShiftRight")?6.3:4.3,ei=Me.x,fs=Me.z,Zs=Me.x+F*yn*V;en(Zs,Me.z)||(Me.x=Zs);const Pi=Me.z+je*yn*V;en(Me.x,Pi)||(Me.z=Pi),vt=Math.hypot(Me.x-ei,Me.z-fs),Me.yaw=Vo(Me.yaw,Math.atan2(F,je),1-Math.exp(-14*V))}}Me.phase+=vt*3.2,Me.move=Ns(Me.move,vt>1e-4?1:0,12,V),Me.act=Math.max(0,Me.act-V*3.2),ws.position.set(Me.x,0,Me.z),ws.rotation.y=Me.yaw,ws.visible=!Pt;const kt=Math.sin(Me.phase)*.7*Me.move;if(zc[0].rotation.x=kt,zc[1].rotation.x=-kt,Aa[0].rotation.x=-kt*.85,Aa[1].rotation.x=kt*.85,Aa[0].rotation.z=.14+Math.sin(jt*1.8)*.025,Aa[1].rotation.z=-.14-Math.sin(jt*1.8)*.025,Ss.position.y=Math.abs(Math.sin(Me.phase))*.055*Me.move+Math.sin(jt*2)*.006,Ss.rotation.x=Me.move*.06,Es.rotation.y=Math.sin(jt*.8)*.08*(1-Me.move),mr){const F=Me.move;if(Af){const je=Af,Dt=Math.sin(Me.phase),yn=Me.act>0?Math.sin(on(1-Me.act,0,1)*Math.PI):0;je.hips.position.y=-.44+Math.abs(Dt)*.045*F+Math.sin(jt*2.2)*.006,je.hips.rotation.x=F*.08+yn*.2,je.hips.rotation.z=Dt*.04*F,je.legL.rotation.x=Dt*.72*F,je.legR.rotation.x=-Dt*.72*F,je.armL.rotation.x=-Dt*.62*F+Math.sin(jt*1.7)*.05*(1-F)-yn*1.5,je.armR.rotation.x=Dt*.62*F-Math.sin(jt*1.7)*.05*(1-F)-yn*1.5,je.armL.rotation.z=-1.2-yn*.25,je.armR.rotation.z=1.2+yn*.25,je.head.rotation.x=-.03*F+Math.sin(jt*1.3)*.03*(1-F)+yn*.22,je.head.rotation.y=Math.sin(jt*.8)*.12*(1-F),mr.position.y=0,mr.rotation.set(0,0,0)}else mr.position.y=Math.abs(Math.sin(Me.phase))*.07*F+Math.sin(jt*2)*.008,mr.rotation.x=F*.1+Math.sin(Me.phase*2)*.025*F,mr.rotation.z=Math.sin(Me.phase)*.055*F,mr.rotation.y=Math.sin(jt*.8)*.06*(1-F)}{const F=Me.x-Nt.x,je=Me.z-Nt.z,Dt=Math.hypot(F,je);let yn=0;if(Dt>1.75){const Pi=Math.min(6.4,2.5+(Dt-1.75)*1.9),Js=Nt.x,yr=Nt.z,Kc=Nt.x+F/Dt*Pi*V;en(Kc,Nt.z)||(Nt.x=Kc);const Zc=Nt.z+je/Dt*Pi*V;en(Nt.x,Zc)||(Nt.z=Zc),yn=Math.hypot(Nt.x-Js,Nt.z-yr),Nt.yaw=Vo(Nt.yaw,Math.atan2(F,je),1-Math.exp(-10*V)),Nt.phase+=yn*4.2}else Dt>.5&&(Nt.yaw=Vo(Nt.yaw,Math.atan2(F,je),1-Math.exp(-4*V)));if(Dt>11&&!en(Me.x,Me.z)){const Pi=Me.x-Math.sin(Me.yaw)*1.8,Js=Me.z-Math.cos(Me.yaw)*1.8;en(Pi,Js)||(Nt.x=Pi,Nt.z=Js)}const ei=yn>5e-4||Dt>1.75;Nt.happy>0&&(Nt.happy=Math.max(0,Nt.happy-V));const fs=Nt.happy>0,Zs=fs?Math.abs(Math.sin(jt*9))*.22:0;Gi.position.set(Nt.x,(ei?Math.abs(Math.sin(Nt.phase))*.07:0)+Zs,Nt.z),Gi.rotation.y=Nt.yaw+(fs?Math.sin(jt*9)*.35:0),Bc.rotation.y=Math.sin(jt*(fs?24:ei?16:7))*(fs?.7:ei?.55:.35),gr.rotation.x=ei?Math.sin(Nt.phase*2)*.08:-.08+Math.sin(jt*2)*.03,Hc&&(Hc.rotation.z=ei?Math.sin(Nt.phase)*.06:0,Hc.rotation.x=ei?Math.abs(Math.sin(Nt.phase))*.06:Math.sin(jt*1.6)*.015)}const $t=Math.hypot(Me.x+6.2,Me.z+3.1)<2.5;Vi.rotation.y=Ns(Vi.rotation.y,$t?1.25:0,7,V),La<1&&(La=Math.min(1,La+V*2.4),et.scale.setScalar(.9+.1*nm(La)));for(const F of Tn){if(F.state==="growing"){F.t+=V;const je=F.watered,Dt=1+($-.5)*1,yn=je?F.crop.grow*.5*Dt:F.crop.grow*Dt,ei=F.t>=yn?2:F.t>=yn*.45?1:0;ei!==F.stage&&(F.stage=ei,uf(F,ei)),F.t>=yn&&(F.state="ready",F.glow.visible=!0,rn(new z(F.x,1.05,F.z),"¡Listo! ✨","#ffe36e",15,.9),Math.hypot(Me.x-F.x,Me.z-F.z)<9&&Lt.ready())}F.cropGroup&&(F.pop<1&&(F.pop=Math.min(1,F.pop+V*4.6)),F.cropGroup.rotation.z=Math.sin(jt*1.7+F.col*1.3+F.row*.8)*(F.state==="ready"?.04:.022),F.cropGroup.position.y=.16+(F.state==="ready"?Math.sin(jt*2.6+F.col+F.row)*.02:0),F.cropGroup.scale.setScalar(Math.max(.01,nm(F.pop)))),F.state==="ready"&&(F.glowMat.opacity=.5+.3*Math.sin(jt*4+F.col+F.row),F.sparkleT-=V,F.sparkleT<=0&&(F.sparkleT=mt(1.2,2.4),Math.abs(F.x-Me.x)+Math.abs(F.z-Me.z)<11&&rn(new z(F.x+mt(-.3,.3),1.15,F.z+mt(-.2,.2)),"✨","#fff3a8",14,.85)))}for(const F of xn){F.baby&&(F.grow=Math.min(1,F.grow+V/120),F.grow>=1&&(F.baby=!1,rn(new z(F.x,1.2,F.z),"🐣 ¡Creció!","#ffe36e",18))),F.breedCd=Math.max(0,F.breedCd-V),F.kind==="chicken"?F.baby||(F.timer<=0?gi.length<8?(i1(F),F.timer=mt(11,16)):F.timer=.6:F.timer-=V):F.eat<=0&&!F.baby&&(F.timer=Math.max(0,F.timer-V));let je=!1;const Dt=F.slot%5,yn=7.02+Dt*.29,ei=1.92+Dt%2*.12;if(F.eat>0)F.eat-=V,je=Dd(F,yn,ei,F.kind==="chicken"?2.7:F.kind==="sheep"?2:F.kind==="pig"?1.25:1.5,V),je||(F.yaw=Vo(F.yaw,0,1-Math.exp(-8*V)),F.head.rotation.x=.5+Math.sin(jt*7+F.slot)*.1);else if(F.wait>0)F.wait-=V;else if(F.hasTarget)je=Dd(F,F.tx,F.tz,F.speed,V),je||(F.hasTarget=!1,F.wait=mt(1.1,3.2));else{const Pi=qs(F.penId),Js=F.kind==="cow",yr=Pi.x1+(Js?1.2:.8),Kc=Pi.x2-(Js?1.2:.8),Zc=Pi.z1+.8,m1=Pi.z2-.8;for(let vp=0;vp<14&&!F.hasTarget;vp++){const Gf=mt(yr,Kc),Wf=mt(Zc,m1);Fg(F.penId,Gf,Wf)&&Math.hypot(Gf-F.x,Wf-F.z)>.7&&(F.tx=Gf,F.tz=Wf,F.hasTarget=!0)}F.hasTarget||(F.wait=.4)}const fs=je?Math.abs(Math.sin(F.phase))*(F.kind==="chicken"?.045:F.kind==="cow"?.05:.02):0,Zs=F.baby?.55+.45*F.grow:1;if(F.group.scale.setScalar(Zs),F.group.position.set(F.x,fs,F.z),F.group.rotation.y=F.yaw,F.kind==="chicken"?(F.group.rotation.z=je?Math.sin(F.phase)*.1:0,F.eat<=0&&(F.head.rotation.x=je?Math.sin(F.phase*2)*.12:Math.max(0,Math.sin(jt*2.6+F.slot*1.9))**3*.85)):F.kind==="sheep"&&F.fluff?(F.fluff.scale.setScalar(.42+.58*on(1-F.timer/If,0,1)),F.head.rotation.x=je?Math.sin(F.phase*2)*.08:.06*Math.sin(jt*1.4+F.slot)):(F.tail&&(F.tail.rotation.z=Math.sin(jt*4.5+F.slot)*.35),F.eat<=0&&(F.head.rotation.x=je?Math.sin(F.phase*2)*.05:0)),F.glb){const Js=F.eat>0&&Math.hypot(F.x-yn,F.z-ei)<.4?.23+Math.sin(jt*7+F.slot)*.05:je?Math.sin(F.phase*2)*.045:Math.sin(jt*1.3+F.slot)*.015;if(F.glb.rotation.x=Ns(F.glb.rotation.x,Js,10,V),F.kind==="sheep"&&F.glb.scale.setScalar(.84+.16*on(1-F.timer/If,0,1)),(F.kind==="cow"||F.kind==="pig")&&(F.glb.rotation.y=Math.sin(jt*1.1+F.slot)*.04),F.legs){F.gait=Ns(F.gait,je?1:0,9,V);const yr=Math.sin(F.phase*2)*.58*F.gait;F.legs[0].rotation.x=yr,F.legs[1].rotation.x=-yr,F.legs[2].rotation.x=-yr,F.legs[3].rotation.x=yr,F.glb.rotation.z=Math.sin(F.phase)*.035*F.gait}}}for(let F=gi.length-1;F>=0;F--){const je=gi[F];if(je.age+=V,je.group.scale.setScalar(Math.min(1,.15+je.age*3.2)*(1+Math.sin(je.age*5)*.035)),je.group.position.y=.1+Math.sin(je.age*3+je.x)*.015,Math.hypot(Me.x-je.x,Me.z-je.z)<.74){Nn.egg++,Qn.animalGoods++,Ds(),rn(new z(je.x,.95,je.z),"+1 🥚","#fff2b8",18),$n(new z(je.x,.35,je.z),[16767050,16774872,16769902],7,2.2),Lt.egg(),je.group.removeFromParent(),gi.splice(F,1);for(const Dt of ii)Dt.task==="egg"&&(Dt.target===F?(Dt.task="idle",Dt.target=-1):Dt.target>F&&Dt.target--);qn()}}if(Wi>0&&(Wi-=V,Wi<=0&&(Wi=0,Hr.visible=!0,qn())),Pt||d1(V),Yt.state!=="idle"&&(Math.hypot(Me.x-13.8,Me.z-8.8)>3.7?(Yt.state="idle",Yt.t=0,Ye.visible=!1,ot.visible=!1):Yt.state==="cast"?(Yt.t-=V,Yt.t<=0&&(Yt.state="bite",Yt.t=.95,Lt.bite(),rn(new z(Yt.x,.7,Yt.z),"¡Pica! 🎣","#ffe36e",20,.9))):(Yt.t-=V,Yt.t<=0&&(Yt.state="idle",Ye.visible=!1,ot.visible=!1,Ut("Se escapó el pez… 🐟",1.6)))),Ye.visible){Ye.position.y=.06+Math.sin(jt*5.5)*.018+(Yt.state==="bite"?Math.abs(Math.sin(jt*22))*.07:0);const F=1.5+Math.sin(jt*(Yt.state==="bite"?12:4.2))*.25;ot.scale.set(F,F,1),ot.position.set(Yt.x,.045,Yt.z)}Cs=c1(),(r.has("KeyE")||r.has("Space")||r.has("MouseLeft"))&&h1(),r.has("KeyF")&&lp();let yt="",Kt=!1,Un=!1;for(const F of Tn)F.frame.visible=!1;const dn=Cs;if(dn){if(dn.kind==="plot"&&dn.plot){const F=dn.plot;if(F.frame.visible=!0,oi.set(F.x,1.15,F.z),F.state==="empty"){const je=Ar[Ys];cn>=je.cost?yt=`<kbd>E</kbd>Plantar ${je.icon} ${je.name}<span class="cost">${je.cost} 🪙</span>`:(Kt=!0,yt=`Sin monedas para ${je.icon} ${je.name} (${je.cost} 🪙)`)}else if(F.state==="growing"){const je=Math.max(0,F.crop.grow-F.t),Dt=Math.round(on(F.t/F.crop.grow,0,1)*100);F.watered?(Kt=!0,yt=`💧 ${F.crop.icon} ${F.crop.name} · ${Math.ceil(je)} s<span class="bar"><i style="width:${Dt}%"></i></span>`):yt=`<kbd>E</kbd>Regar ${F.crop.icon} ${F.crop.name}<span class="gain">+30%</span><span class="bar"><i style="width:${Dt}%"></i></span>`}else yt=`<kbd>E</kbd>Cosechar ${F.crop.icon} ${F.crop.name}<span class="gain">+1 a despensa</span>`}else if(dn.kind==="door")oi.set(-6.2,2.8,-2.95),yt="<kbd>E</kbd>Entrar en la casa 🛖";else if(dn.kind==="exit")oi.set(60,1.1,62.15),yt="<kbd>E</kbd>Salir a la granja 🌿";else if(dn.kind==="workbench"){oi.set(62.1,1.3,58.2);const F=Uf();vn>=3?(Kt=!0,yt="🏡 ¡Casa al máximo nivel!"):cn>=F?yt=`<kbd>E</kbd>Mejorar casa · nivel ${vn+1}<span class="cost">${F} 🪙</span>`:(Kt=!0,yt=`🛠️ Mejorar a nivel ${vn+1} · faltan ${F-cn} 🪙`)}else if(dn.kind==="homeitem"&&dn.item){const F=Ff.find(je=>je.key===dn.item);F&&(oi.set(60+F.x,1.2,60+F.z),vn<F.level?(Kt=!0,yt=`${F.icon} ${F.label} · requiere nivel ${F.level}`):cn>=F.cost?yt=`<kbd>E</kbd>Construir ${F.icon} ${F.label}<span class="cost">${F.cost} 🪙</span>`:(Kt=!0,yt=`${F.icon} ${F.label} · faltan ${F.cost-cn} 🪙`))}else if(dn.kind==="trough")oi.set(7.75,1.3,2.65),Wi<=0?yt='<kbd>E</kbd>Llenar el comedero<span class="gain">gratis</span>':(Kt=!0,yt=`🌾 Comedero listo en ${Math.ceil(Wi)} s`);else if(dn.kind==="barrel")oi.set(-2.6,1.6,-5.5),bn>=Hn?(Kt=!0,yt=`💧 Pozo lleno (${bn}/${Hn})`):yt=`<kbd>E</kbd>Recoger agua del pozo<span class="gain">+8 💧</span><span class="cost">${bn}/${Hn}</span>`;else if(dn.animal){const F=dn.animal;oi.set(F.x,F.kind==="cow"?2.25:F.kind==="pig"?1.3:1.5,F.z),F.kind==="chicken"?yt='<kbd>E</kbd>Mover gallina a otro corral<span class="cost">📦</span>':F.baby?yt=`<kbd>E</kbd>Mover bebé ${F.kind==="cow"?"ternero":F.kind==="sheep"?"cordero":"lechón"}<span class="cost">${Math.round(F.grow*100)}%</span>`:F.kind==="cow"?F.timer<=0?yt='<kbd>E</kbd>Ordeñar vaca<span class="gain">+14 🪙</span>':yt=`<kbd>E</kbd>Mover vaca · leche en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.kind==="pig"?F.timer<=0?yt='<kbd>E</kbd>Recoger trufa<span class="gain">+12 🪙</span>':yt=`<kbd>E</kbd>Mover cerdo · trufa en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`:F.timer<=0?yt='<kbd>E</kbd>Esquilar oveja<span class="gain">+18 🪙</span>':yt=`<kbd>E</kbd>Mover oveja · lana en ${Math.ceil(F.timer)}s<span class="cost">📦</span>`}else if(dn.kind==="pond")oi.set(Yt.x,.5,Yt.z),Yt.state==="bite"?(Un=!0,yt="<kbd>E</kbd>¡Tira del anzuelo ahora!"):Yt.state==="cast"?(Kt=!0,yt="🎣 Esperando que pique…"):bn<Hn?yt=`<kbd>E</kbd>Recoger agua del estanque<span class="gain">llenar 💧</span><span class="cost">${bn}/${Hn}</span>`:yt="<kbd>E</kbd>Pescar en el estanque 🎣";else if(dn.kind==="dog")oi.set(Nt.x,1.2,Nt.z),yt="<kbd>E</kbd>Acariciar a Toby 🐶";else if(dn.kind==="truck"){oi.set(-11.6,1.8,-.5);const F=Pf(),je=jd();F>0?yt=`<kbd>1</kbd>-<kbd>0</kbd> cargar · <kbd>E</kbd> vender carga<span class="gain">+${je} 🪙</span>`:yt='<kbd>1</kbd>🌾 <kbd>2</kbd>🥕 <kbd>3</kbd>🍓 <kbd>4</kbd>🎃 <kbd>5</kbd>🍈 <kbd>6</kbd>🥚 <kbd>7</kbd>🥛 <kbd>8</kbd>🧶 <kbd>9</kbd>🍄 <kbd>0</kbd>🐟 <span class="cost">cargar</span>'}else if(dn.kind==="hire")oi.set(-10.6,1.9,-3.8),ii.length>=go?(Kt=!0,yt=`👷 Empleados: ${ii.length}/${go} (completo)`):cn>=xo?yt=`<kbd>E</kbd>Contratar empleado ${ii.length}/${go}<span class="cost">${xo} 🪙</span>`:(Kt=!0,yt=`👷 Contratar empleado · faltan ${xo-cn} 🪙`);else if(dn.kind==="pen"&&dn.penId!=null){const F=qs(dn.penId);oi.set(F.gateX,1.8,F.z2+.4),cn>=F.cost?yt=`<kbd>E</kbd>Construir ${F.name}<span class="cost">${F.cost} 🪙</span>`:(Kt=!0,yt=`🪵 ${F.name} · faltan ${F.cost-cn} 🪙`)}else if(dn.kind==="buy"&&dn.penId!=null){const F=qs(dn.penId);oi.set(F.gateX,1.8,F.z2+.4),yt=`<kbd>1</kbd>🐔25 <kbd>2</kbd>🐑45 <kbd>3</kbd>🐄90 <kbd>4</kbd>🐷60 <span class="cost">${Pc(F.id).length}/${Lc(F.id)}</span>`}}if(yt){const F=yt+(Kt?"|s":Un?"|a":"|n");F!==Na&&(Na=F,se.innerHTML=yt.replace(/🪙/g,l),se.classList.toggle("soft",Kt),se.classList.toggle("alert",Un),se.style.display="flex");const je=Vf(oi.x,oi.y,oi.z);se.style.transform=`translate(-50%,-100%) translate(${je.x.toFixed(1)}px,${(je.y-12).toFixed(1)}px)`}else Na!==""&&(Na="",se.style.display="none");for(const F of xn)F.bubble&&ka(F.bubble,F.x,F.kind==="cow"?2.85:F.kind==="pig"?1.45:2,F.z,!Pt&&F.timer<=0&&F.eat<=0);ka(ye,-6.2,vn===1?4.8:6.6,-5.9,!Pt&&vn<3&&cn>=Uf()),ka(wg,-9.4,3.8,-3.8,!Pt&&ii.length<go);const ls=`💧 ${Math.floor(bn)}/${Hn}`;pf.textContent!==ls&&(pf.textContent=ls),ka(pf,-2.6,2.5,-5.5,!Pt);const gp=ui.wheat+ui.carrot+ui.berry+ui.pumpkin+ui.melon,xp=gp>0?`🚚 ${gp}`:"🚚";yf.textContent!==xp&&(yf.textContent=xp),ka(yf,-11.6,2.8,-.5,!Pt);for(const F of Qt)F.g.position.x=F.baseX+Math.sin(jt*F.sp+F.phase)*1.6;for(const F of zd){const je=jt*F.sp+F.ph;F.g.position.set(F.cx+Math.cos(je)*F.r+Math.sin(je*2.3)*.4,.9+Math.sin(je*3)*.25,F.cz+Math.sin(je*1.4)*F.r*.7),F.g.rotation.y=Math.sin(je)*.6;const Dt=Math.sin(jt*22+F.ph)*.85;F.w1.rotation.z=Dt,F.w2.rotation.z=-Dt}if(Of-=V,Of<=0){Of=.5;const F=zf.find(je=>je.life<=0);if(F){const je=-6.2+(vn===1?1.7:1.45),Dt=vn===1?4.52:6.16;F.m.position.set(je+mt(-.08,.08),Dt,-6-.85),F.v.set(mt(-.18,.26),mt(.75,1.05),mt(-.06,.1)),F.max=F.life=mt(2,2.8),F.m.visible=!0}}for(const F of zf){if(F.life<=0){F.m.visible&&(F.m.visible=!1);continue}F.life-=V;const je=on(1-F.life/F.max,0,1);F.m.position.addScaledVector(F.v,V),F.m.scale.setScalar(.2+je*.85),F.mt.opacity=(1-je)*.62,F.life<=0&&(F.m.visible=!1)}for(const F of qc){if(F.life<=0)continue;if(F.life-=V,F.life<=0){F.mesh.visible=!1;continue}F.v.y-=9.5*V,F.mesh.position.addScaledVector(F.v,V);const je=.06;F.mesh.position.y<je&&(F.mesh.position.y=je,F.v.y*=-.35,F.v.x*=.6,F.v.z*=.6),F.mesh.rotation.x+=F.spin.x*V,F.mesh.rotation.y+=F.spin.y*V,F.mesh.rotation.z+=F.spin.z*V,F.mesh.scale.setScalar(Math.max(.005,F.mesh.scale.x*(1-V*.9)))}for(let F=xr.length-1;F>=0;F--){const je=xr[F];if(je.life-=V,je.life<=0){je.el.remove(),xr.splice(F,1);continue}je.pos.y+=je.vel*V,je.vel=Math.max(.25,je.vel-V*.9);const Dt=Vf(je.pos.x,je.pos.y,je.pos.z),yn=1-je.life/je.max,ei=yn<.16?.55+yn/.16*.6:1.15-Math.min(.15,(yn-.16)*.45);je.el.style.transform=`translate(-50%,-50%) translate(${Dt.x.toFixed(1)}px,${Dt.y.toFixed(1)}px) scale(${ei.toFixed(3)})`,je.el.style.opacity=(yn>.7?on((1-yn)/.3,0,1):1).toFixed(2)}if($s<bo.length&&bo[$s].done()){const F=$s===bo.length-1;$s++,Jd(),Ut(F?"¡Objetivo final completado! 🌟":"¡Objetivo completado! 🎉",2.2),Lt.goal()}}Wc=Math.max(0,Wc-b*3.6),Rs=Math.max(0,Rs-b*2.2),v.style.transform=`scale(${(1+Wc*.16).toFixed(3)}) rotate(${(Math.sin(jt*55)*Rs*7).toFixed(2)}deg)`,Da=Math.max(0,Da-b*2.5),N.style.transform=`translateX(-50%) scale(${(1+Da*.07).toFixed(3)})`,$g(),Xc>0&&(Xc-=b,j.style.opacity=on(Xc/.35,0,1).toFixed(2))}return{update:p1,state:()=>({coins:cn,seed:Ar[Ys].id,houseLevel:vn,feedReady:Wi<=0,plots:Tn.map(u=>u.state==="empty"?"empty":`${u.crop.id}:${u.state}:${Math.round(on(u.state==="growing"?u.t/u.crop.grow:1,0,1)*100)}%`),animals:xn.map(u=>`${u.kind}:${u.timer<=0?"ready":Math.ceil(u.timer)}`),eggs:gi.length,player:[Number(Me.x.toFixed(2)),Number(Me.z.toFixed(2))],stats:Qn,goal:$s,day:Math.floor(h/1440)+1,clock:`${String(Math.floor(h%1440/60)).padStart(2,"0")}:${String(Math.floor(h%60)).padStart(2,"0")}`,fishing:Yt.state,pantry:{...Nn}}),dispose:Zd}};function Xw(s){const e=new Set;s.background instanceof Fn&&e.add(s.background),s.environment&&e.add(s.environment),s.traverse(t=>{if(t instanceof ts&&e.add(t),t instanceof _c&&t.skeleton&&e.add(t.skeleton),t instanceof Ec&&e.add(t),"geometry"in t&&t.geometry instanceof hn&&e.add(t.geometry),"material"in t){for(const n of[t.material].flat())if(n instanceof Qi){e.add(n);for(const i of Object.values(n))i instanceof Fn&&e.add(i);if(n instanceof Jn)for(const{value:i}of Object.values(n.uniforms))i instanceof Fn&&e.add(i)}}}),s.clear();for(const t of e)try{t.dispose()}catch(n){console.warn(n)}}function qw(s,e,t){const n=new Hm;n.background=new ft(11458026);const i=new ri(55,t,.05,2e3);i.position.set(0,2.8,9),i.lookAt(0,1,0);const r=new AbortController,o=new Set,a=new Set,c={x:0,y:0,dx:0,dy:0},l=document.createElement("div");l.dataset.gameHud="",l.style.cssText="position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2";function f(m,v){window.addEventListener(m,M=>{l.isConnected&&!l.hidden&&v(M)},{signal:r.signal})}let h;function p(){r.abort(),l.remove(),n.removeFromParent();try{h?.dispose?.()}catch(m){console.warn(m)}Xw(n)}try{if(h=s({scene:n,camera:i,canvas:e,hud:l,keys:o,pressed:a,pointer:c,on:f,signal:r.signal}),typeof h?.update!="function")throw new Error("src/game.ts must return { update(dt) { … } }");if(!n.getObjectByProperty("isLight",!0)){const m=new Fr(16770493,2.3);m.position.set(4,8,3),n.add(new vc(15004927,11575703,1.8),m)}return h.update(0),{api:h,scene:n,camera:i,hud:l,keys:o,pressed:a,pointer:c,dispose:p,failed:!1}}catch(m){throw p(),m}}function Yw(s,e){const{scene:t,camera:n,canvas:i}=e,r=()=>!e.bridge||e.bridge.getActiveCamera()===n,o=()=>qw(s,i,n.aspect);let a=o(),c=a;const l=new it;l.name="Game",t.add(l);const f=new AbortController,{signal:h}=f;function p(){const T=!r();c.hud.hidden!==T&&(c.hud.hidden=T,T&&v());const C=c.scene,I=c.camera;t.background=C.background,t.environment=C.environment,t.fog=C.fog,I.getWorldPosition(n.position),I.getWorldQuaternion(n.quaternion),n.up.copy(I.up),(n.fov!==I.fov||n.zoom!==I.zoom||n.near!==I.near||n.far!==I.far)&&(n.fov=I.fov,n.zoom=I.zoom,n.near=I.near,n.far=I.far,n.updateProjectionMatrix())}function m(){c.pressed.clear(),c.pointer.dx=c.pointer.dy=0}function v(){c.keys.clear(),m()}function M(T){v(),c.scene.removeFromParent(),c.hud.remove(),c=T,l.add(c.scene),i.parentElement.append(c.hud),p()}try{M(a)}catch(T){throw a.dispose(),l.removeFromParent(),T}function x(T){if(T===(c!==a))return;const C=c;M(T?o():a),T||C.dispose(),e.parts.get("game")?.value===R&&e.bridge?.refreshSceneTree()}function g(){const T=c;M(o()),T===a&&(a=c),T.dispose(),e.parts.get("game")?.value===R&&e.bridge?.refreshSceneTree()}function S(T,C){if(!C)return c.keys.delete(T);c.keys.has(T)||(c.keys.add(T),c.pressed.add(T))}function w(T,C){const I=Number(i.parentElement?.dataset.sensitivity)||1;c.pointer.dx+=T*I,c.pointer.dy+=C*I}function y(T){if(document.pointerLockElement===i){c.pointer.x=c.pointer.y=0;return}const C=i.getBoundingClientRect();!C.width||!C.height||(c.pointer.x=(T.clientX-C.left)*2/C.width-1,c.pointer.y=1-(T.clientY-C.top)*2/C.height)}window.addEventListener("summer:walk",T=>{const C=T.detail;if(!C||C.captured===!1)return v();C.captured===!0&&(c.pointer.x=c.pointer.y=0),Number.isFinite(C.dx)&&Number.isFinite(C.dy)&&w(C.dx,C.dy),!(typeof C.code!="string"||typeof C.down!="boolean")&&C.code!=="KeyN"&&(C.code==="MouseLeft"&&C.down?c.pressed.add("MouseLeft"):S(C.code,C.down))},{signal:h}),window.addEventListener("keydown",T=>{if(!r()||T.defaultPrevented||T.isComposing||T.metaKey||T.ctrlKey||T.altKey)return;const C=T.target===window?document.activeElement:T.target;if(!(C!==i&&C!==document.body&&C!==document.documentElement)){if(T.code==="Tab"||T.code==="Escape")return v();T.repeat||T.code==="KeyN"||(S(T.code,!0),(T.code==="Space"||T.code.startsWith("Arrow"))&&T.preventDefault())}},{signal:h}),window.addEventListener("keyup",T=>S(T.code,!1),{signal:h}),window.addEventListener("pointerdown",T=>{T.target!==i||T.button!==0||!r()||(y(T),S("MouseLeft",!0))},{signal:h,capture:!0}),window.addEventListener("pointermove",T=>{T.target!==i||!r()||(y(T),w(T.movementX,T.movementY))},{signal:h,capture:!0}),window.addEventListener("pointerup",T=>{T.button===0&&S("MouseLeft",!1)},{signal:h,capture:!0}),window.addEventListener("pointercancel",v,{signal:h,capture:!0}),window.addEventListener("blur",v,{signal:h}),window.addEventListener("focusin",T=>{T.target!==i&&v()},{signal:h}),window.addEventListener("summer:restart",g,{signal:h}),window.addEventListener("summer:settings",T=>{T.detail?.typing&&v()},{signal:h}),window.addEventListener("summer:scene",T=>{T.detail||v()},{signal:h}),document.addEventListener("visibilitychange",v,{signal:h});const R={collision:!1,testing:()=>c!==a,setMode:x,restart:g,update(T){c.pressed.has("KeyR")&&g(),c.camera.aspect!==n.aspect&&(c.camera.aspect=n.aspect,c.camera.updateProjectionMatrix());try{c.failed||c.api.update(T)}catch(C){throw c.failed=!0,C}finally{m()}p()},state:()=>c.api.state?.()??{},snapshot:()=>({live:a.api.snapshot?.(),test:c!==a,run:c!==a?c.api.snapshot?.():void 0,held:[...c.keys],x:c.pointer.x,y:c.pointer.y}),restore(T){T.live!==void 0&&a.api.restore?.(T.live),T.test&&(M(o()),T.run!==void 0&&c.api.restore?.(T.run));for(const C of T.held??[])c.keys.add(C);c.pointer.x=T.x??0,c.pointer.y=T.y??0},dispose(){f.abort(),c!==a&&c.dispose(),a.dispose(),l.removeFromParent()}};return R}const{cos:Pr,sin:bi,exp:Go,hypot:ud}=Math,Ka=mi.smoothstep;function dg(s,e){return ud((s+14)/24,(e+20)/13)+.027*bi(s*.45)*Pr(e*.32)}function jw(s,e){const t=ud(s,e),n=24*Go(-(((s-51)/34)**2+((e+68)/28)**2))+27*Go(-(((s+75)/42)**2+((e+82)/36)**2))+12*Go(-(((s-74)/36)**2+((e+12)/26)**2))+18*Go(-(((s+57)/28)**2+((e-14)/42)**2))+9*Go(-(((s+1)/24)**2+((e+99)/17)**2)),i=bi(s*.083+e*.017)*Pr(e*.098)+.54*bi(s*.21+e*.056)+.31*bi(e*.17),r=(.22*bi(s*.31+e*.19)+.11*bi(e*.4)+Ka(t,18,90)*(4.9+2.4*i)+n)*Ka(t,1,9),o=2.55*Go(-((s/11)**2+((e-1)/6.9)**2)),a=dg(s,e),c=2.9*(1-Ka(a,.64,1.13)),l=(5.6+.45*i)*(1-Ka(a,.12,.86));return(r+o)*Ka(a,.91,1.3)-c-l}function $w(s,e){const t=new it;t.name="Valley",s.add(t),s.fog=new ga(13097706,26,167);const n=new Fr(16770223,4.1);n.position.set(-40,24.8,-80),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:190}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.045,n.shadow.bias=-25e-5,t.add(n,new vc(13427967,6781264,1.12)),e.shadowMap.enabled=!0,e.shadowMap.type=zh,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;const i=new id;function r(ee,te=!0){const ye=i.load("./summer/"+ee+".png");return ye.wrapS=ye.wrapT=Os,ye.anisotropy=4,te&&(ye.colorSpace=un),ye.repeat.set(72,72),ye}const o=r("grass_albedo"),a=r("grass_normal",!1),c=r("rock_albedo"),l=new fr(360,360,256,256).rotateX(-Math.PI/2),f=l.attributes.position,h=new Float32Array(3*f.count),p=new ft,m=ee=>ee*(.4+.6*Math.abs(ee/180));for(let ee=0;ee<f.count;ee++){const te=m(f.getX(ee)),ye=m(f.getZ(ee)),De=jw(te,ye);f.setXYZ(ee,te,De,ye),l.attributes.uv.setXY(ee,te/360,ye/360);const Ge=.5+.23*bi(te*.34+bi(ye*.54))+.22*Pr(ye*.41+te*.19)+.1*bi(te*1.6+ye*.83);p.setRGB(.62+.7*Ge,1.13+.32*Ge,.38+.19*Ge),p.multiplyScalar(.95+.13*bi(te*.19+Pr(ye*.21))+.12*bi(ye*.092+te*.14)),p.toArray(h,3*ee)}const v=ee=>Math.max(0,Math.min(255,Math.floor(128+Math.sign(ee)*Math.abs(ee)*256/360/(.2+Math.sqrt(.04+Math.abs(ee)/300)))));function M(ee,te){const ye=v(ee)+v(te)*257,De=(ee-f.getX(ye))/(f.getX(ye+1)-f.getX(ye)),Ge=(te-f.getZ(ye))/(f.getZ(ye+257)-f.getZ(ye));return De+Ge<=1?f.getY(ye)*(1-De-Ge)+f.getY(ye+1)*De+f.getY(ye+257)*Ge:f.getY(ye+258)*(De+Ge-1)+f.getY(ye+1)*(1-Ge)+f.getY(ye+257)*(1-De)}l.setAttribute("color",new Sn(h,3)),l.computeVertexNormals();const x=new Yn({map:o,roughness:1,vertexColors:!0});x.onBeforeCompile=ee=>{ee.uniforms.reliefMap={value:a},ee.uniforms.rockMap={value:c},ee.vertexShader=`varying vec3 landPos; varying float slope;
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
      `)};const g=new ct(l,x);g.receiveShadow=!0,g.name="Meadow",t.add(g);let S=1277;const w=()=>(S=Math.imul(S,1664525)+1013904223>>>0)/4294967296,y=[[-11,-7.7,7.9],[-15,-6,5],[13,-16,8.8],[16,-17,6],[-22,-40,8],[22,19,7],[-15,21,9]],R=[[-37,-55,6],[-40,-51,4],[-42,-56,7],[41,-72,7],[44,-72,5],[32,-80,5],[17,-54,6],[20,-50,7]],T=[[-6,-8,1.1],[6,-10,.61],[6.9,-10,.39],[12,-14,.96]],C=[[-8,-7,.86],[12,-13,1.2]],I=[];for(let ee=0;ee<135;ee++){const te=w()*Math.PI*2,ye=32+w()*79,De=ye*bi(te),Ge=ye*Pr(te);if(dg(De,Ge)<1.15||Math.abs(De)<14&&Ge<0)continue;const qe=De>13&&Ge<0||De<-47?R:y;ee<58?qe.push([De,Ge,3+w()*6]):T.push([De,Ge,.5+w()*2.6]),ee%4===0&&C.push([De+2,Ge+1,1.2+w()])}for(const ee of[.41,1.72,2.35,3.81,5.74])for(let te=0;te<12;te++){const ye=ee+w()*.115;I.push([-14+23.4*Pr(ye),-20+12.6*bi(ye),.4+w()*.67])}const P=Array.from({length:8},(ee,te)=>[Pr(te*Math.PI/8),bi(te*Math.PI/8)]);function A(ee,te,ye){const De=ee==="rock_c",Ge=ee==="broad_a",qe=ye.max.y-ye.min.y,he=ye.getCenter(new z),Ae=new Zn,H=[],ge=new z;for(const ke of te){if(ke.material.alphaTest)continue;const Se=ke.geometry.attributes.position;for(let L=0;L<Se.count;L++)ge.fromBufferAttribute(Se,L).applyMatrix4(ke.matrixWorld),!De&&ge.y<=ye.min.y+.125*qe&&Ae.expandByPoint(ge),(De||ge.y<=ye.min.y+qe*(Ge?.36:.155))&&H.push(ge.clone())}Ae.isEmpty()?he.y=ye.min.y:(Ae.getCenter(he),he.y=Ae.min.y);const _=P.map(([ke,Se])=>{let L=1/0,re=-1/0;for(const d of H){const J=d.x-he.x,le=d.z-he.z;if(!De&&!Ge&&J*J+le*le>(.05*qe)**2)continue;const Re=J*ke+le*Se;L=Math.min(L,Re),re=Math.max(re,Re)}const k=qe*.016;return[ke,Se,Math.min(L,-k),Math.max(re,k)]});return{center:he,outline:_}}const N=new Map,D=(ee,te)=>ee*256+te,U=6;function B(ee){const{x:te,z:ye,r:De}=ee,Ge=De+5;for(let qe=Math.floor((te-Ge)/U);qe<=Math.floor((te+Ge)/U);qe++)for(let he=Math.floor((ye-Ge)/U);he<=Math.floor((ye+Ge)/U);he++){const Ae=D(qe,he),H=N.get(Ae);H?H.push(ee):N.set(Ae,[ee])}}const X=(ee,te)=>N.get(D(Math.floor(ee/U),Math.floor(te/U)));function W(ee,te,ye=-1/0,De){const Ge=X(ee,te);if(!Ge)return!1;for(const qe of Ge){if(ye>=qe.top)continue;const he=ee-qe.x,Ae=te-qe.z;if(he*he+Ae*Ae>(qe.r+.28)**2)continue;let H=!0;for(const[ge,_,ke,Se]of qe.planes){const L=he*ge+Ae*_;if(L<ke-.28||L>Se+.28){H=!1;break}}if(H)return!0}return!1}function q(ee,te,ye,De,Ge=!1){const qe=X(ee,te);if(!qe)return!0;for(const{x:he,z:Ae,r:H}of qe){const ge=he-ee,_=Ae-te;if(Ge){if(ge*ge+_*_<(H+.75)**2)return!1}else if(Math.abs(ge*De-_*ye)<3.2+H&&Math.abs(ge*ye+_*De-.4)<3.1+H)return!1}return!0}const j=[],oe=new z,ce=[];function de(ee){if(!(oe.distanceToSquared(ee)<4)){oe.copy(ee);for(const te of ce)te()}}const Ne=new fg;let We=!1;const se=new Set;function me(ee,te){const ye=te.map(()=>w()*Math.PI*2);Ne.load("./summer/"+ee+".glb",({scene:De})=>{De.updateMatrixWorld(!0);const Ge=[],qe=[],he=new Zn;if(De.traverse(re=>{if(!(re instanceof ct))return;const k=re.material;if(We){re.geometry.dispose(),k.map?.dispose(),k.dispose();return}if(se.add(k),re.parent?.name==="lod1"||re.name==="lod1"){qe.push(re);return}Ge.push(re),he.expandByObject(re)}),We||he.isEmpty())return;const Ae=A(ee,Ge,he),H=te.map(([re,k,d],J)=>{const le=d/(he.max.y-he.min.y),Re=ye[J],_e=bi(Re),Ke=Pr(Re),Be=ee==="rock_c",be=ee==="cattails",Ze=M(re,k)-d*(Be?.43:be?.083:.038),Z=new gn;if(Z.scale.setScalar(le),Z.rotation.y=Re,Z.position.set(re,Ze-Ae.center.y*le,k),Z.translateX(-Ae.center.x*le),Z.translateZ(-Ae.center.z*le),Z.updateMatrix(),!be){const ve=Ae.outline.map(([Ue,Xe,tt,Y])=>[Ue*Ke+Xe*_e,Xe*Ke-Ue*_e,tt*le,Y*le]),G=Ue=>Math.max(-ve[Ue][2],ve[Ue][3]),Q=ud(G(0),G(4)),fe=Ze+(he.max.y-Ae.center.y)*le;if(B({x:re,z:k,r:Q,top:fe,planes:ve}),Be||ee==="broad_a"||ee==="fir_c"){const Ue=Q+.42;j.push(new Zn(new z(re-Ue,Ze-.42,k-Ue),new z(re+Ue,fe+.42,k+Ue)))}}return Z.matrix}),ge=new St,_=new Uint8Array(te.length);function ke(re,k){const d=re.material;d.alphaTest&&(d.alphaTest=.65,d.alphaToCoverage=!1,d.color.setRGB(.46,.66,.31),d.metalness=0,d.roughness=1);const J=new ts(re.geometry,d,te.length);return J.name=ee,J.castShadow=J.receiveShadow=!0,t.add(J),()=>{J.count=0;for(let le=0;le<H.length;le++)_[le]===k&&J.setMatrixAt(J.count++,ge.multiplyMatrices(H[le],re.matrixWorld));J.visible=J.count>0,J.instanceMatrix.needsUpdate=!0,J.computeBoundingSphere()}}const Se=[...Ge.map(re=>ke(re,0)),...qe.map(re=>ke(re,1))];function L(re=!1){let k=re;if(qe.length)for(let d=0;d<te.length;d++){const[J,le,Re]=te[d],_e=mi.clamp(Re*6,24,46)+(_[d]?-3:3),Ke=(J-oe.x)**2+(le-oe.z)**2>_e*_e?1:0;Ke!==_[d]&&(_[d]=Ke,k=!0)}if(k)for(const d of Se)d()}L(!0),qe.length&&ce.push(L),e.shadowMap.needsUpdate=!0,window.dispatchEvent(new Event("summer:terrain-ready"))})}return me("broad_a",y),me("fir_c",R),me("rock_c",T),me("bush_a",C),me("cattails",I),{ground:M,blocks:W,clearSite:q,avoidance:j,update:de,dispose(){We=!0,s.remove(t),n.shadow.dispose(),t.traverse(ee=>{ee instanceof ct&&ee.geometry.dispose(),ee instanceof ts&&ee.dispose()});for(const ee of se){for(const te of Object.values(ee))te instanceof Fn&&te.dispose();ee.dispose()}for(const ee of[x,o,a,c])ee.dispose()}}}function Kw(){let s=59304;const e=new Uint8Array(256*256);for(let i=0;i<e.length;i++)s=Math.imul(s,1664525)+1013904223>>>0,e[i]=s>>>24;const t=new jh(e,256,256,Kl);t.wrapS=t.wrapT=Os,t.magFilter=t.minFilter=Ii,t.needsUpdate=!0;function n(i,r){const o=Math.floor(i),a=Math.floor(r),c=o&255,l=o+1&255,f=(a&255)<<8,h=(a+1&255)<<8;let p=i-o,m=r-a;p=p*p*(3-2*p),m=m*m*(3-2*m);const v=e[c+f]+p*(e[l+f]-e[c+f]),M=e[c+h]+p*(e[l+h]-e[c+h]);return(v+m*(M-v))/127.5-1}return{tile:t,noise:n}}function Zw(s){const n=new hn,i=new Float32Array(896*83*3),r=new Uint32Array(896*82*6),{cos:o,sin:a,abs:c,max:l,min:f,exp:h}=Math;for(let p=0;p<896;p++){const m=p*Math.PI*2/896,v=a(m),M=-o(m),x=.86+.14*o(m*3)-c(a(5*m-.42+.46*a(m*9)))*.38,g=1+.21*a(7*m-.6)+.14*a(18*m);for(let S=0;S<=82;S++){const w=175+3.55*S,y=v*w,R=M*w,T=y+s(y*.014,R*.014)*11,C=R+s(R*.011,y*.011)*14;let I=0;for(let W=0,q=.016,j=1;W<5;W++,q*=2.14,j*=.48)I+=(.39-c(s(T*q+3.6*W,C*q+37)))*j;const P=36*g*h(-(((w-246)/45)**2)),A=122*x*h(-(((w-368)/61)**2)),N=f(1,S/10),D=(l(P,A)*(1+I*.41)+I*14)*N-8*(1-N)-48*l(0,1-S*.5),U=p*83+S;if(i[U*3]=y,i[U*3+1]=D,i[U*3+2]=R,S===82)continue;const B=(p+1)%896*83+S,X=(p*82+S)*6;r[X]=U,r[X+1]=B,r[X+2]=B+1,r[X+3]=B+1,r[X+4]=U+1,r[X+5]=U}}return n.setAttribute("position",new Sn(i,3)),n.setIndex(new Sn(r,1)),n.computeVertexNormals(),n}const Jw=`
  varying vec3 p;
  varying vec3 n;
  void main() {
    p = (modelMatrix * vec4(position, 1.)).xyz;
    n = normal;
    gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  }
`,pg=`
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
`,Qw=pg+`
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
`,eS=pg+`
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
`;function tS(s){const{tile:e,noise:t}=Kw(),n={value:0};function i(a){return new Jn({uniforms:{field:{value:e},time:n},vertexShader:Jw,fragmentShader:a})}const r=new ct(new ao(900,36,18),i(Qw));r.material.side=Mi,r.material.depthWrite=!1,r.renderOrder=5,r.name="Clouds";const o=new ct(Zw(t),i(eS));return o.name="High country",s.add(r,o),{update(a){n.value=a},dispose(){s.remove(r,o);for(const a of[r,o])a.geometry.dispose(),a.material.dispose();e.dispose()}}}const eo=-.75;function nS(s,e,t){const n=new ri,i=new zr(640,384,{type:e.extensions.has("EXT_color_buffer_float")?pa:Bs}),r=new St,o={value:0},a={value:new z(0,0,-100)},c={value:0},l=new Jn({uniforms:{glitterTint:{value:new ft(16777215)},lakeTint:{value:new ft(16777215)},clock:o,splash:a,wake:c,image:{value:i.texture},projected:{value:r}},transparent:!0,depthWrite:!1,side:Bi,forceSinglePass:!0,vertexShader:`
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
    `}),f=new ct(new fr(56,34),l);f.name="Lake",f.rotation.x=-Math.PI/2,f.position.set(-14,eo,-20),s.add(f);const h=iS(s,o,a),p=new z;let m=!1,v=-1;const M=new St,x=new z,g=new z,S=new St,w=new Zn().setFromObject(f),y=new St,R=new Cr,T=new Zt,C=new Zt,I=new z,P=new z(0,1,0),A=new Zl;let N=-1/0;function D(U){o.value=U,t.updateWorldMatrix(!0,!1);const B=p.x,X=p.z;p.setFromMatrixPosition(t.matrixWorld);const W=Math.max(.001,U-v),q=Math.hypot(p.x-B,p.z-X)/W,j=eo-p.y,oe=f.visible&&Math.abs(p.x+14)<28&&Math.abs(p.z+20)<17,ce=oe&&j>0;oe&&m!==ce&&v>=0&&q<30&&a.value.set(p.x,p.z,U);const de=oe&&j>-.56&&j<.7&&q<30;if(c.value=mi.damp(c.value,de?Math.min(q*.42,1):0,4,W),v=U,m=ce,h.update(ce?j:0),!f.visible||ce){N=-1/0;return}const Ne=t.matrixWorld,We=t.projectionMatrix;if(U>=N&&!e.shadowMap.needsUpdate&&y.equals(We)){const ye=U-N;if(ye<.2&&M.equals(Ne)||ye<1/30-.001&&p.distanceToSquared(x)<1&&I.setFromMatrixColumn(Ne,2).dot(g)>.993)return}if(A.setFromProjectionMatrix(S.multiplyMatrices(We,t.matrixWorldInverse)),!A.intersectsBox(w))return;n.position.copy(p),n.position.y=2*eo-n.position.y,n.up.setFromMatrixColumn(Ne,1).reflect(P).negate(),I.setFromMatrixColumn(Ne,2).negate().reflect(P),n.lookAt(I.add(n.position)),n.updateMatrixWorld(),n.layers.mask=t.layers.mask,n.near=t.near,n.far=t.far,n.projectionMatrix.copy(We),R.set(P,-eo).applyMatrix4(n.matrixWorldInverse),T.set(R.normal.x,R.normal.y,R.normal.z,R.constant),C.set(Math.sign(T.x),Math.sign(T.y),1,1).applyMatrix4(t.projectionMatrixInverse);const se=T.dot(C);if(se<=1e-4)return;T.multiplyScalar(2/se);const me=n.projectionMatrix.elements;me[2]=T.x,me[6]=T.y,me[10]=T.z+1,me[14]=T.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();const ee=e.getRenderTarget(),te=e.shadowMap.autoUpdate;f.visible=!1,e.shadowMap.autoUpdate=!1;try{e.setRenderTarget(i),e.autoClear||e.clear(),e.render(s,n),M.copy(Ne),y.copy(We),x.copy(p),g.setFromMatrixColumn(Ne,2),r.multiplyMatrices(We,n.matrixWorldInverse),N=U}finally{e.setRenderTarget(ee),e.shadowMap.autoUpdate=te,f.visible=!0}}return{level:eo,update:D,dispose(){h.dispose(),s.remove(f),f.geometry.dispose(),l.dispose(),i.dispose()}}}function iS(s,e,t){const n=new it;n.name="Lake light",n.visible=!1,s.add(n);const r={uniforms:{clock:e,splash:t,surfaceY:{value:eo}},transparent:!0,depthWrite:!1,blending:fc},o=new ga(1669245,.2,20);o.name="Water";const a=new ft(1669245),c=new ft(405582);let l=null;const f=new Jn({...r,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`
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
    `});let h;const p=new Jn({...r,vertexShader:`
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
    `}),m=new ts(new es(.48,1.05,10,12,1,!0),p,48);let v=145;const M=()=>(v=Math.imul(v,1664525)+1013904223>>>0)/4294967296,x=new St;for(let T=0;T<m.count;T++){const C=M()*Math.PI*2,I=Math.sqrt(M()),P=.25+M()*1.25;m.setMatrixAt(T,x.makeScale(P,1,P).setPosition(-15+22*I*Math.cos(C),eo-5,-23+12*I*Math.sin(C)))}m.frustumCulled=!1,n.add(m);const g=new hn,S=new Float32Array(720*3);for(let T=0;T<S.length;T++)S[T]=M();g.setAttribute("position",new Sn(S,3));const w=new Jn({...r,vertexShader:`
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
    `}),y=new Jh(g,w);y.frustumCulled=!1,n.add(y);function R(T){if(T<=0){s.fog===o&&(s.fog=l),n.visible=!1;return}s.fog!==o&&(l=s.fog),s.fog=o,o.color.copy(a).lerp(c,Math.min(1,T/7.2)),o.far=Math.max(10,20-T*1.65),n.visible=!0;const C=s.getObjectByName("Meadow");C instanceof ct?(h||(h=new ct(C.geometry,f),n.add(h)),h.geometry=C.geometry,h.visible=C.visible):h&&(h.visible=!1)}return{update:R,dispose(){R(0),n.removeFromParent(),m.dispose(),m.geometry.dispose(),g.dispose();for(const T of[f,p,w])T.dispose()}}}const da=void 0??{getItem(s){return localStorage.getItem(s)},setItem(s,e){localStorage.setItem(s,e)}},sm={sprint:[[-3.2,-14.9],[-9,-17.8],[-13,-23.5]],slalom:[[-3.2,-14.9],[-9,-21],[-16,-15],[-23,-22],[-28,-17]],circuit:[[-3.2,-14.9],[-13,-13.4],[-23,-16],[-27,-22],[-19,-27],[-9,-27],[-2,-22],[-3.2,-14.9]]},sS=mi.clamp,rm=s=>s.toFixed(2)+"s";function rS(s,e,t,n,i,r){const o=new it;o.name="Lake sparks",o.userData.collision=!1,s.add(o);const a=new Mc(.24),c=new wc(.95,1,48).rotateX(-Math.PI/2),l=new Pn({color:16772523,toneMapped:!1}),f=new Pn({color:16762481,transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1,side:Bi}),h=document.createElement("canvas");h.width=h.height=64;const p=h.getContext("2d"),m=p.createRadialGradient(32,32,0,32,32,32);m.addColorStop(0,"rgba(255,245,187,.95)"),m.addColorStop(.27,"rgba(255,188,88,.63)"),m.addColorStop(1,"rgba(255,145,40,0)"),p.fillStyle=m,p.fillRect(0,0,64,64);const v=new Qo(h);v.colorSpace=un;const M=new Vm({map:v,depthWrite:!1,blending:fc,toneMapped:!1}),x=[1,.52].map(ge=>{const _=new it,ke=new ct(a,l);ke.scale.set(ge,ge*1.48,ge);const Se=new qx(M),L=new ct(c,f);return L.position.y=.07,L.visible=ge===1,_.add(ke,Se,L),_.visible=!1,o.add(_),{beacon:_,jewel:ke,glow:Se,ring:L,size:ge}}),g=new ct(a,l);g.scale.set(.7,1.15,.7),g.visible=!1,o.add(g);const S=new ts(a,l,14),w=new gn;S.frustumCulled=!1,S.visible=!1,o.add(S);let y=1;function R(ge){if(S.visible){if(y+=ge,y>=.64){S.visible=!1;return}for(let _=0;_<S.count;_++){const ke=_*2.4,Se=(.36+2.2*y)*(.86+.26*Math.sin(_));w.position.set(Math.cos(ke)*Se,.85+y*(3.4+Math.sin(_*5))-7*y*y,Math.sin(ke)*Se),w.rotation.set(y*5,ke,y*3),w.scale.setScalar((.64-y)*.46),w.updateMatrix(),S.setMatrixAt(_,w.matrix)}S.instanceMatrix.needsUpdate=!0}}const T=document.createElement("div");T.hidden=!0,T.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);box-sizing:border-box;padding:8px 16px;text-align:center;border-radius:18px;background:#131b20ac;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#ffe3a4;font:600 14px/1.4 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",e.append(T);function C(ge,_="#ffe3a4"){T.hidden!==!ge&&(T.hidden=!ge),T.textContent!==ge&&(T.textContent=ge),T.dataset.accent!==_&&(T.dataset.accent=_,T.style.color=_)}let I="ready",P="sprint",A=!0,N=34,D=N,U=0,B=0,X=0,W=0,q=0,j=!1,oe=0,ce=!1,de=0;const Ne=()=>"summer.rowing.v1."+P;function We(){try{const ge=Number(da.getItem(Ne()));oe=ge>0&&ge<=120?ge:0}catch{oe=0}}We();function se(){I==="rowing"&&i?.finishChallenge(),I="ready",D=N,B=U=W=X=q=de=0,j=ce=!1,e.removeAttribute("data-rowing"),n.setSparkBoost(0),x.forEach(ge=>{ge.beacon.visible=!1}),S.visible=g.visible=!1,T.hidden=!0}function me(ge){const _=ge&&typeof ge=="object"?ge:void 0,ke=_?.route==="slalom"||_?.route==="circuit"?_.route:"sprint",Se=_?.seconds,L=typeof Se=="number"&&Number.isFinite(Se)?sS(Se,3,120):34;(P!==ke||A!==(ge!==!1))&&(P=ke,A=ge!==!1,se(),We()),L!==N&&(D=Math.max(0,D+L-N),N=L)}function ee(){I="rowing",e.setAttribute("data-rowing",""),B=U=X=0,D=N,n.setSparkBoost(0),i?.startChallenge()}function te(ge){const _=r?.location();return A&&!!_&&n.available()&&!n.isAboard()&&!n.canBoard(ge)&&ge.y>=t-.3&&ge.distanceToSquared(_)<=3.5**2}function ye(ge){return I==="rowing"||!te(ge)?!1:(ee(),q=3,!0)}function De(ge){if(I=ge,e.removeAttribute("data-rowing"),W=6,i?.finishChallenge(),j=ge==="success"&&U>0&&(!oe||U<oe),j){oe=U;try{da.setItem(Ne(),String(oe))}catch{}}ge==="timeout"&&n.setSparkBoost(0)}const Ge=new AbortController,{signal:qe}=Ge;function he(){if(!(!A||!n.available()||!n.isAboard())){if(!n.relaunch()){de=2;return}se()}}window.addEventListener("summer:restart",se,{signal:qe}),window.addEventListener("keydown",ge=>{ge.code!=="KeyR"||ge.repeat||ge.isComposing||ge.ctrlKey||ge.altKey||ge.metaKey||ge.defaultPrevented||ge.target instanceof HTMLElement&&ge.target.matches("input,textarea,[contenteditable=true]")||he()},{signal:qe}),window.addEventListener("summer:walk",ge=>{const _=ge.detail;_?.code==="KeyR"&&_.down&&_.captured!==!1&&he()},{signal:qe});function Ae(ge,_,ke,Se,L){if(me(L),!A)return;const re=n.isAboard(),k=n.available()&&!document.hidden;re&&!ce&&(q=4),e.hasAttribute("data-rowing")!==(I==="rowing")&&e.toggleAttribute("data-rowing",I==="rowing"),ce=re,I==="rowing"&&i?.syncChallenge?.(1-D/N);const d=!!L&&!e.hasAttribute("data-racing")&&!e.hasAttribute("data-swing"),J=k?_:0,le=k&&te(Se),Re=r?.location(),_e=!re&&(I==="rowing"||d),Ke=_e||!Re;g.visible=!re&&!n.canBoard(Se)&&(_e||k&&(!!Re||Se.z<-3)),g.visible&&(Ke?g.position.fromArray(n.state().position):g.position.copy(Re),g.position.y+=(Ke?1.36:2.15)+.12*Math.sin(ge*3),g.rotation.y=ge*2);const Be=sm[P],be=Be[B];if(q=Math.max(0,q-J),de=Math.max(0,de-J),X=Math.max(0,X-J),I==="rowing"&&(D=Math.max(0,D-J),B>0&&(U+=J),D||De("timeout")),k&&re&&be&&(I==="ready"||I==="rowing")&&Math.hypot(Se.x-be[0],Se.z-be[1])<1.55){I==="ready"&&ee(),B++,X=.75,n.setSparkBoost(Math.min(B,4)*.75);const Ze=B===Be.length;window.dispatchEvent(new CustomEvent("summer:spark",{detail:{collected:B,final:Ze}})),S.position.set(be[0],t,be[1]),S.visible=!0,y=0,Ze&&De("success")}if(R(_),x.forEach(({beacon:Ze,jewel:Z,glow:ve,ring:G,size:Q},fe)=>{const Ue=Be[B+fe];if(Ze.visible=!!Ue&&(I==="ready"&&(re||d)||I==="rowing"),!Ze.visible)return;Ze.position.set(Ue[0],t,Ue[1]);const Xe=Math.sin(ge*4+fe*1.5);Z.position.y=ve.position.y=1.12+.16*Xe,Z.rotation.set(.23*Math.sin(ge),ge*2,0),ve.scale.setScalar((2.3+.25*Xe)*Q),G.scale.setScalar(1.39+.13*Xe)}),!k){T.hidden=!0;return}if(de)return C("Clear the launch spot to retry","#ffc1a5");if(I==="success"||I==="timeout")if(W-=_,W<=0)se();else{const Ze=re?"   ·   R to retry":le?"   ·   E to retry":"";return I==="timeout"?C("Time’s up"+Ze,"#ffc1a5"):C((j?"Personal best   ":"Finished   ")+rm(U)+Ze,"#baffcf")}if(I==="rowing"){let Ze="";if(!re)Ze=n.canBoard(Se)?"":"Reach the boat";else{const[Z,ve]=Be[B],G=n.state().heading,Q=Math.atan2(Se.x-Z,Se.z-ve)-G,fe=Math.atan2(Math.sin(Q),Math.cos(Q));Ze=Math.abs(fe)>.51?fe>0?"← Left":"Right →":X?"Boost":""}return C([B+" / "+Be.length,Math.ceil(D)+"s",Ze].filter(Boolean).join("   ·   "),D<=6?"#ffc1a5":"#ffe3a4")}if(le)return C("E   ·   Start the rowing challenge");if(re&&q)return C("Row through the gold spark"+(oe?"   ·   Best "+rm(oe):""));C("")}function H(){return{phase:I,route:P,seconds:N,remaining:D,elapsed:U,collected:B,feedback:X,resultTime:W,showIntro:q,wasAboard:ce,record:j}}return{collision:!1,talk:ye,update:Ae,reset:se,snapshot:H,state:()=>({phase:I,route:P,enabled:A,collected:B,total:sm[P].length,remaining:D,elapsed:U,best:oe}),restore(ge){I=ge.phase,P=ge.route??"sprint",N=ge.seconds??34,D=ge.remaining??N,U=ge.elapsed??0,B=ge.collected,X=ge.feedback,W=ge.resultTime,q=ge.showIntro,ce=ge.wasAboard??n.isAboard(),j=ge.record??!1,We(),S.visible=g.visible=!1,x.forEach(_=>{_.beacon.visible=!1}),e.toggleAttribute("data-rowing",I==="rowing"),I==="rowing"?(i?.syncChallenge?.(1-D/N),n.setSparkBoost(Math.min(B,4)*.75)):i?.finishChallenge()},dispose(){Ge.abort(),e.removeAttribute("data-rowing"),o.removeFromParent(),T.remove(),S.dispose(),a.dispose(),c.dispose(),l.dispose(),f.dispose(),M.dispose(),v.dispose()}}}const hd={fieldstone:[2,9011053,.688],plaster:[2,14276050,.548],planks:[2,8282958,.701],rooftiles:[2.6,9392690,.85],brick:[2,8544588,.937],metal:[1,4144960,.354],concrete:[2,9012868,.989],paving:[1.96,9801347,.74]},Du=["base","walls","wood","roof"],oS=new id;function aS(s){const[e,t,n]=hd[s],i=new Zt(1,1,1,0),r=new ft(t);let o=2;function a(f){const h=oS.load("./summer/materials/"+s+"_"+f+".png",()=>{--o===0&&i.set(r.r,r.g,r.b,1)});return f==="albedo"&&(h.colorSpace=un),h.wrapS=h.wrapT=Os,h.anisotropy=s==="planks"?8:4,h}const c=s==="metal"?.58:0,l=c?.18:s==="plaster"?.46:.78;return{albedo:a("albedo"),shape:a("shape"),response:i,meters:e,roughness:n,metal:c,relief:l}}const om=new Map;function yc(s){const e=om.get(s)??aS(s);return om.set(s,e),e}function cS(s,e=16777215){const t=yc(s),n=new Yn({color:e,map:t.albedo,normalMap:t.shape,roughness:t.roughness,metalness:t.metal,normalScale:new rt(t.relief,t.relief)});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",Ft.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.z = sqrt(max(.001, 1. - dot(mapN.xy,mapN.xy))); mapN.xy *= normalScale;"))},n}const Vl={cottage:["fieldstone","plaster","planks","rooftiles"],brick:["fieldstone","brick","planks","rooftiles"],timber:["fieldstone","planks","planks","rooftiles"],stone:["paving","fieldstone","planks","metal"],industrial:["paving","concrete","metal","metal"]};function lS(){Vl.cottage.forEach(yc);const s=setTimeout(()=>Object.keys(hd).forEach(yc),1200);return()=>clearTimeout(s)}const Nu=new WeakMap;function fS(s,e="cottage",t,n){const r=(Object.hasOwn(Vl,e)?Vl[e]:Vl.cottage).map((c,l)=>{const f=t?.[Du[l]];return yc(f&&Object.hasOwn(hd,f)?f:c)});Object.assign(s,{summerTextures:r.flatMap(({albedo:c,shape:l})=>[c,l])});const o=Nu.get(s)??{},a=(c,l)=>{o[c]?o[c].value=l:o[c]={value:l}};a("finishPaint",n??Array.from({length:9},()=>new ft)),a("finishMeters",r.map(c=>c.meters)),r.forEach((c,l)=>{a("base"+l,c.albedo),a("relief"+l,c.shape),a("average"+l,c.response);const f=t?.[Du[l]]?.75:[.33,.34,.08,.05][l];a("tile"+l,new Zt(c.roughness,c.metal,c.relief,f))}),!Nu.has(s)&&(Nu.set(s,o),s.onBeforeCompile=c=>{Object.assign(c.uniforms,o);let l="",f="";Du.forEach((p,m)=>{l+=`uniform sampler2D base${m}, relief${m};
        uniform vec4 average${m}, tile${m};
`,f+=`if (abs(vFinish - ${m+1}.) < .5) {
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
`});const h=`varying vec2 vMeters; varying float vFinish;
`;c.vertexShader=`
      attribute vec3 finishUv;
      attribute vec2 finishStyle;
      uniform vec3 finishPaint[9];
      uniform float finishMeters[4];
    `+h+c.vertexShader.replace("#include <begin_vertex>",`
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
    `),c.fragmentShader=l+h+c.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 grain = vec2(0.);
        float finishRoughness = roughness, finishMetal = metalness;
        ${f}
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
      `)})}const Za=[[0,-1.86],[.39,-1.49],[.68,-.92],[.78,-.24],[.76,.46],[.63,1.13],[.45,1.58],[-.45,1.58],[-.63,1.13],[-.76,.46],[-.78,-.24],[-.68,-.92],[-.39,-1.49]];function uS(s,e,t,n,i){const r=new it;r.name="Rowboat";const o=new z(1.9,e,-12.6),a=1.25;for(let Z=0;Z<10&&!Se(o.x,o.z,a,!0);Z++)o.x-=.3*Math.sin(a),o.z-=.3*Math.cos(a);r.position.copy(o),r.rotation.order="YXZ",r.rotation.y=a;const{albedo:c,shape:l}=yc("planks"),f=new Yn({map:c,color:2262916,roughness:.7}),h=new Yn({color:"#d4ab71",map:c,bumpMap:l,bumpScale:.013,roughness:.64}),p=new Yn({color:"#795035",map:c,bumpMap:l,bumpScale:.017,roughness:.87}),m=new Yn({color:"#b58250",map:c,bumpMap:l,bumpScale:.014,roughness:.78}),v=new Yn({color:"#e1cc9b",map:c,roughness:.75}),M=[[.57,.78,-.3,.05],[.78,.89,-.08,.06],[.89,.94,.14,.08],[.91,.95,.18,.08],[.97,.99,.38,.17],[1,1,.43,.17],[.91,.94,.43,.17],[.87,.92,.37,.17],[.68,.81,.105,0]],x=[];for(const[Z,ve,G,Q]of M)for(const[fe,Ue]of Za)x.push(fe*Z,G+Q*(Math.abs(Ue)/1.86)**2,Ue*ve);const g=new hn,S=[],w=[],y=Za.length,R=[0];for(let Z=0;Z<y;Z++){const[ve,G]=Za[Z],[Q,fe]=Za[(Z+1)%y];R.push(R[Z]+Math.hypot(Q-ve,fe-G))}const T=[.07,.3,.58,.65,.93,1.1,1.29,1.46,2.01];for(const[Z,ve]of[0,0,4,0,1,1,1,2].entries()){const G=S.length;for(let Q=0;Q<y;Q++){const fe=Z*y+Q,Ue=Z*y+(Q+1)%y;S.push(fe,fe+y,Ue+y,fe,Ue+y,Ue);const Xe=4*R[Q]/R[y],tt=4*R[Q+1]/R[y],Y=T[Z],ze=T[Z+1];w.push(Xe,Y,Xe,ze,tt,ze,Xe,Y,tt,ze,tt,Y)}g.addGroup(G,S.length-G,ve)}for(const[Z,ve,G]of[[0,-.3,0],[M.length-1,.105,3]]){const Q=x.length/3;x.push(0,ve,0);const fe=S.length;for(let Ue=0;Ue<y;Ue++){const Xe=Z*y+Ue,tt=Z*y+(Ue+1)%y;Z===0?S.push(Q,Xe,tt):S.push(Q,tt,Xe)}for(const Ue of S.slice(fe))w.push(x[3*Ue+2]/1.9,x[3*Ue]/.42);g.addGroup(fe,S.length-fe,G)}g.setAttribute("position",new Jt(x,3)),g.setIndex(S),g.computeVertexNormals();const C=g.toNonIndexed();C.setAttribute("uv",new Jt(w,2));const I=[f,h,p,m,v],P=new ct(C,I);P.name="Painted hull",r.add(P);const A=[];function N(Z,ve,G,Q,fe,Ue,Xe,tt=r){const Y=new ur(fe,Ue,Xe),{position:ze,normal:pe,uv:Pe}=Y.attributes,nt=fe>Xe;for(let ht=0;ht<ze.count;ht++){const Et=nt?ze.getX(ht):ze.getZ(ht),Qt=nt?ze.getZ(ht):ze.getX(ht),It=ze.getY(ht),Rt=Math.abs(nt?pe.getX(ht):pe.getZ(ht))>.5,Vt=Math.abs(pe.getY(ht))<.5;Pe.setXY(ht,(Rt?Qt:Et)/1.8+ve*1.7+Q*.48,(Vt?It+Qt:Qt)/.37+ve*2.1+Q*.65)}A.push(Y);const Qe=new ct(Y,Z);Qe.position.set(ve,G,Q),tt.add(Qe)}for(const[Z,ve,G]of[[-.71,1.17,.28],[.15,1.37,.33],[1.1,.99,.26]])N(p,0,.245,Z,ve,.045,G*.65),N(m,0,.3,Z,ve,.074,G);for(const[Z,ve]of[[-.32,1.45],[-.16,2.04],[0,2.39],[.16,2.04],[.32,1.45]])N(h,Z,.12,-.015,.148,.033,ve);const D=new tf;D.moveTo(.68,-.027),D.lineTo(.91,-.081),D.quadraticCurveTo(1.35,-.13,1.43,-.089),D.quadraticCurveTo(1.48,0,1.43,.089),D.quadraticCurveTo(1.35,.13,.91,.081),D.lineTo(.68,.027),D.closePath();const U=new bc(D,{depth:.022,bevelThickness:.008,bevelSize:.008,bevelSegments:1,curveSegments:5}).translate(0,0,-.011).rotateX(Math.PI/2),B=new es(.022,.029,1.37,10).rotateZ(-Math.PI/2);for(const Z of[U,B]){const{position:ve,uv:G}=Z.attributes;for(let Q=0;Q<ve.count;Q++)G.setXY(Q,ve.getX(Q)/1.8+.22,Z===B?G.getX(Q)*.32:ve.getZ(Q)/.37+.25)}const X=[-1,1].map(Z=>{const ve=new it;ve.name="Oar",ve.rotation.order="YXZ";const G=new ct(B,p);return G.position.x=.12,ve.add(G,new ct(U,h)),r.add(ve),N(p,Z*.755,.451,.09,.087,.052,.17),{pivot:ve,side:Z}}),W=new AbortController,{signal:q}=W,j=document.createElement("div");j.style.cssText="position:absolute;bottom:56px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);padding:6px 13px;border-radius:24px;background:#100f0b9f;box-shadow:inset 0 0 0 1px #ffffff22;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fffdf5;font:500 12px/18px -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none",j.hidden=!0,t.append(j),s.add(r);let oe="";function ce(Z){if(Z!==oe&&(oe=Z,j.hidden=!Z,!!Z)){j.style.bottom=de?"10px":"54px",j.replaceChildren();for(const ve of Z.split("|")){const[G,Q]=ve.split(":"),fe=document.createElement("kbd");fe.style.cssText="margin-right:5px;padding:2px 5px;box-shadow:inset 0 0 0 1px #ffffff33;background:#ffffff1a;border-radius:5px;font:600 11px -apple-system,system-ui,sans-serif",j.childNodes.length&&(fe.style.marginLeft="12px"),fe.textContent=G,j.append(fe,Q)}}}let de=!1,Ne=0,We=0,se=0,me=0,ee=0,te=!1,ye=!1,De=!1,Ge=!1,qe=0,he=0;const Ae=()=>te&&!ye&&!De&&!t.hasAttribute("data-hand")&&!t.hasAttribute("data-racing")&&!t.hasAttribute("data-swing")&&!t.hasAttribute("data-direction");window.addEventListener("summer:locomotion",Z=>{const ve=Z.detail;ye=!!ve?.underwater,De=!!ve?.flying},{signal:q});function H(Z){return!de&&!De&&!ye&&Math.hypot(Z.x-r.position.x,Z.z-r.position.z)<=2.85&&Math.abs(Z.y-e)<1.65}function ge(Z,ve){const G=Z-r.position.x,Q=ve-r.position.z;if(G*G+Q*Q>5)return!1;const fe=Math.cos(r.rotation.y),Ue=Math.sin(r.rotation.y),Xe=G*fe-Q*Ue,tt=G*Ue+Q*fe,Y=tt-mi.clamp(tt,-1.02,.72);return Xe*Xe+Y*Y<1.07*1.07}const _=new z;function ke(Z){if(!de)return!1;let ve=!1,G=!1;e:for(let Q=1.32;Q<2.85;Q+=.24)for(let fe=0;fe<18;fe++){const Ue=r.rotation.y+fe*Math.PI/9,Xe=r.position.x+Math.cos(Ue)*Q,tt=r.position.z-Math.sin(Ue)*Q,Y=n(Xe,tt);if(!(ge(Xe,tt)||Y>e+1.1||i(Xe,tt,Math.max(Y,e-1.3),1.62))){if(Y>=e){Z.set(Xe,Y,tt),G=!0;break e}ve||(_.set(Xe,Math.max(Y,e-1.3),tt),ve=!0)}}return!G&&!ve?!1:(G||Z.copy(_),de=!1,t.removeAttribute("data-riding"),Ne=We=me=ee=0,!0)}function Se(Z,ve,G,Q=!1){const fe=Math.sin(G),Ue=Math.cos(G);for(const[Xe,tt]of Za){const Y=Z+.8*(Xe*Ue+tt*fe),ze=ve+.8*(tt*Ue-Xe*fe);if(n(Y,ze)>=e-.23||!Q&&i(Y,ze,e-.3,1.6))return!1}return!0}function L(Z){const{position:ve,interact:G,throttle:Q,steer:fe,dt:Ue}=Z;if(te=Z.active,Ge=H(ve),G&&Ae()){if(Ge)de=!0,t.setAttribute("data-riding","");else if(de){if(ke(ve))return;qe=2}}if(de){if(Ae()){ee=fe,me=mi.damp(me,Math.max(Math.abs(Q),Math.abs(fe)*.7),6,Ue);const Xe=(5.4+.55*We)*me,tt=se;se+=Ue*(Q<0?-1:1)*Xe;const Y=fe?Math.PI:2*Math.PI;me>.28&&Math.floor(tt/Y)!==Math.floor(se/Y)&&window.dispatchEvent(new CustomEvent("summer:oar",{detail:me})),Ne=mi.damp(Ne,Q*(Q<0?2.05:3.8+We),2.2,Ue);const ze=r.rotation.y-fe*(1.1+Math.abs(Ne)*.14)*Ue,pe=r.position.x-Math.sin(ze)*Ne*Ue,Pe=r.position.z-Math.cos(ze)*Ne*Ue;(Math.abs(Ne)>.002||fe)&&(Se(pe,Pe,ze)?(r.position.x=pe,r.position.z=Pe,r.rotation.y=ze,he=0):(Q>0&&(he=1.25),Ne=0,fe&&Se(r.position.x,r.position.z,ze)&&(r.rotation.y=ze)))}else Ne=ee=me=0;return qe=Math.max(0,qe-Ue),he=Math.max(0,he-Ue),ve.set(r.position.x,r.position.y+.2,r.position.z),r.rotation.y}}const re=new wc(.84,1,18).rotateX(-Math.PI/2),k=new Pn({color:15335423,transparent:!0,opacity:.42,depthWrite:!1}),d=new ts(re,k,40);d.frustumCulled=!1,d.count=0,s.add(d);const J=Array.from({length:40},()=>({x:0,z:0,dx:0,dz:0,age:2})),le=new gn;let Re=0,_e=0,Ke=0;function Be(Z){const ve=mi.clamp(Z-Ke,0,.1);if(Ke=Z,de&&me>.15&&Z-_e>.064){_e=Z;const Q=Math.sin(r.rotation.y),fe=Math.cos(r.rotation.y);for(const{pivot:Ue,side:Xe}of X){const tt=Ue.rotation.z<-.29,Y=Xe*(tt?1.94:.61),ze=tt?-.32*Math.sin(se):1.3,pe=J[Re++%J.length];pe.x=r.position.x+Y*fe+ze*Q,pe.z=r.position.z-Y*Q+ze*fe,pe.dx=fe*Xe*.38+Q*Ne*.12,pe.dz=-Q*Xe*.38+fe*Ne*.12,pe.age=0}}let G=0;for(const Q of J){if(Q.age>=1.2)continue;Q.age+=ve;const fe=Math.min(1,Q.age/1.2);le.position.set(Q.x+Q.dx*fe,e+.045,Q.z+Q.dz*fe),le.scale.setScalar((.055+fe*.72)*(1-fe)),le.updateMatrix(),d.setMatrixAt(G++,le.matrix)}d.count=G,d.visible=G>0,G&&(d.instanceMatrix.needsUpdate=!0)}function be(){de=Ge=!1,r.position.copy(o),r.rotation.y=a,Ne=We=me=se=ee=qe=he=0;for(const Z of J)Z.age=2;d.count=0,d.visible=!1,t.removeAttribute("data-riding"),ce("")}function Ze(){if(!de||!Ae())return!1;const Z=Math.sin(a),ve=Math.cos(a);for(let G=0;G<=8;G++){const Q=o.x-G*.45*Z,fe=o.z-G*.45*ve;if(Se(Q,fe,a))return be(),r.position.set(Q,e,fe),de=!0,t.setAttribute("data-riding",""),!0}return!1}return window.addEventListener("summer:restart",be,{signal:q}),{control:L,canBoard:H,disembark:ke,reset:be,available:Ae,relaunch:Ze,blocks:(Z,ve,G=e,Q=1.62)=>!de&&G+Q>e-.49&&G<e+.58&&ge(Z,ve),isAboard:()=>de,setSparkBoost(Z){We=Z},snapshot:()=>({aboard:de,position:r.position.clone(),heading:r.rotation.y,speed:Ne,stroke:se,effort:me,steer:ee,sparkBoost:We,underwater:ye,flying:De}),restore(Z){for(const ve of J)ve.age=2;d.count=0,d.visible=!1,qe=he=0,r.position.copy(Z.position),r.rotation.y=Z.heading,t.toggleAttribute("data-riding",Z.aboard),{aboard:de,speed:Ne,stroke:se,effort:me,steer:ee,sparkBoost:We=0,underwater:ye=!1,flying:De=!1}=Z},state:()=>({aboard:de,position:r.position.toArray(),heading:r.rotation.y}),update(Z,ve=!1){t.hasAttribute("data-riding")!==de&&t.toggleAttribute("data-riding",de),Ae()?ce(de?qe?"S:Back into open water":he?"S:Reverse|A/D:Steer|E:Get out":"W/S:Row|A/D:Steer|E:Get out"+(ve||t.clientWidth<410?"":"|Tab:Chat"):Ge?"E:Board rowboat":""):ce(""),r.position.y=e+.025*Math.sin(Z*1.35),r.rotation.x=.017*Math.sin(Z*1.1+.4),r.rotation.z=.024*Math.sin(Z*1.48)-(de?ee*me*.022:0);for(const{pivot:G,side:Q}of X)if(de){const fe=se+(Q*ee>0?Math.PI:0);G.position.set(Q*.766,.47,.09),G.rotation.y=(Q<0?Math.PI:0)+Q*Math.sin(fe)*me*.58,G.rotation.z=-.14-Math.cos(fe)*me*.3}else G.position.set(Q*.415,.378,.61),G.rotation.y=Math.PI/2,G.rotation.z=0;Be(Z)},dispose(){W.abort(),t.removeAttribute("data-riding"),s.remove(r,d),re.dispose(),k.dispose(),d.dispose(),g.dispose(),j.remove(),C.dispose();for(const Z of A)Z.dispose();U.dispose(),B.dispose();for(const Z of I)Z.dispose()}}}const hS=`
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
`,dS=`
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
`;function pS(s,e){const t={value:0},n=new Jn({vertexShader:hS,fragmentShader:dS,side:Bi,uniforms:{time:t}});let i=32201;const r=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,o=[];for(let f=0;f<155;f++){const h=2.4+r()*27,p=r()*2*Math.PI,m=Math.cos(p)*h,v=Math.sin(p)*h,M=r(),x=2+Math.floor(r()*6);for(let g=0;g<x;g++){const S=m+r()-.5,w=v+r()-.5,y=e(S,w);y<-.15||Math.hypot(e(S+.2,w)-y,e(S,w+.2)-y)>.095||o.push(S,y-.06,w,.24+r()*.21,r()*.44-.14,r()*.4-.2,.04+.026*r(),r()<.8?M:r())}}const a=new Kv;a.setAttribute("position",new Jt([-1,0,0,1,0,0,-1,1,0,1,1,0,-1,1,-1,1,1,-1,-1,1,1,1,1,1],3)),a.setIndex([0,1,2,2,1,3,4,5,6,6,5,7]);const c=new cy(new Float32Array(o),8);a.setAttribute("root",new ro(c,4,0)),a.setAttribute("tilt",new ro(c,4,4)),a.instanceCount=o.length/8,a.boundingSphere=new vs(new z,35);const l=new ct(a,n);return l.name="Wildflowers",s.add(l),{update(f){t.value=f},dispose(){l.removeFromParent(),a.dispose(),n.dispose()}}}const Il=[{id:"day",name:"Daylight",sky:"#4685ca,#bdeaff 58%,#7ca53f",glitter:16777215,water:16777215},{id:"sunset",name:"Afterglow",sky:"#524390,#ff8372 48%,#ffd179 60%,#77334b",lamp:16756313,power:4.2,high:13612799,low:13267802,fill:1.05,fog:16298135,near:18,far:146,glitter:16756075,water:15113398},{id:"mist",name:"Sea mist",sky:"#86a0b6,#edf1ec 54%,#356e6a",lamp:15068662,power:1.25,high:15070463,low:8033938,fill:1.55,fog:13426656,near:7,far:74,glitter:7439505,water:12054516},{id:"aurora",name:"Aurora",sky:"#160d3f,#384e9a 25%,#66edbb 54%,#12274d",lamp:9554431,power:1.02,high:9545206,low:5724040,fill:.6,fog:2704498,near:20,far:128,glitter:8637183,water:7370406}],mS=`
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
`,gS=`
  {
    vec3 day = gl_FragColor.rgb;
    float snowLight = smoothstep(.40,.89,day.g);
    vec3 dusk = day*vec3(.84,.32,.22) + vec3(.128,.042,.12) + vec3(.14,.068,.03)*snowLight;
    vec3 night = day*vec3(.047,.093,.22) + vec3(.006,.014,.042) + vec3(.01,.052,.08)*snowLight;
    vec3 pearl = mix(day*vec3(.48,.71,.84),vec3(.60,.74,.74),.90);
    gl_FragColor.rgb = day*summerSky.x + dusk*summerSky.y + pearl*summerSky.z + night*summerSky.w;
  }
`;function xS(s,e){const t=e.parentElement,n=new AbortController,i=new Zt(1,0,0,0),r=new Map;let o=!1,a=0,c=-1,l=-1,f=0,h=!0;function p(R,T,C){const I=s.getObjectByName(R);if(!(I instanceof ct)||r.has(I))return;const P=I.material;if(!(P instanceof Jn))return;const A=P.fragmentShader,N="#include <colorspace_fragment>";if(!A.includes(C)||!A.includes(N))return;P.uniforms.summerSky={value:i};const D=`uniform vec4 summerSky;
`+A.replace(N,T+`
`+N);P.fragmentShader=D,P.needsUpdate=!0,r.set(I,()=>{P.fragmentShader===D&&(P.fragmentShader=A,delete P.uniforms.summerSky,P.needsUpdate=!0)})}function m(){for(const[R,T]of r)R.parent||(T(),r.delete(R));p("Clouds",mS,"float cover = smoothstep"),p("High country",gS,"vec3 mist = mix"),p("Wildflowers",`
      gl_FragColor.rgb *= summerSky.x + summerSky.y*vec3(1.,.62,.43)
         + summerSky.z*vec3(.63,.74,.81) + summerSky.w*vec3(.12,.24,.42);
    `,"vec3 paint = tint;"),h=!1,c=-1}function v(){const R=s.getObjectByName("Valley"),T=R?.children.find(P=>P instanceof Fr),C=R?.children.find(P=>P instanceof vc);if(!(T instanceof Fr&&C instanceof vc))return;const I={lamp:T.color.clone(),power:T.intensity,high:C.color.clone(),low:C.groundColor.clone(),fill:C.intensity};return{group:R,apply(P){const A=Il[P],N=A.id==="day"?I:A;T.color.set(N.lamp),T.intensity=N.power,C.color.set(N.high),C.groundColor.set(N.low),C.intensity=N.fill}}}let M,x,g;function S(R){if(h&&(m(),M?.group?.parent||(M=v())),s.fog instanceof ga&&s.fog.name!=="Water"&&s.fog!==x&&(x=s.fog,g={fog:x.color.clone(),near:x.near,far:x.far},c=-1),c===R)return;const T=Il[R];M?.apply(R);const C=T.id==="day"?g:T;x&&C&&(x.color.set(C.fog),x.near=C.near,x.far=C.far);const I=s.getObjectByName("Lake");if(I instanceof ct&&I.material instanceof Jn){const P=I.material.uniforms;P.glitterTint?.value.set(T.glitter),P.lakeTint?.value.set(T.water)}i.set(0,0,0,0).setComponent(R,1),c=R}function w(){}const y=R=>{["Valley","Lake","Clouds","High country","Wildflowers"].includes(R.child.name)&&(h=!0)};return s.addEventListener("childadded",y),s.addEventListener("childremoved",y),window.addEventListener("blur",w,{signal:n.signal}),window.addEventListener("summer:walk",R=>{const{code:T,down:C,captured:I}=R.detail??{};if(I===!1||t.hasAttribute("data-hand")||o)return void 0},{signal:n.signal}),{update(R,T){o=R;const C=Math.max(0,Il.findIndex(I=>I.id===T));(C!==a||C===l||performance.now()>f)&&(l=-1),a=C,S(l>=0?l:a)},state:()=>Il[a].id,dispose(){n.abort(),s.removeEventListener("childadded",y),s.removeEventListener("childremoved",y),c>0&&S(0);for(const R of r.values())R();r.clear()}}}const{sin:Uu,cos:vS,PI:ku,hypot:yS}=Math,am=30;function _S(s,e,t,n){let i;return{collision:!1,update(r,o,a){if(a!==!0){i?.dispose(),i=void 0;return}i??=cm(s,e,t,n),i.update(r,o)},state:()=>i?.state()??null,save:()=>i?.save(),resume(r){i??=cm(s,e,t,n),i.resume(r)},dispose(){i?.dispose()}}}function cm(s,e,t,n){const i=new it;i.name="Sky relay",i.userData.collision=!1;const r=[0,3,-3,-1,6,0].map((re,k)=>new z(re,am,30-k*21)),o=r.length-1,a=new Yn({color:6903148,flatShading:!0}),c=new Yn({color:8761973,flatShading:!0}),l=new Pn({color:16764248}),f=new Pn({color:16775900}),h=new Pn({color:5893628}),p=new Mc(1),m=new ea(1,.018,5,40),v=new es(1,1.04,.42,12),M=new es(1,.5,2.6,12),x=new it,g=[4.9,4.8,4.45,4,3.7,3.35];for(const[re,k]of r.entries()){const d=new it,J=g[re];d.position.copy(k);const le=new ct(M,a),Re=new ct(v,c);Re.position.y=-.21,Re.scale.set(J,1,J),le.position.y=-1.72,le.scale.set(J*1.04,1,J*1.04);const _e=new ct(m,re===o?l:f);_e.scale.setScalar(J*.89),_e.rotation.x=ku/2,d.add(le,Re,_e);for(let Ke=0;Ke<8;Ke++){const Be=Ke*ku/4,be=new ct(p,Ke%4===0?h:a);be.position.set(vS(Be)*J*.45,-2.5,Uu(Be)*J*.45),be.scale.set(1.24,2+.8*Uu(re*19+Ke*4),1.24),d.add(be)}i.add(d)}const S=new ct(p,l),w=new ct(m,f);S.scale.set(.48,.95,.48),w.scale.setScalar(1.08),x.add(S,w);const y=new ct(m,h);y.rotation.x=ku/2;const R=new ct(new es(.044,.024,1,6),h),T=new z(0,1,0),C=new z;i.add(x,y,R),s.add(i);const I=t.parentElement,P=document.createElement("div");P.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);color:#fff;white-space:nowrap;text-align:center;background:#0e1823ae;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);padding:9px 16px;border-radius:24px;font:550 14px/1.25 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none",I.append(P);const A=new AbortController,N={signal:A.signal};let D="available",U=!1,B=0,X=0,W,q=0,j=!1,oe=0,ce=!1;const de="summer.swing.relay.v1";try{oe=Number(da.getItem(de))||0}catch{}const Ne=r[0].clone(),We=Ne.clone(),se=Ne.clone();let me=0,ee=0,te=0,ye=0,De=1;const Ge=()=>n.riding()||I.hasAttribute("data-rowing")||I.hasAttribute("data-hand")||I.hasAttribute("data-direction"),qe=re=>re.toFixed(2)+"s";function he(){if(W){const re=n.snapshot();n.restore({...W,nativeCapture:re.nativeCapture,keys:[],playing:re.playing}),W=void 0}D="available",j=!1,I.removeAttribute("data-swing"),R.visible=!1}function Ae(){if(D=B===o?"finished":"ready",q=0,B===o){if(ce=!oe||X<oe,ce){oe=X;try{da.setItem(de,String(oe))}catch{}}return}We.copy(Ne),se.subVectors(r[B+1],We),De=se.length()/21.5,se.normalize(),x.position.copy(We).addScaledVector(se,9*De),x.position.y+=7+1.25,y.position.copy(r[B+1]),y.position.y+=.1}function H(){W??=n.snapshot(),B=0,X=0,j=!1,Ne.copy(r[0]),I.setAttribute("data-swing",""),Ae();const re=n.snapshot(),k=Math.atan2(-se.x,-se.z);n.restore({...re,yaw:k,targetYaw:k,pitch:-.12,targetPitch:-.12})}function ge(re,k){if(re==="KeyQ"&&!k){j=!1;return}if(!(!k||!n.captured()&&!U||Ge())){if(re==="KeyR"&&W){H();return}re!=="KeyQ"||j||(D==="available"&&H(),j=!0,D==="ready"&&(D="tethered",me=ee=ye=q=0,te=7))}}window.addEventListener("summer:walk",re=>{const k=re.detail;k?.captured===!1&&(j=!1),k?.code==="KeyB"&&k.down&&!U&&he(),k?.code&&ge(k.code,k.down)},N),window.addEventListener("keydown",re=>{!re.repeat&&!re.isComposing&&!re.ctrlKey&&!re.metaKey&&!re.altKey&&!re.defaultPrevented&&!(re.target instanceof HTMLElement&&re.target.matches("input,textarea,[contenteditable=true]"))&&ge(re.code,!0)},N),window.addEventListener("keyup",re=>ge(re.code,!1),N),window.addEventListener("blur",()=>{j=!1},N),window.addEventListener("summer:restart",()=>{W=void 0,he(),U&&H()},N);function _(re){if(q+=re,D==="missed"){q>.53&&(Ne.copy(r[B]),Ae());return}if(D!=="tethered"&&D!=="coasting")return;D==="tethered"&&!j&&(D="coasting",ye+=4.6,te+=1.2);const k=9-me,d=7-ee,J=yS(k,d)||.001,le=(k*te+d*ye)/J,Re=D==="tethered"&&J>9.4?Math.max(0,65*(J-9.4)-5*le):0;te+=re*Re*k/J,ye+=re*(Re*d/J-16),me+=te*re;const _e=ee;ee+=ye*re,Ne.copy(We).addScaledVector(se,me*De),Ne.y+=ee,D==="coasting"&&_e>=0&&ee<=0&&Math.abs(21.5-me)*De<g[B+1]*.92?(Ne.y=am,B++,Ae()):(ee<-7||q>3.35||me>27)&&(D="missed",q=0)}function ke(re,k){U!==k&&(U=k,he(),k&&!Ge()&&H()),W&&Ge()&&he();const d=U||n.captured();if(!!W&&d){D!=="finished"&&(B>0||D!=="ready")&&(X+=re);const Ke=Math.ceil(re*120);for(let Be=0;Be<Ke;Be++)_(re/Ke)}if(W){const Ke=n.snapshot();n.restore({...Ke,position:Ne.toArray(),eye:1.62,stepOffset:0,bob:0,vx:0,vy:0,vz:0,flight:!1,lift:0,jump:0})}const le=D==="tethered"&&q>=1.09&&q<1.87;if(S.rotation.y+=re*2,x.visible=y.visible=!!W&&D!=="finished",y.scale.setScalar((g[B+1]??1)*(.62+.06*Uu(6*q))),R.visible=D==="tethered",R.visible&&(C.set(.28,-.22,-.44).applyQuaternion(e.quaternion).add(e.position),R.position.lerpVectors(C,x.position,.5),C.subVectors(x.position,C),R.scale.y=C.length(),R.quaternion.setFromUnitVectors(T,C.normalize()),R.material=le?l:h),P.hidden=!d||Ge(),P.hidden)return;const Re=D==="available"?"Hold Q to swing across the sky islands":D==="finished"?(ce?"Personal best  ":"Finished  ")+qe(X)+"   ·   R to retry":D==="missed"?"Missed   ·   Back to the last island":D==="tethered"?le?"Release Q now":q<1.09?"Hold Q…":"Too late":D==="coasting"?"Coasting":"Hold Q to swing";P.style.color=le?"#ffe388":"#fff";const _e=W&&D!=="finished"?B+" / "+o+"   ·   "+Re+"   ·   "+qe(X):Re;P.textContent!==_e&&(P.textContent=_e)}function Se(){if(W)return{home:W,phase:D,index:B,elapsed:X,age:q,record:ce,horizontal:me,vertical:ee,vx:te,vy:ye,start:We.clone(),position:Ne.clone()}}function L(re){W=re.home,B=re.index,B<o&&(Ne.copy(re.start),Ae()),Ne.copy(re.position),{phase:D,elapsed:X,age:q,record:ce,horizontal:me,vertical:ee,vx:te,vy:ye}=re,j=!1,I.setAttribute("data-swing",""),ke(0,!1)}return{save:Se,resume:L,state:()=>({phase:D,index:B,total:o,elapsed:X,best:oe}),update:ke,dispose(){A.abort(),he(),P.remove(),i.removeFromParent();for(const re of[a,c,l,f,h,p,m,v,M,R.geometry])re.dispose()}}}const fn="#613925",Yi="#ac6739",Lr="#356564",ks="#efc58b",Oi="#84786c",ps="#ffebc4",to="#4d4745",dd="#b54f32",mg=["",fn,Yi,Lr,ks,Oi,ps,to,dd];function Ja(...s){return[new ft,...s.map((e,t)=>{const n=new ft(mg[t+1]),i=new ft(e);return i.setRGB(i.r/n.r,i.g/n.g,i.b/n.b)})]}const Fu={cottage:Ja(fn,Yi,Lr,ks,Oi,ps,to,dd),brick:Ja("#46332e","#9b673f","#243f53","#eac99f","#776f64","#bb5b3f","#363439","#444e61"),timber:Ja("#472e21","#bf834c","#933f32","#f6cc86","#7b7368","#b57c48","#494038","#3d6058"),stone:Ja("#473732","#976b4d","#474763","#dcb683","#807c78","#c5bba2","#403943","#3d5060"),industrial:Ja("#394555","#647587","#d78437","#eeb871","#747579","#aab7bc","#303941","#576571")},bS=new ur,{sin:Li,cos:no,atan2:Gl,hypot:lm}=Math,$r=Gl(1.84,2.7),Us=.72,na=.35,$i=s=>.86*(1-s*s/25),gg=.712,jo=1.968,pd=new WeakMap;function MS(s,e,t){const n=pd.get(s);if(!n)return;const i=e.x-s.position.x,r=e.z-s.position.z;if(i*i+r*r<64)n.age+=t,n.hearth.scale.y=.92+.09*Li(n.age*11)+.07*Li(n.age*19);else if(!n.phase)return;const o=Li(s.rotation.y),a=no(s.rotation.y),c=i*a-r*o,l=i*o+r*a-jo,f=c*c+l*l,h=e.y-s.position.y,p=h>-.1&&h<4&&f<(n.open?2.35**2:1.9**2);p&&!n.phase&&(n.swing=l<0?-1:1),n.open=p;const m=mi.clamp(n.phase+t*(p?4:-2.1),0,1);if(n.phase===m)return;n.phase=m;const v=n.swing*Math.PI*.5*m*m*(3-2*m);return n.leaves[0].rotation.y=v,n.leaves[1].rotation.y=-v,!0}function wS(s,e,t,n,i,r,o=1.62){const a=Math.abs(e),c=Math.abs(t),l=r??na,f=l+o+.13;function h(x,g){const S=Math.max(0,x),w=Math.max(0,g);return S===0&&w===0||S*S+w*w<n*n}if(s==="tower"){if(l>9.42)return!1;const x=l<=5.7?2.46:Math.max(.13,2.52-(l-5.7)*.8);return e*e+t*t<(x+n)**2||l<.19&&h(a-.65,Math.abs(t-2.28)-.33)}if(s==="bridge"){if(r!==void 0&&l>=Math.max(0,$i(t))+1.19)return!1;if(h(a-1.48,Math.abs(c-5)-.39)&&l<-.04)return!0;const x=Math.max(0,$i(t));return f<x-.39?!1:r!==void 0&&l<x-.06&&f>x-.02&&h(a-1.36,c-5)?!0:h(Math.abs(a-1.18)-.17,c-5.09)}if(s!=="house")return!1;if(l<5.36&&f>3.28&&h(Math.abs(e-1.68)-.35,Math.abs(t+.82)-.35))return!0;if(l>5.03)return!1;if(f>2.72&&h(a-2.76,c-2.2)&&l<5.02-.68*Math.max(0,a-n)||f>4.62-.68*Math.min(3.18,a+n)&&h(a-3.18,c-2.58)&&l<5.02-.68*Math.max(0,a-n))return!0;if(l>=2.92)return!1;if(h(Math.abs(a-2.59)-.17,c-2.18)||h(a-2.7,Math.abs(t+2.03)-.17)||h(Math.max(Us-a,a-2.7),Math.abs(t-2.03)-.17)||f>2.55&&h(a-.9,Math.abs(t-2.21)-.62)||l<1.55&&h(Math.abs(e+1.5)-.74,Math.abs(t+1.54)-.33)||l<1.95&&h(Math.abs(e-1.6)-.62,Math.abs(t+1.52)-.35))return!0;const p=i&&pd.get(i);if(!p||l>=2.55)return!1;const m=p.leaves[0].rotation.y,v=gg-a,M=t-jo;return h(Math.abs(v*no(m)-M*Li(m)-.354)-.35,Math.abs(v*Li(m)+M*no(m))-.061)}function SS(s,e,t,n=0,i){if(s==="bridge"&&Math.abs(e)<=1.36&&Math.abs(t)<=5.39){const r=Math.max(0,$i(t))+.11;return i===void 0||i>=r-.14?r:void 0}if(s==="house"){if(Math.abs(e)<=2.7&&Math.abs(t)<=2.16)return na;if(Math.abs(e)<=.95&&t>=2.16&&t<=3.14)return(na+n)*(3.14-t)/.98-n}}function xg(s,e="cottage",t,n=new Yn({vertexColors:!0,roughness:.86})){s==="bridge"&&(t={...{timber:{base:"planks"},brick:{base:"brick",wood:"brick"},stone:{base:"fieldstone",wood:"paving"},industrial:{base:"concrete",wood:"metal"}}[e??"cottage"],...t});const i=Object.hasOwn(Fu,e)?Fu[e]:Fu.cottage;return fS(n,e,t,i),n}function ES(s,e,t){const n=s.children.find(i=>i instanceof ct&&i.geometry.hasAttribute("finishStyle"));n instanceof ct&&n.material instanceof Yn&&xg(s.name,e,t,n.material)}function TS(s,e,t,n,i=0,r=0){const o=new it;o.name=s;const a=e||dd,c=xg(s,t,n);s==="house"&&(c.shadowSide=zs);const l=new Yn({vertexColors:!0,emissive:"#ffad44",emissiveIntensity:1.35,roughness:.23}),f=[],h=[],p=[],m=[],v=new z,M=new ft,x=new z,g=new xs;function S(D,U,B,X,W,q=1,j=1,oe=1,ce=0,de=0,Ne=1,We=!1){M.set(U).multiplyScalar(Ne);const se=D.attributes.position,me=s==="bridge"&&U===e,ee=We?4:[fn,Yi,Lr,ks].includes(U)||me?3:U===ps?2:U===Oi||U===to?1:U==="#98472d"?5:0,te=me||We&&e?0:Math.max(0,mg.indexOf(U)),ye=q>=j&&q>=oe?0:j>=oe?1:2,De=D instanceof es?D.parameters:void 0,Ge=De?Math.PI*(De.radiusTop+De.radiusBottom):0;g.set(0,de,ce,"YZX");const qe=new Hs().setFromEuler(g);for(let he=0;he<(D.index?.count??se.count);he++){const Ae=D.index?.getX(he)??he;v.fromBufferAttribute(se,Ae),v.set(v.x*q,v.y*j,v.z*oe),x.fromBufferAttribute(D.attributes.normal,Ae);const H=ee===3&&!De;if(H){const ke=x.x?0:x.y?1:2,Se=ke===ye?(ye+1)%3:ye,L=v.getComponent(Se),re=v.getComponent(3-ke-Se);p.push(L+B*.71+W,re+X*.37+B-W*.23,0)}const ge=We&&ce&&x.y;if(v.applyQuaternion(qe),!H)if(De&&Math.abs(x.y)<.9999)p.push(D.attributes.uv.getX(Ae),v.y+X,Ge);else if(ge){const ke=Math.abs(v.x+B)*no($r)+(4.9-v.y-X)*Li($r);p.push(v.z+W,-ke*.325/.34,0)}else{x.applyQuaternion(qe);const ke=Math.abs(x.y)>.65,Se=ke||Math.abs(x.z)>Math.abs(x.x)?v.x+B:v.z+W;p.push(Se,ke?v.z+W:v.y+X,0)}m.push(ee,te),f.push(v.x+B,v.y+X,v.z+W);let _=1;if(s==="house"){const ke=v.y+X;if(ee===2&&(_-=.2*Math.max(0,1-Math.abs(ke-2.91)*1.7)),ke<=.38&&ee>0&&ee<4){const Se=Math.max(Math.abs(v.x+B)/2.57,Math.abs(v.z+W)/1.98);_-=.23*Math.min(1,Math.max(0,Se-.5)*2)}}h.push(M.r*_,M.g*_,M.b*_)}}function w(D,U,B,X,W,q,j,oe=0,ce=0,de=1,Ne=!1){S(bS,D,U,B,X,W,q,j,oe,ce,de,Ne)}function y(D,U=c){const B=new hn;B.setAttribute("position",new Jt(f,3)),B.setAttribute("color",new Jt(h,3)),U===c&&(B.setAttribute("finishUv",new Jt(p,3)),B.setAttribute("finishStyle",new Jt(m,2))),B.computeVertexNormals(),B.computeBoundingBox();const X=new ct(B,U);return B.boundingBox.getCenter(X.position),B.center(),X.name=D,X.castShadow=X.receiveShadow=U===c,o.add(X),f.length=h.length=0,p.length=m.length=0,X}if(s==="bridge"){const D=Math.max(.32,i+.22);for(const U of[-5,5])w(Oi,0,.025-D/2,U,2.96,D,.78);y("Stone abutments");for(const U of[-1.13,1.13])for(let B=-5;B<5;B++){const X=$i(B+1)-$i(B);w(fn,U,$i(B+.5)-.18,B+.5,lm(1,X)+.04,.34,.23,Gl(X,1),-Math.PI/2)}y("Arched supports");for(let U=0;U<4;U++){for(let B=0;B<8;B++){const X=-5+(U*8+B+.5)*10/32;w(e||Yi,0,$i(X)+.05,X,.304,.12,2.72,Gl(-1.72*X,25),-Math.PI/2,.95+.11*Li(B*8))}y("Deck "+(U+1))}for(const U of[-1.22,1.22]){for(let B=-5;B<=5;B+=2){if(w(fn,U,$i(B)+.51,B,.15,1.18,.15),w(ks,U,$i(B)+1.1,B,.2,.07,.2),B===5)continue;const X=$i(B+2)-$i(B);for(const W of[.47,.96])w(Yi,U,$i(B)+X*.5+W,B+1,lm(2,X),.1,.12,Gl(X,2),-Math.PI/2)}y("Handrail")}return o}if(s==="tower"){let D=function(B,X,W,q,j,oe=!1){S(new es(Math.max(.01,q),W,j,16,1,!1,Math.PI),B,0,X,0,1,1,1,0,0,1,oe)};const U=Math.max(1,i+.95);D(Oi,.7-U/2,2.45,2.12,U),D(to,.7,2.16,2.16,.18),y("Stone footing"),D(ps,2.05,2.05,1.85,2.6),w(fn,0,1.25,2,.99,2.2,.24),w(Lr,0,1.19,2.14,.8,2,.07),w(Oi,0,.17-U/2,2.28,1.3,U,.65),y("Gate"),D(Oi,3.32,1.98,1.98,.23),D(ps,4.58,1.85,1.8,2.4),D(fn,5.76,1.9,2.25,.42),y("Keep");for(let B=0;B<8;B++){const X=B*Math.PI/4;w(fn,1.82*Li(X),4.65,1.82*no(X),.62,1.36,.15,0,X)}y("Window recesses");for(let B=0;B<8;B++){const X=B*Math.PI/4;w(ks,1.91*Li(X),4.65,1.91*no(X),.36,1.11,.04,0,X)}y("Lanterns",l);for(let B=0;B<7;B++)D(a,6+B*.42,2.51-B*.34,1.98-B*.34,.48,!0);return D(ks,9,.15,.01,.8),y("Spire"),o}const R=Math.max(i,r,.15)+.35;w(Oi,0,(.29-R)/2,0,5.52,R+.29,4.3);for(let D=0;D<3;D++){const U=(D+1)*(na+r)/3-r;w(Oi,0,(U-R)/2,2.975-D*.33,1.9,R+U,.34)}y("Stone footing");for(let D=0;D<16;D++){const U=(7*D%13-6)*.24;for(const[B,X]of[[-2.625,U],[U,2.625]])w(Yi,(B+X)/2,na-.035,(D-7.5)*.27,X-B-.004,.07,.266,0,0,.84+.12*Li(D*9+B))}y("Floorboards");for(const D of[-1,1]){let U=function(W,q,j,oe){w(ps,(W+q)/2,(oe+j)/2,D*1.98,q-W,oe-j,.24)};const B=D>0?[[-2.7,-Us],[Us,2.7]]:[[-2.7,2.7]];for(const[W,q]of B)U(W,q,na,1.15),U(W,q,2.23,2.92);for(const[W,q]of[[-2.7,-2.18],[-1.18,-Us],[Us,1.18],[2.18,2.7]])U(W,q,1.15,2.23);D>0?U(-Us,Us,2.55,2.92):U(-Us,Us,1.15,2.23);const X=D*2.56;w(ps,X,.75,0,.28,.8,3.72),w(ps,X,2.575,0,.28,.69,3.72),w(ps,X,1.69,-1.055,.28,1.08,1.61),w(ps,X,1.69,1.305,.28,1.08,1.11)}const T=new tf;T.moveTo(-2.7,0),T.lineTo(2.7,0),T.lineTo(0,1.84),T.closePath(),S(new bc(T,{depth:4.2,bevelEnabled:!1}),ps,0,2.91,-2.1),y("Lime plaster"),w(Yi,0,2.895,0,5.24,.08,4.04);for(const D of[-1,1]){for(const U of[-2.65,-.79,.79,2.65])w(fn,U,1.64,D*2.12,.14,2.64,.14);for(const U of[.36,2.88]){if(D>0&&U<1)for(const B of[-1,1])w(fn,B*1.77,U,2.12,2.1,.18,.17);else w(fn,0,U,D*2.12,5.65,.18,.17);w(fn,D*2.68,U,0,.16,.18,4.3)}w(fn,D*1.39,3.44,2.13,1.56,.13,.13,-D*.72),w(fn,D*.56,3.56,2.13,.11,1.35,.14)}for(const D of[-1.78,-.64,.64,1.78])w(fn,0,2.8,D,5.18,.15,.15);y("Oak frame"),w(fn,0,2.63,2.04,1.78,.16,.39);for(const D of[-1,1])w(fn,D*.79,1.45,1.965,.14,2.2,.3);w(Yi,0,2.72,2.42,1.82,.11,.83),w(fn,0,2.68,2.81,1.9,.13,.08),w(Yi,0,.36,2.025,1.45,.025,.44),y("Lintel and threshold");const C=[],I=Us/5;for(const D of[-1,1]){const U=D*gg;for(let X=0;X<5;X++)w(Lr,D*(X+.5)*I,1.45,jo,I,2.2,.07,0,0,.88+.05*X);for(const X of[-1,1]){const W=jo+.045*X;for(const q of[.49,1.2,2.39])w(Lr,D*.358,q,W,.69,.095,.028);for(const q of[.053,.66])w(Lr,D*q,1.45,W,.066,2.16,.024);for(const q of[.61,2.28]){w(to,D*.48,q,W+X*.02,.44,.045,.025);for(const j of[.29,.59])w(ks,D*j,q,W+X*.037,.023,.023,.012)}w(to,D*.114,1.376,W,.074,.21,.026),w(ks,D*.114,1.4,W+X*.045,.065,.065,.073)}const B=y("Painted door");B.geometry.translate(B.position.x-U,B.position.y,B.position.z-jo),B.position.set(U,0,jo),C.push(B)}for(const D of[-2.12,-.88])for(const U of[-1.78,-1.31])w(fn,D,.704,U,.083,.73,.083);w(fn,-1.5,.98,-1.54,1.36,.14,.54),w(Yi,-1.5,1.087,-1.54,1.47,.08,.65),w("#f2d394",-1.45,1.131,-1.51,.56,.008,.36,0,.09);for(let D=0;D<4;D++)w(D%2?"#638e89":"#a76a39",-1.54+D*.059,1.137,-1.55+.035*Li(D*2),.115,.003,.056,0,D*.76);for(const D of[-.24,.24])w(ks,-1.45+D,1.15,-1.51,.04,.04,.38,0,.09);for(let D=0;D<3;D++){const U=1.13+D*.065;w(["#4a725d","#96422a","#415677"][D],-1.97,U+.033,-1.57,.269,.065,.35,0,.12*D),w("#fee4a3",-1.97,U+.033,-1.57,.262,.044,.358,0,.12*D)}w(Oi,1.6,.405,-1.51,1.24,.11,.69),w("#291d1c",1.6,.79,-1.8,.86,.7,.09);for(const D of[1.1,2.1])w(Oi,D,.79,-1.54,.21,.71,.59);w(Oi,1.6,1.22,-1.54,1.22,.21,.6),w(fn,1.6,1.38,-1.51,1.24,.105,.7);for(const D of[-1,1])w(fn,1.6,.56,-1.48,.76,.1,.12,.12*D,.38*D);w("#98472d",0,.358,-.08,2.16,.013,1.78);for(const D of[-1,1]){w("#ecc389",0,.366,-.08+.79*D,2.04,.003,.038),w("#ecc389",.995*D,.366,-.08,.038,.003,1.56);for(let U=0;U<15;U++)w("#ddad7a",-.98+U*.14,.357,-.08+.922*D,.048,.009,.076);for(let U=-3;U<=3;U++)w("#e69957",U*.247,.366,-.08+.58*D,.11,.003,.11,0,.785)}for(let D=0;D<3;D++){const U=.62-.17*D;w(["#ebba70","#69423b","#317674"][D],0,.367+D*.002,-.08,U,.002,U,0,.785)}y("Map table, kilim and fireplace");const P=new Ql(1,1,6);for(let D=0;D<5;D++){const U=.19+Math.sin((D+1)*.51)*.27;S(P,D%2?"#ffac36":"#ffce59",1.34+D*.13,.57+U/2,-1.53,.099,U,.123,.2*Li(D))}const A=y("Glowing coals",l);A.geometry.translate(0,A.position.y-.57,0),A.position.y=.57,pd.set(o,{leaves:C,phase:0,swing:1,open:!1,hearth:A,age:0});function N(D){function U(B,X,W){function q(j,oe,ce,de,Ne,We,se){B?w(j,X*(2.56+de),ce,W+oe,se,We,Ne):w(j,W+oe,ce,X*(1.98+de),Ne,We,se)}if(D){q("#aed6ce",0,1.69,0,.93,1,.018);return}for(const j of[-1,1]){q(fn,j*.49,1.69,0,.075,1.13,.34),q(fn,0,1.69+j*.525,0,1.08,.08,.34),q(Lr,j*.675,1.69,.2,.29,1.05,.08);for(const oe of[1.38,2])q(fn,j*.675,oe,.26,.295,.055,.04)}q(Yi,0,1.1,.05,1.16,.1,.46),q(fn,0,1.69,0,.055,1,.09),q(fn,0,1.69,0,.94,.055,.09)}for(const B of[-1,1]){U(!0,B,.25);for(const X of[-1.68,1.68])U(!1,B,X)}}N(!1),w(fn,0,3.56,2.16,.96,.9,.16),y("Shutters"),N(!0),y("Glazing",new Yn({vertexColors:!0,transparent:!0,opacity:.21,depthWrite:!1,emissive:"#db9e53",emissiveIntensity:.24,roughness:.16}));for(const D of[-.2,.2])for(const U of[-.19,.19])w(ks,D,3.56+U,2.25,.35,.33,.04);y("Hearth light",l);for(const D of[-1,1]){w(fn,D*1.54,3.7,0,3.8,.16,5.04,-D*$r);for(const U of[-2.54,2.54])w(Yi,D*1.54,3.7,U,3.88,.19,.1,-D*$r)}y("Rafters");for(const D of[-1,1]){for(let U=0;U<11;U++){const B=(10.5-U)*.34,X=U%2*.5;for(let W=0;W<16+X;W++){const q=Math.max(0,W-X)*.314,j=Math.min(16,W+1-X)*.314,oe=(q+j)*.5-2.512;w(a,D*B*no($r),4.9-B*Li($r),oe,.4,.085,j-q-.004,-D*($r+.075),0,1+.17*Li(U*7.8+W*32.5+D),!0)}}y("Clay shingles")}return w(a,0,4.92,0,.29,.19,5.13,0,0,1,!0),w(Oi,1.68,4.31,-.82,.56,1.97,.53),w(to,1.68,5.25,-.82,.7,.14,.69),w(fn,1.68,5.33,-.82,.43,.04,.41),y("Ridge and chimney"),o}function AS(s,e,t,n,i,r){return{update(o){},dispose(){}}}function RS(s){return{update(e,t=!1){},dispose(){}}}function CS(s,e,t){const n=Array.from({length:7},()=>({lines:[],target:new z,nearest:1/0})),i=new z,r=i.clone(),o=i.clone(),a=i.clone(),c=i.clone(),l=i.clone(),f=e.max.y-e.min.y;let h=3584;function p(m,v,M,x){m.lerpVectors(v,M,(x-v.y)/(M.y-v.y))}return s.traverseVisible(m=>{if(!h||!(m instanceof ct)||m instanceof ts||m instanceof _c)return;const v=m.geometry,M=v.getAttribute("position");if(!M)return;const x=v.index,g=v.drawRange.start,S=Math.min(x?.count??M.count,g+v.drawRange.count),w=3*Math.max(1,Math.ceil((S-g)/(3*Math.min(h,768))));function y(R,T){R.fromBufferAttribute(M,x?x.getX(T):T).applyMatrix4(m.matrixWorld)}for(let R=g;R+2<S&&h>0;R+=w){h--,y(i,R),y(r,R+1),y(o,R+2);const T=Math.min(i.y,r.y,o.y),C=Math.max(i.y,r.y,o.y);for(let I=0;I<n.length;I++){const P=n[I],A=e.min.y+f*(I+.45)/n.length;if(!(A>=T&&A<C)||(i.y>A==r.y>A?(p(a,i,o,A),p(c,r,o,A)):(p(a,i,r,A),i.y>A==o.y>A?p(c,r,o,A):p(c,i,o,A)),a.distanceToSquared(c)<4e-4))continue;const N=l.lerpVectors(a,c,.5).distanceToSquared(t);Number.isFinite(N)&&(N<P.nearest&&(P.nearest=N,P.target.copy(l)),P.lines.length<48&&P.lines.push(a.clone(),c.clone()))}}}),n.filter(m=>m.lines.length)}function fm(s,e,t=()=>0,n=[],i=!0){const r=new it;r.name="Summer",r.visible=i;const o={value:0},a={value:1},c={value:0},l={value:new rt},f={value:0},h={value:0},p=new AbortController,m={};function v(ue){typeof ue?.call=="boolean"&&(m.call=ue.call),typeof ue?.micMuted=="boolean"&&(m.micMuted=ue.micMuted),typeof ue?.speaking=="boolean"&&(m.speaking=ue.speaking)}v(window.__summerHints),window.addEventListener("summer:settings",ue=>{v(ue.detail)},{signal:p.signal});const M=`
    varying vec3 local, viewNormal;
    void main() {
      local = position;
      viewNormal = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
    }
  `,x=new ct(new ao(1,40,26),new Jn({uniforms:{t:o,lid:a,eyes:l,smile:f,work:c},vertexShader:M,fragmentShader:`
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
    `})),g=new ct(new fr(2,2),new Jn({uniforms:{t:o,work:c,voice:h},vertexShader:M,transparent:!0,depthWrite:!1,blending:fc,fragmentShader:`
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
    `}));r.add(x,g),s.add(r);const S=new hn,w=new Sn(new Float32Array(1024*3),3),y=new Sn(new Float32Array(1024),1),R=new Sn(new Float32Array(1024),1);S.setAttribute("opacityScale",R),S.setAttribute("position",w),S.setAttribute("power",y);const T=new Jh(S,new Jn({transparent:!0,depthWrite:!1,vertexShader:`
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
    `}));T.name="Summer • stardust",T.visible=!1,T.frustumCulled=!1,T.renderOrder=2,s.add(T);const C=new Zh(new hn,new Jl({color:4767743,transparent:!0,depthWrite:!1,toneMapped:!1}));C.name="Summer • survey",C.renderOrder=1,C.visible=!1,C.frustumCulled=!1,s.add(C);const I=new Sn(new Float32Array(6*488),3);C.geometry.setAttribute("position",I);let P=0,A=0;function N(ue,Fe,at=1){P>=y.count||at<=0||Fe<=.001||(w.setXYZ(P,ue.x,ue.y,ue.z),y.setX(P,Fe),R.setX(P++,at))}function D(ue,Fe){A>=I.count||(I.setXYZ(A++,ue.x,ue.y,ue.z),I.setXYZ(A++,Fe.x,Fe.y,Fe.z))}const{clamp:U,smoothstep:B,damp:X}=mi,W=new z,q=new z,j=new z,oe=new z,ce=new z,de=new z,Ne=new z,We=new z,se=new z,me=ue=>Math.max(-.75,t(ue.x,ue.z));let ee=!1,te=Number(i),ye=0,De=0,Ge=0,qe=0,he=0,Ae=0,H=0,ge=0,_=-10,ke=0,Se=!1,L=!1;const re=new z,k=new z,d=new z,J=new z,le=new St,Re=new St;let _e=-1/0;const Ke=new z,Be=new z;let be=!1,Ze=0;const Z=[];let ve=[];const G=Array.from({length:28},()=>({at:new z,time:-1/0}));let Q=-1,fe=!1,Ue=0,Xe=6,tt=0,Y=!1,ze=0,pe=-10;const Pe=new z,nt=new Hs;let Qe=!1;function ht(){if(Qe)return!1;Qe=!0;try{const ue="summer-world-first-flight";if(localStorage.getItem(ue))return!1;localStorage.setItem(ue,"1")}catch{}return!0}const Et=[];let Qt=0,It=0,Rt=0;const Vt=new Map;let Ei=0,ns=0,Vn;const Di=new WeakMap,zn=[];let jn=!1,An;window.addEventListener("summer:locomotion",ue=>{jn=!!ue.detail?.riding},{signal:p.signal});const Pt=new so,Mn=new z,en=new z;let is=!0;const ci=()=>{is=!0};s.addEventListener("childadded",ci),s.addEventListener("childremoved",ci),window.addEventListener("summer:terrain-ready",ci,{signal:p.signal});function Ln(){if(is){is=!1,zn.length=0,An=void 0;for(const ue of n)zn.push(ue);for(const ue of s.children){if(ue.userData.summerPart==="boat"&&ue.name==="Rowboat"&&(An=ue),!ue.visible||typeof ue.userData.summerLevelId!="string")continue;let Fe=Di.get(ue);Fe||(Fe=new Zn().setFromObject(ue).expandByScalar(.42),Di.set(ue,Fe)),Fe.isEmpty()||zn.push(Fe)}}}function Gn(ue){for(const Fe of zn){if(!Fe.containsPoint(ue))continue;const{min:at,max:et}=Fe,pt=ue.x-at.x<et.x-ue.x?at.x-.35:et.x+.35,xt=ue.z-at.z<et.z-ue.z?at.z-.35:et.z+.35;Math.abs(ue.x-pt)<Math.abs(ue.z-xt)?ue.x=pt:ue.z=xt}ue.y=Math.max(ue.y,me(ue)+.78)}function On(ue){Gn(ue);const Fe=r.position;Pt.direction.subVectors(ue,Fe).setY(0);const at=Pt.direction.length();if(at<.001)return;Pt.direction.divideScalar(at),Pt.origin.copy(Fe);let et=at;for(const pt of zn){if(pt.min.x>Fe.x+14||pt.max.x<Fe.x-14||pt.min.z>Fe.z+14||pt.max.z<Fe.z-14)continue;Pt.origin.y=pt.max.y-.01;const xt=pt.containsPoint(Pt.origin);if(!xt&&!Pt.intersectBox(pt,Mn))continue;const Tt=xt?0:Pt.origin.distanceTo(Mn);Tt>at||Tt>14||xt&&Fe.y<pt.max.y||(ue.y=Math.max(ue.y,pt.max.y+.85),Fe.y<pt.max.y+.1&&(et=Math.min(et,Math.max(0,Tt-.4))))}et<at&&(ue.x=Fe.x+Pt.direction.x*et,ue.z=Fe.z+Pt.direction.z*et)}function Ni(){Pt.origin.copy(en),Pt.direction.subVectors(r.position,en);let ue=Pt.direction.length();if(!(ue<1e-6)){Pt.direction.divideScalar(ue);for(const Fe of zn){if(Fe.min.x>en.x+ue||Fe.max.x<en.x-ue||Fe.min.z>en.z+ue||Fe.max.z<en.z-ue||Fe.containsPoint(en)||!Pt.intersectBox(Fe,Mn))continue;const at=Mn.distanceTo(en);if(!(at>ue)){ue=Math.max(0,at-.015),Pt.at(ue,r.position);for(const et of["x","y","z"])Math.min(Math.abs(Mn[et]-Fe.min[et]),Math.abs(Mn[et]-Fe.max[et]))<.001&&(q[et]=0)}}}}function Ti(){e.getWorldDirection(de).setY(0).normalize(),We.set(-de.z,0,de.x),W.copy(e.position).addScaledVector(de,5).addScaledVector(We,1.7),W.y=U(e.position.y-.37,me(W)+1.25,me(W)+2.8),Ln(),Gn(W),r.position.copy(W),k.copy(W),de.subVectors(e.position,W),ye=Math.atan2(de.x,de.z),ee=!0}function O(ue,Fe){ee||Ti(),qe=0,Qt=0,It=0,Z.length=0,j.copy(ue),Fe?oe.copy(Fe).multiplyScalar(.5).clampScalar(.25,20):(oe.set(1.6,1,1.6),j.y+=oe.y),Ne.subVectors(e.position,j).setY(0),Ne.length()<.3&&Ne.set(1,0,0),Ne.normalize(),We.set(-Ne.z,0,Ne.x);const at=We.dot(de.subVectors(r.position,j))>=0?1:-1,et=Math.min(12,Math.max(oe.x,oe.z))+1.4;W.copy(j).addScaledVector(Ne,.88*et).addScaledVector(We,.47*at*et),W.y=Math.max(me(W),j.y-oe.y)+1.1+Math.min(oe.y*.6,1.5),Ln(),Gn(W);const pt=W.distanceTo(r.position);fe=pt>4&&Vt.size===0&&ht(),be=pt>3&&Vt.size===0,Ze=0,fe?(e.getWorldDirection(J),se.copy(e.position).addScaledVector(J,4.2),se.y=Math.max(se.y-.2,me(se)+1.25),Gn(se)):be&&(se.lerpVectors(r.position,W,.52).addScaledVector(We,at*Math.min(pt*.15,2.4)),se.y=Math.max(me(se)+1.6,se.y+Math.min(2.9,.32*pt)))}function ie(ue,Fe){re.copy(ue),ge=Rt+1.7}function we(){ge=0}function Te(ue){ee||Ti(),!Se&&(W.copy(ue),Ln(),Gn(W),k.copy(W),ke=Rt+2)}function ae(ue,Fe){const at=e.position;if(jn&&An?.visible){const Tt=An.rotation.y;return W.copy(An.position),W.x+=1.31*Math.cos(Tt)-.85*Math.sin(Tt),W.z-=1.31*Math.sin(Tt)+.85*Math.cos(Tt),W.y+=1.52+.065*Math.sin(1.6*ue),6}const et=Fe&&!L&&at.distanceToSquared(k)>625;if(L=Fe,(Rt>=ke||et)&&(ke=Rt+.3,d.subVectors(at,k),et||Math.abs(d.y)<1.65&&d.setY(0).lengthSq()<1.12)){e.getWorldDirection(J).setY(0).normalize();const Tt=J.z*d.x-J.x*d.z>0?1:-1;We.set(-J.z,0,J.x),k.copy(at).addScaledVector(J,et?6:.9).addScaledVector(We,Tt*(et?1.6:1.5)),k.y=U(at.y-.37,me(k)+1.25,me(k)+2.8),Gn(k),ke=Rt+1.3}const pt=.54-.4*Math.max(H,ze);W.copy(k),W.x+=pt*(.52*Math.sin(.62*ue)+.18*Math.cos(1.22*ue)),W.z+=pt*.4*Math.sin(.88*ue),W.y+=.1*Math.sin(ue*1.6)+.11*H;const xt=2.4+1.35*H;return mi.lerp(xt,5.4,B(W.distanceTo(r.position),1.8,8))}function Ye(ue){ue.updateWorldMatrix(!0,!0),e.updateWorldMatrix(!0,!1);const Fe=new z;let at,et=1/0;return ue.traverseVisible(pt=>{if(!(pt instanceof ct)||pt instanceof ts||pt instanceof _c)return;const xt=pt.geometry;if(!xt.attributes.position||!xt.drawRange.count)return;xt.boundingSphere||xt.computeBoundingSphere();const Tt=xt.boundingSphere;if(!Tt)return;Fe.copy(Tt.center).applyMatrix4(pt.matrixWorld);const qt=Fe.distanceTo(e.position),En=Tt.radius*pt.matrixWorld.getMaxScaleOnAxis();if(qt>80||En<.01*qt||En>Math.min(12,.72*qt)||(Fe.project(e),Math.abs(Fe.x)>1||Math.abs(Fe.y)>1||Math.abs(Fe.z)>1))return;const ys=Fe.x**2+Fe.y**2+.005*qt;ys<et&&(at=pt,et=ys)}),at}function ot(ue){if(!(!ue||ue===r||ue===C||ue===T)){if(ue.userData.summerPart==="game"){const Fe=Ye(ue);if(!Fe)return;ue=Fe}Di.delete(ue),ci(),Vt.set(ue.userData.summerLevelId??ue.uuid,ue),ns=Math.min(.16,3/Vt.size)}}function dt(ue){for(let Fe=ue;Fe;Fe=Fe.parent){if(!Fe.visible)return!1;if(Fe===s)return!0}return!1}function gt(){const ue=Vn?j:r.position;let Fe=1/0,at="";for(const[xt,Tt]of Vt){if(!dt(Tt)){Vt.delete(xt);continue}const qt=Tt.getWorldPosition(ce).distanceToSquared(ue);if(!Number.isFinite(qt)){Vt.delete(xt);continue}if(qt<Fe&&(Fe=qt,at=xt),Vt.size>240)break}const et=Vt.get(at);if(!et)return;Vt.delete(at),et.updateWorldMatrix(!0,!0);const pt=new Zn().setFromObject(et);if(!(pt.isEmpty()||!Number.isFinite(pt.getSize(ce).lengthSq()))){Vn=et,le.copy(et.matrixWorld),ge=0,O(pt.getCenter(ce),pt.getSize(new z)),ve=Vt.size?[]:CS(et,pt,e.position);for(const xt of ve)Z.push(xt.target);if(!Z.length){const Tt=new so(e.position,new z().subVectors(j,e.position).normalize()).intersectBox(pt,new z);Z.push(Tt??j.clone())}_e=Rt,he=Math.max(1.45,.15*Z.length+.66)+U(r.position.distanceTo(W)*.035,0,.82),fe&&(he+=.86),Vt.size&&(W.copy(j),W.y+=oe.y+1.7),Vt.size?Gt():Qt=fe?.64:Math.min(.34,r.position.distanceTo(W)*.04)}}const bt=new z;function At(ue){if(ue.updateWorldMatrix(!0,!1),!ue.matrixWorld.equals(le)&&!(Math.abs(le.determinant())<1e-9||!Number.isFinite(ue.matrixWorld.determinant()))){Re.copy(le).invert().premultiply(ue.matrixWorld),le.copy(ue.matrixWorld),bt.copy(j),j.applyMatrix4(Re),Ke.subVectors(j,bt),W.add(Ke),se.add(Ke);for(const Fe of ve)for(const at of Fe.lines)at.applyMatrix4(Re);for(const Fe of Z)Fe.applyMatrix4(Re);for(const Fe of Et)Fe.sent>=_e&&Fe.goal.applyMatrix4(Re)}}const _t=new z,Ot=new z;function Xt(ue,Fe){return ue.copy(Fe).addScaledVector(de.subVectors(e.position,Fe).normalize(),.018)}function Rn(){const ue=qe/Math.max(.1,he-.28);for(let Fe=0;Fe<ve.length;Fe++){const at=ve[Fe],et=(ue-.58*Fe/ve.length)/.38;if(et<0||et>=1)continue;const pt=B(et,0,.45),xt=B(et,.55,1),Tt=Math.sin(Math.PI*et);for(let qt=0;qt<at.lines.length;qt+=2){const En=at.lines[qt],ys=at.lines[qt+1];Xt(_t,En),Xt(Ot,ys),ce.lerpVectors(_t,Ot,pt),D(_t.lerp(Ot,xt),ce),qt%4===0&&N(ce,.52,Tt)}N(Xt(ce,at.target),1.1,Tt)}qe>=Qt&&!Vt.size&&qe+.32<he&&Gt()}function wn(ue){if(ue&&(Q<0||Rt-G[Q].time>.018)&&(Q=(Q+1)%G.length,G[Q].at.copy(r.position),G[Q].time=Rt),Q<0)return;let Fe;for(let at=0;at<G.length;at++){const et=G[(Q+G.length-at)%G.length],pt=1-(Rt-et.time)/.42;if(pt<=0)break;Fe&&Fe.distanceToSquared(et.at)>.001&&(pt>.5&&D(et.at,Fe),N(et.at,.24+.58*pt,pt*pt*.85)),Fe=et.at}}function Gt(){const ue=Z[It%Z.length]??j;Et.length>=16&&Et.shift(),Et.push({goal:ue.clone(),sent:Rt}),It++,Qt=qe+(It<Z.length?.16:.36)}function wt(){for(;Et.length&&Rt-Et[0].sent>1.25;)Et.shift();for(const{goal:ue,sent:Fe}of Et){const at=Rt-Fe,et=Math.min(1,at/.35),pt=U((at-.35*.55)/(.35*1.2),0,1);if(pt<1){const Tt=U(r.position.distanceTo(ue)*.28,.25,9);for(let qt=0;qt<=18;qt++){const En=pt+(et-pt)*qt/18;ce.lerpVectors(r.position,ue,En),ce.y+=2*Tt*En*(1-En),qt&&D(_t,ce),_t.copy(ce),N(ce,(.22+.61*(qt/18)**5)*(1-pt),.7)}}const xt=(at-.28)/.9;if(!(xt<=0||xt>=1)){N(ue,2.8*(1-xt),1-B(xt,.18,.8));for(let Tt=0;Tt<12;Tt++){const qt=(.2+.75*xt)*(.6+.18*Math.sin(Tt*13));ce.copy(ue),ce.x+=qt*Math.sin(2.4*Tt),ce.z+=qt*Math.cos(2.4*Tt),ce.y+=qt*(.55+Math.sin(3.8*Tt))-xt*xt*.35,N(ce,.45,1-xt)}}}}const Bn=ue=>Math.atan2(Math.sin(ue),Math.cos(ue));let tn=-10;window.addEventListener("summer:walk",ue=>{const Fe=ue.detail;if(Fe?.code!=="MouseLeft"||!Fe.down||!ee||!r.visible||Se||document.querySelector("#app[data-hand], #app[data-direction]"))return;e.getWorldDirection(J),d.subVectors(r.position,e.position);const at=J.dot(d);at>0&&at<14&&d.lengthSq()-at*at<.31**2&&(tn=pe=Rt)},{signal:p.signal});function li(ue,Fe,at){if(at&&!te){Vt.clear();return}if(ee||Ti(),Fe=U(Fe,0,.05),qe+=Fe,Rt+=Fe,at){Vt.clear(),te=Math.max(0,te-5*Fe),r.scale.setScalar(.225*te),r.visible=te>0,C.visible=T.visible=!1,Se&&k.copy(r.position),Vn=void 0,Se=be=!1,he=c.value=0,_=-10,Et.length=0,q.setScalar(0);for(const Ht of G)Ht.time=-1/0;return}if(Vn&&!dt(Vn)){Vn=void 0,he=0,Z.length=0,ve.length=0,Et.length=0,c.value=0;for(const Ht of G)Ht.time=-1/0;_=-10,Se=be=!1,k.copy(r.position)}for(let Ht=0;Ht<4&&Vt.size&&Rt>=Ei;Ht++)gt(),Ei=Math.max(Ei,Rt-Fe)+ns;const et=qe<he;et&&Vn&&At(Vn);const pt=!!m.call&&!!m.speaking,xt=!!m.call&&!m.micMuted;H=X(H,pt||xt?1:0,4,Fe),e.getWorldDirection(J),d.subVectors(r.position,e.position);const Tt=d.length(),qt=!et&&Tt<14&&J.dot(d)>.974*Tt;qt&&!Y&&Rt-pe>3&&(pe=Rt),Y=qt,ze=X(ze,qt?1:0,7,Fe),f.value=1-B(Rt-pe,.08,1.16),h.value=X(h.value,pt?(.3+.5*Math.abs(Math.sin(ue*9.1)*Math.sin(ue*2.7+1)))*(.6+.4*Math.abs(Math.sin(ue*.9))):0,15,Fe),c.value=X(c.value,et?1:0,6,Fe),Se&&!et&&(_=Rt,Be.copy(r.position),k.copy(W).addScaledVector(We,W.dot(We)>j.dot(We)?.78:-.78),k.y=U(k.y,me(k)+1.21,me(k)+2.76),ke=Rt+2.2,Vn=void 0,be=!1),Se=et,te=Math.min(1,te+Fe*4),r.visible=!0;const En=Rt-_,ys=En<.64?Math.sin(En*Math.PI/.32)*Math.exp(-3*En):0,co=Rt-tn,ba=!et&&co<.52?Math.sin(co*Math.PI/.52):0;Ln();let Or=et?fe?3.65:5.8:ae(ue,xt||pt);if(ce.copy(W),be&&(Ze+=Fe,r.position.distanceTo(se)<.72||Ze>(fe?.78:.34)?be=!1:(ce.copy(se),Or=fe?4.2:7)),et&&!be&&!Vt.size){const Ht=Math.max(oe.x,oe.z);Ht>7?(ce.set(j.x+Math.cos(qe*1.5)*Ht*.5,0,j.z+Math.sin(qe*1.5)*Ht*.5),ce.y=Math.max(me(ce)+3.2+Ht*.07,j.y+oe.y+.78)):(ce.addScaledVector(We,Math.min(1,Ht*.35)*Math.sin(qe*1.5)),ce.y+=.18*Math.sin(qe*2.6))}if(ce.y+=.055*Math.sin(ue*1.45)+.02*Math.sin(ue*2.7)+.28*ys+.42*ba,en.copy(r.position),On(ce),q.multiplyScalar(1-2*Or*Fe).addScaledVector(de.subVectors(ce,r.position),Or*Or*Fe),r.position.addScaledVector(q,Fe),r.position.y=Math.max(r.position.y,me(r.position)+.78),de.subVectors(r.position,e.position),Math.abs(de.y)<.7){const Ht=de.setY(0).length();Ht<.66&&(Ht<.001&&de.set(1,0,0),de.normalize(),r.position.addScaledVector(de,.66-Ht),q.addScaledVector(de,-Math.min(0,q.dot(de))))}Ni();const _s=q.length();de.subVectors(et?j:Rt<ge?re:e.position,r.position),qt||et||pt||xt||Tt>8||_s>1.5?Ue=0:Rt>Xe&&(Ue=Math.sin(ue*1.9)>0?.88:-.91,tt=Rt+1.6+.4*Math.sin(ue),Xe=Rt+7+2*Math.sin(.6*ue));const Vi=Math.atan2(de.x,de.z)+Ue*(1-B(Rt-tt,-.4,0)),rf=Vi+Bn(Math.atan2(q.x,q.z)-Vi)*B(_s,3,5),Br=Bn(rf-ye)*(1-Math.exp(-7*Fe));ye+=Br;const Ai=U(-Math.atan2(de.y,Math.hypot(de.x,de.z)),-.65,.68);De=X(De,Ai*(1-B(_s,1,7))+.34*B(_s,1,12)+.03*Math.sin(ue*1.1)+.38*ys+.06*h.value,9,Fe),Ge=X(Ge,.045*Math.sin(ue*.9)+.14*H*Math.sin(.74*ue+1)-U(Br/Math.max(Fe,.001)*.05,-.3,.3),5,Fe),x.rotation.set(De,ye,Ge,"YXZ"),Pe.copy(de).normalize().applyQuaternion(nt.copy(x.quaternion).invert()),l.value.x=X(l.value.x,U(Pe.x*1.7,-1,1),11,Fe),l.value.y=X(l.value.y,U(Pe.y*1.7,-1,1),11,Fe),g.quaternion.copy(e.quaternion);const lo=.1*ba*Math.cos(co*Math.PI*4);r.scale.set(1-lo*.5,1+lo,1-lo*.5).multiplyScalar(.262*.86*te*(1+.012*Math.sin(2.3*ue))),g.scale.setScalar(3.25+.8*ba+.15*Math.sin(ue*1.69)+.26*h.value+.64*Math.max(ys,0)),o.value=ue;const ss=Math.min(Math.abs(ue%7.6-2.4),Math.abs(ue%7.6-6.65));if(a.value=B(ss,.018,.1),P=A=0,et&&Rn(),wn(et),wt(),Ae+=Fe*(1+2.5*c.value),En<.62){const Ht=En/.62;for(let ut=0;ut<16;ut++){const hr=ut*Math.PI/8,Tc=.24+.68*Ht;ce.copy(Be),ce.x+=Math.cos(hr)*Tc,ce.y+=(.28+.24*Math.sin(hr*3))*Ht-.46*Ht*Ht,ce.z+=Math.sin(hr)*Tc,N(ce,.48*(1-Ht),te*(1-Ht))}}for(let Ht=0;Ht<Math.floor(28*c.value);Ht++){const ut=Ht*2.4+Ae*(.4+.2*Math.cos(Ht*5))*(Ht%2?1:-1),hr=(.48+.16*Math.cos(Ht*7))*(1+.5*c.value);ce.set(Math.cos(ut)*hr,.35*Math.sin(Ht*2.8)+.1*Math.sin(ue*.8+Ht),Math.sin(ut)*hr),ce.addScaledVector(q,-Math.min(.03+.16*(Ht/28),1.6/Math.max(.1,_s))),ce.add(r.position),N(ce,.17+.29*c.value,te*(.55+.42*Math.sin(Ht*9+ue*2.4)))}C.visible=A>0,C.material.opacity=te*(.67+.12*Math.sin(ue*5)),C.geometry.setDrawRange(0,A),A&&(I.needsUpdate=!0),T.visible=P>0,S.setDrawRange(0,P),P&&(w.needsUpdate=y.needsUpdate=R.needsUpdate=!0)}function fi(){p.abort(),s.removeEventListener("childadded",ci),s.removeEventListener("childremoved",ci),C.removeFromParent(),C.geometry.dispose(),C.material.dispose(),T.removeFromParent(),S.dispose(),T.material.dispose(),r.removeFromParent(),x.geometry.dispose(),x.material.dispose(),g.geometry.dispose(),g.material.dispose()}return{update:li,begin:ie,finish:we,build:ot,flyTo:Te,building:()=>Vt.size>0||qe<he,dispose:fi,snapshot:()=>({placed:ee,welcomed:Qe,riding:jn,yaw:ye,pitch:De,roll:Ge,pos:r.position.clone(),home:(Se?W:k).clone()}),restore(ue){ee=ue.placed,Qe=ue.welcomed,jn=ue.riding??!1,ye=ue.yaw,De=ue.pitch,Ge=ue.roll,r.position.copy(ue.pos),k.copy(ue.home)}}}function PS(s,e,t,n,i=()=>!1,r=-.75){const{clamp:o,damp:a,smoothstep:c,lerp:l}=mi,f=1.75*.28,h=1.75*.55,p=1.3,m=r-p,v=r+.24,M=new z(0,Math.max(n(0,0),m),0),x=()=>Math.max(0,r-M.y);let g=!1,S=0;const w=()=>!g&&ee===void 0&&M.y<=m+.001,y=()=>w()&&e.position.y<r;let R=1.62,T=0,C=0,I=-1;const P=new Set,A=new AbortController,N={signal:A.signal};let D=!1,U=0,B=-.15,X=U,W=B,q=0,j=0,oe=0,ce=0,de=0,Ne=0,We=0,se=0,me=!1,ee,te=!1,ye,De=!1;const Ge=()=>document.pointerLockElement===t,qe=()=>te||Ge(),he=()=>P.size>0||me||de>0||ce>0||Math.abs(C)>.001||Math.abs(q)+Math.abs(oe)+Math.abs(j)>.01,Ae=document.createElement("div");Ae.style.cssText="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px #0008;pointer-events:none",Ae.hidden=!0,t.parentElement?.append(Ae);function H(G,Q){if(!Number.isFinite(G)||!Number.isFinite(Q))return;const fe=t.parentElement?.dataset,Ue=.0025*o(Number(fe?.sensitivity)||1,.1,5);X-=G*Ue,W=o(W+Q*Ue*(fe?.invertY==="true"?1:-1),-1.38,1.38)}function ge(){ye&&t.hasPointerCapture(ye.pointerId)&&t.releasePointerCapture(ye.pointerId),ye=void 0,De=!1}function _(){P.clear(),q=j=de=0,(g||w())&&(oe=0),me=!1,te=!1,Ae.hidden=!0,ge(),U=X,B=W,Ke()}function ke(){_(),Ge()&&document.exitPointerLock()}function Se(G,Q){return/^(Key[EWASDCG]|Shift(Left|Right)|Arrow(Up|Down|Left|Right)|Space)$/.test(G)?(Q?P.has(G)||(P.add(G),G==="Space"&&!g&&!w()&&ee===void 0&&(de=.13),G==="KeyE"&&!g&&(me=!0),G==="KeyG"&&!D&&ee===void 0&&!y()&&(g=!g,oe=de=0,g||(ce=Math.max(0,M.y-n(M.x,M.z))))):P.delete(G),!0):!1}window.addEventListener("summer:walk",G=>{const Q=G.detail;if(!Q||Q.captured===!1)return ke();Q.captured===!0&&(te=!0,Ae.hidden=!1),te&&H(Q.dx??0,Q.dy??0),typeof Q.code=="string"&&typeof Q.down=="boolean"&&Se(Q.code,Q.down)},N);const L=G=>G.code||(G.key===" "?"Space":G.key.length===1?"Key"+G.key.toUpperCase():G.key);window.addEventListener("blur",ke,N),window.addEventListener("focusin",G=>{G.target!==t&&ke()},N),window.addEventListener("keydown",G=>{if(!D&&!qe()||G.defaultPrevented||G.isComposing||G.metaKey||G.ctrlKey||G.altKey)return;const Q=G.target===window?document.activeElement:G.target;if(!(Q!==t&&Q!==document.body&&Q!==document.documentElement)){if(G.key==="Tab"||G.key==="Escape"){qe()&&(G.preventDefault(),ke());return}Se(L(G),!0)&&G.preventDefault()}},N),window.addEventListener("keyup",G=>Se(L(G),!1),N),document.addEventListener("pointerlockchange",()=>{if(!Ge())return _();if(!D)return ke();ge(),Ae.hidden=!1},N),document.addEventListener("mousemove",G=>{Ge()&&H(G.movementX,G.movementY)},N),t.addEventListener("pointerdown",G=>{if(!(!D||qe()||!G.isPrimary||G.button!==0||ye)&&(ye=G,t.setPointerCapture(G.pointerId),G.pointerType==="mouse"&&t.requestPointerLock))try{t.requestPointerLock()?.catch(()=>{})}catch{}},N),t.addEventListener("pointermove",G=>{if(!ye||ye.pointerId!==G.pointerId||qe())return;const Q=G.clientX-ye.clientX,fe=G.clientY-ye.clientY;!De&&Math.hypot(Q,fe)<=6||(De=!0,H(Q*1.6,fe*1.6),ye=G)},N),t.addEventListener("lostpointercapture",G=>{ye?.pointerId===G.pointerId&&ge()},N);const re=(G,Q)=>n(G,Q,M.y+R);function k(G,Q){return G*G+Q*Q<=10816&&!i(G,Q,M.y,R)&&re(G,Q)<=M.y+.45}function d(G,Q,fe){if(fe<=M.y||G*G+Q*Q>10816||re(G,Q)>fe||i(G,Q,fe,R)||i(M.x,M.z,M.y,R+fe-M.y))return!1;let Ue=M.y,Xe=fe;for(let tt=0;tt<7;tt++){const Y=(Ue+Xe)*.5;i(G,Q,Y,R)?Ue=Y:Xe=Y}return C-=Xe-M.y,M.y=Xe,!0}function J(G,Q,fe){const Ue=M.x,Xe=M.z;if(k(Ue+G,Xe+Q)||d(Ue+G,Xe+Q,fe)){M.x+=G,M.z+=Q;return}let tt=0,Y=0;for(let ht=0;ht<12;ht++){const Et=ht*Math.PI/6,Qt=Math.cos(Et),It=Math.sin(Et);k(Ue+.13*Qt,Xe+.13*It)||(tt+=Qt,Y+=It)}const ze=tt*tt+Y*Y;if(ze<.01)return;const pe=G*tt+Q*Y;if(pe>0&&pe*pe>.955*ze*(G*G+Q*Q))return;const Pe=Math.max(0,pe)/ze,nt=G-Pe*tt,Qe=Q-Pe*Y;k(Ue+nt,Xe+Qe)?(M.x+=nt,M.z+=Qe):k(Ue+G,Xe)?M.x+=G:k(Ue,Xe+Q)&&(M.z+=Q)}let le=0;function Re(G){if(le-=G,le>0)return;le=.2;const{x:Q,y:fe,z:Ue}=M,Xe=re(Q,Ue);if(!i(Q,Ue,fe,R)&&Xe<=fe+.45)return!g&&!w()&&!he()&&!D&&!qe()&&Math.abs(fe-Xe)>.005&&!i(Q,Ue,fe-.025,R);for(let tt=0;tt<=8;tt+=.2){const Y=tt?24:1;for(let ze=0;ze<Y;ze++){const pe=U+ze*Math.PI*2/Y,Pe=Q+tt*Math.sin(pe),nt=Ue+tt*Math.cos(pe);if(Pe*Pe+nt*nt>10816)continue;const Qe=re(Pe,nt),ht=g||w()||ce>0?Math.max(fe,Qe):Math.max(m,Qe);if(!i(Pe,nt,ht,R)){M.set(Pe,ht,nt),q=oe=j=de=C=0,ce=g?0:Math.max(0,ht-Math.max(Qe,m)),Ke();return}}}}function _e(G,Q){const{x:fe,z:Ue}=M,Xe=M.y-G,tt=R-Q,Y=Math.ceil(Math.max(Math.abs(Xe),Math.abs(Xe+tt))/.18);for(let ze=1;ze<=Y;ze++){if(!i(fe,Ue,G+Xe*ze/Y,Q+tt*ze/Y))continue;let pe=(ze-1)/Y,Pe=ze/Y;for(let nt=0;nt<7;nt++){const Qe=(pe+Pe)*.5;i(fe,Ue,G+Xe*Qe,Q+tt*Qe)?Pe=Qe:pe=Qe}M.y=G+Xe*pe,R=Q+tt*pe,oe=0,Xe<0?ce=0:C=0;break}}function Ke(){e.position.copy(M);const G=C>0&&i(M.x,M.z,M.y,R+C)?0:C;e.position.y+=(ee===void 0?R+G:1.06)+We,e.rotation.set(B+se,U,0,"YXZ");const Q=Number(w())|Number(y())<<1|Number(g)<<2|+(ee!==void 0)<<3;I!==Q&&(I=Q,window.dispatchEvent(new CustomEvent("summer:locomotion",{detail:{swimming:w(),underwater:y(),flying:g,riding:ee!==void 0}})))}Ke();const Be=(G,Q)=>Number(P.has(G))-Number(P.has(Q));function be(G,Q,fe){D&&!Q&&ke(),D=Q,D&&g&&(g=!1,oe=0,ce=Math.max(0,M.y-n(M.x,M.z))),G=o(G,0,.065);const Ue=Be("KeyD","KeyA"),Xe=Be("KeyS","KeyW"),tt=fe?.({position:M,active:D||qe(),interact:me,throttle:-Xe,steer:Ue,dt:G});me=!1;const Y=ee;if(ee=tt,!(tt===void 0&&Re(G))&&!D&&!qe()&&!he()&&!w()&&Y===void 0&&tt===void 0)return;if(tt!==void 0&&(Y===void 0?(U=X=tt,B=W=-.23):(U+=tt-Y,X+=tt-Y)),X+=Be("ArrowLeft","ArrowRight")*2.2*G,W=o(W+Be("ArrowUp","ArrowDown")*1.6*G,-1.38,1.38),U=a(U,X,35,G),B=a(B,W,35,G),se=a(se,0,13,G),tt!==void 0){q=j=oe=ce=de=We=C=0,Ke();return}Y!==void 0&&(R=w()?1.54:1.62);const pe=P.has("ShiftLeft")||P.has("ShiftRight"),Pe=w(),nt=Be("Space","KeyC"),Qe=c(x(),f*.6,h),ht=g||Pe&&(y()||B<-.48)?B:0,Et=nt||-Xe*Math.sin(ht),Qt=Xe*(nt?1:Math.cos(ht)),Rt=(g?pe?15:6:l(pe?5.2:2.25,pe?4:2.5,Qe))/Math.max(1,Math.hypot(Ue,Qt,Et)),Vt=Math.cos(U),Ei=Math.sin(U),ns=g?9:Pe?7:14;q=a(q,(Vt*Ue+Ei*Qt)*Rt,ns,G),j=a(j,(Vt*Qt-Ei*Ue)*Rt,ns,G);const Vn=M.x,Di=M.z,zn=Math.ceil(Math.hypot(q,j)*G/.075),jn=!g&&!Pe&&!ce&&!oe?M.y+.32:M.y;for(let On=0;On<zn;On++)J(q*G/zn,j*G/zn,jn);const An=M.y,Pt=R;let Mn=!1;const en=re(M.x,M.z);if(g){oe=a(oe,Et*Rt,10,G);const On=Math.max(en,m),Ni=An+oe*G;M.y=o(Ni,On,Math.max(70,On)),Ni!==M.y&&(oe=0),R=a(R,1.62,8,G),ce=C=de=0}else if(Pe&&en<=m){const On=r-en,Ni=l(1.54,.48,c(On,p,p+.88)),Ti=An+R>r-.16?.68:.055;oe=a(oe,Et?Et*Rt:Ti,8,G);const O=An+R+oe*G,ie=o(O,en+Ni,v);ie!==O&&(oe=0),M.y=Math.max(en,ie-1.54),R=ie-M.y,ce=C=de=0}else{const On=Math.max(en,m);Pe&&(oe=0),de>0&&ce===0&&!Pe&&(oe=6.8,de=0),de=Math.max(0,de-G),oe<=0&&ce===0&&Math.abs(An-On)<=.45?(M.y=On,Mn=!Pe):(M.y=Math.max(On,An+(oe-12*G)*G),oe=M.y>On?oe-24*G:0),ce=Math.max(0,M.y-On),R=a(R,w()?1.54:1.62,8,G)}_e(An,Pt);const is=An-M.y;Mn&&Math.abs(is)>.12&&(C+=is),C=a(o(C,-.35,.35),0,16,G);const ci=Math.hypot(M.x-Vn,M.z-Di);if(g||w()||ce>0)S=0;else{S+=ci;const On=pe?1.12:.76;S>=On&&(S%=On,window.dispatchEvent(new CustomEvent("summer:step",{detail:{wet:x()>.02,sprint:pe}})))}Ne+=ci;const Ln=g||ce>0?0:Math.min(1,ci/Math.max(1e-5,G*5.2));T+=G*2.3+ci*.85;const Gn=(Math.sin(T)*.02+Math.sin(T*.57)*.014)*c(M.y+R-r,.04,.22);We=a(We,w()?Gn:Math.sin(5*Ne)*.035*Ln,18,G),Ke()}function Ze(){return{position:M.toArray(),eye:R,stroke:T,stepOffset:C,yaw:U,pitch:B,targetYaw:X,targetPitch:W,distance:Ne,bob:We,kick:se,vx:q,vz:j,vy:oe,lift:ce,jump:de,nativeCapture:te,playing:D,rideHeading:ee,flight:g,keys:[...P]}}function Z(G){M.fromArray(G.position),g=G.flight??!1,le=S=0,R=G.eye??1.62,T=G.stroke??0,C=G.stepOffset??0,{yaw:U,pitch:B,targetYaw:X,targetPitch:W,distance:Ne,bob:We,kick:se,vx:q,vz:j,vy:oe,lift:ce,jump:de,nativeCapture:te,playing:D,rideHeading:ee}=G,P.clear();for(const Q of G.keys)P.add(Q);Ae.hidden=!qe(),Ke()}function ve(){g=me=!1,S=0,ee=void 0,P.clear(),q=j=oe=ce=de=Ne=C=We=se=T=0,M.set(0,Math.max(n(0,0),m),0),U=X=0,B=W=-.15,R=w()?1.54:1.62,le=0,Re(0),Ke()}return{position:M,update:be,captured:qe,walking:he,swimming:w,waterDepth:x,underwater:y,flying:()=>g,riding:()=>ee!==void 0,snapshot:Ze,restore:Z,reset:ve,cast(){D&&(se=.019)},dispose(G=!1){A.abort(),ge(),!G&&Ge()&&document.exitPointerLock(),Ae.remove()}}}const{sin:$o,cos:Dh,PI:ic,hypot:Nh}=Math,{clamp:LS}=mi;function Dl(s){const e=typeof s=="object"&&s?s:{},t=(n,i,r,o)=>typeof n=="number"&&Number.isFinite(n)?LS(n,i,r):o;return{layout:e.layout==="slalom"||e.layout==="circuit"?e.layout:"sprint",count:Math.round(t(e.count,3,16,7)),seconds:t(e.seconds,0,120,0),radius:t(e.radius,.7,2.5,1.4)}}function IS(s,e,t,n,i,r){const{count:o,layout:a,radius:c}=s,l=Array.from({length:o+1},()=>new z),f=(v,M)=>v*v+M*M<1e4&&e(v,M)>n+.14&&!t(v,M),h=[[0,0],[0,7],[-7,4],[9,8],[-3,17],[19,3],[-19,13],[0,26]];function p(v,M,x,g){if(!f(v,M))return!1;l[0].set(v,e(v,M),M);for(let S=1;S<=o;S++){const w=a==="circuit"?(S-1)*2*ic/o:a==="slalom"?S===1?0:S%2?-.58:.58:.37*$o((S-1)*1.2),y=$o(x+w),R=Dh(x+w),T=l[S-1],C=S===1&&a!=="circuit"?4:g,I=l[S].set(T.x+C*y,0,T.z+C*R);if(!f(I.x,I.z))return!1;I.y=e(I.x,I.z);for(const A of[-c,c]){const N=I.x+R*A,D=I.z-y*A;if(!f(N,D)||Math.abs(e(N,D)-I.y)>.8)return!1}let P=T.y;for(let A=.21;A<C;A+=.21){const N=T.x+A*y,D=T.z+A*R,U=e(N,D);if(Math.abs(U-P)>.31||U<=n+.14||t(N,D))return!1;P=U}}return!0}const m=Math.atan2(r.x,r.z);for(const v of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8])for(const M of[5.6,4.3,3.5])if(p(i.x,i.z,m+v*ic/8,M))return l;h.sort(([v,M],[x,g])=>Nh(v-i.x,M-i.z)-Nh(x-i.x,g-i.z));for(const v of[5.6,4.3,3.5])for(const[M,x]of h)for(let g=0;g<16;g++)if(p(M,x,ic*.5+g*ic/8,v))return l;return[]}function DS(s,e,t,n,i,r=()=>!1,o=-.75){const a=t.parentElement,c=()=>a.hasAttribute("data-rowing")||a.hasAttribute("data-riding"),l=()=>a.hasAttribute("data-hand"),f=new it;f.name="Sun run";const h=new Pn({color:16755991}),p=new Pn({color:16776160}),m=new Pn({color:16772785,transparent:!0,opacity:.48,depthWrite:!1}),v=new Pn({color:16762698,transparent:!0,opacity:.26,depthWrite:!1}),M=new ea(1,.055,8,56),x=new ea(.97,.019,6,56),g=new ea(1,.108,6,56),S=new Mc(1),w=new it;w.add(new ct(M,h),new ct(x,p),new ct(g,v));const y=new ct(M,m),R=new it;for(const be of[!0,!1]){const Ze=new ct(S,p);Ze.scale.set(be?.105:.25,be?.32:.085,.1),R.add(Ze)}w.add(R);const T=new gn,C=new ts(S,p,26);C.frustumCulled=!1;const I=new ts(S,h,9);I.frustumCulled=!1,f.add(w,y,C,I);const P=document.createElement("div");P.style.cssText="position:absolute;top:5%;left:50%;transform:translateX(-50%);text-align:center;color:#fffdf6;font:550 14px/1.3 -apple-system,system-ui,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none;text-shadow:0 1px 4px #241d1370;white-space:nowrap";const A=document.createElement("div");A.style.cssText="display:inline-flex;gap:14px;padding:8px 16px;align-items:center;border-radius:22px;background:#17150f9e;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px #ffffff22";const N=document.createElement("span"),D=document.createElement("span");N.style.color="#ffe095",A.append(N,D);const U=document.createElement("div");U.style.cssText="margin-top:8px;font-size:13px;text-shadow:0 1px 5px #000,0 0 12px #0009",P.append(A,U);let B;function X(){if(!(document.hidden||!window.AudioContext))try{B??=new AudioContext,B.state==="suspended"&&B.resume().catch(()=>{})}catch{}}function W(be,Ze=0){if(!B||B.state!=="running")return;const Z=B.currentTime+Ze,ve=B.createOscillator(),G=B.createGain();ve.frequency.value=329.63*2**(be/12),G.gain.setValueAtTime(1e-4,Z),G.gain.exponentialRampToValueAtTime(.085,Z+.009),G.gain.exponentialRampToValueAtTime(1e-4,Z+.42),ve.connect(G),G.connect(B.destination),ve.onended=()=>{ve.disconnect(),G.disconnect()},ve.start(Z),ve.stop(Z+.43)}let q=Dl(!0),j,oe=!1,ce=0;const de=be=>a.toggleAttribute("data-racing",be);let Ne=[],We="idle",se="",me=0,ee=0,te=0,ye=-10,De=0,Ge;const qe=be=>Math.max(0,be).toFixed(2)+"s",he={sprint:"Sun sprint",slalom:"Sun slalom",circuit:"Sun circuit"},Ae=new z,H=new z;function ge(be,Ze){const Z=Ne[Ze-1],ve=Ne[Ze];be.position.copy(ve),be.position.y+=Math.max(1.1,q.radius),be.rotation.y=Math.atan2(Z.x-ve.x,Z.z-ve.z),be.scale.setScalar(q.radius)}function _(){const be=Ne[De],Ze=Ne[De+1];ge(w,De+1),y.visible=De+1<q.count,y.visible&&ge(y,De+2);for(let Z=0;Z<I.count;Z++)H.lerpVectors(be,Ze,(Z+1)/(I.count+1)),T.position.set(H.x,i(H.x,H.z)+.15,H.z),T.rotation.set(0,w.rotation.y,0),T.scale.set(.045,.06,.135),T.updateMatrix(),I.setMatrixAt(Z,T.matrix);I.instanceMatrix.needsUpdate=!0}function ke(){if(!(!Ne.length||c()||l())){if(oe){const[be,Ze]=Ne,Z=Math.atan2(be.x-Ze.x,be.z-Ze.z);n.restore({...n.snapshot(),position:be.toArray(),yaw:Z,targetYaw:Z,pitch:-.12,targetPitch:-.12,vx:0,vy:0,vz:0,jump:0,lift:0,stepOffset:0,bob:0,kick:0,eye:1.62,flight:!1,rideHeading:void 0})}Se()}}function Se(){We="ready",ee=De=te=0,ye=-10,w.visible=I.visible=!0,C.visible=!1,_(),de(!1),D.style.color="white",N.textContent=he[q.layout],D.textContent="Run through the gold ring to start",U.textContent=""}function L(){Ge?.abort(),Ge=void 0,f.removeFromParent(),P.remove(),de(!1),We="idle",Ne=[],j=void 0,De=ee=me=0}function re(be,Ze){if(j=be,q=Dl(be),e.getWorldDirection(Ae),Ne=Ze??IS(q,i,r,o,n.position,Ae),a.append(P),te=0,!Ne.length){We="blocked",de(!1),f.removeFromParent(),N.textContent="No clear route",D.textContent="Try fewer rings",U.textContent="";return}se="summer.run."+JSON.stringify([q,Ne.map(G=>[G.x.toFixed(1),G.z.toFixed(1)])]);try{me=Number(da.getItem(se))||0}catch{me=0}if(f.parent||s.add(f),Se(),Ge)return;Ge=new AbortController;const{signal:Z}=Ge,ve=()=>{(oe||We!=="ready")&&ke()};window.addEventListener("keydown",G=>{G.repeat||G.isComposing||G.ctrlKey||G.altKey||G.metaKey||G.defaultPrevented||G.target instanceof HTMLElement&&G.target.matches("textarea,input,[contenteditable=true]")||!oe&&!n.captured()||(X(),G.code==="KeyR"&&ve())},{signal:Z}),window.addEventListener("summer:walk",G=>{const Q=G.detail;Q?.code==="KeyR"&&Q.down&&ve(),Q?.down&&X()},{signal:Z}),window.addEventListener("summer:restart",ke,{signal:Z}),t.addEventListener("pointerdown",X,{signal:Z})}function k(be){We=be?"expired":"finished",ce=te,de(!1),w.visible=y.visible=I.visible=!1;const Ze=!be&&(!me||ee<me);if(Ze){me=ee;try{da.setItem(se,String(me))}catch{}}N.textContent=be?"Time up":Ze?"Personal best":"Finished",D.textContent=qe(ee),U.textContent=(me&&!Ze?"Best "+qe(me)+" · ":"")+"R to retry",be?(W(3),W(-2,.15)):(W(12,.09),W(16,.19),W(19,.3),W(24,.46))}function d(be,Ze){return be.layout===Ze.layout&&be.count===Ze.count&&be.seconds===Ze.seconds&&be.radius===Ze.radius}function J(be){return be.length&&be.every((Ze,Z)=>{if(r(Ze.x,Ze.z))return!1;if(Z===0)return!0;for(let ve=.05;ve<1;ve+=.05)if(H.lerpVectors(be[Z-1],Ze,ve),r(H.x,H.z))return!1;return!0})}function le(){if(Ne.length)return{rules:q,route:Ne,phase:We,index:De,elapsed:ee,time:te,finishedAt:ce,progress:N.textContent,guide:U.textContent}}function Re(be,Ze){if(d(Dl(Ze),be.rules)){if(!J(be.route))return re(Ze);Ne!==be.route&&re(Ze,be.route),{phase:We,index:De,elapsed:ee,time:te,finishedAt:ce}=be,We==="running"?(de(!0),N.textContent=be.progress,_()):(We==="finished"||We==="expired")&&(w.visible=y.visible=I.visible=!1,N.textContent=be.progress,D.textContent=qe(ee),U.textContent=be.guide)}}function _e(be,Ze,Z=!1){const ve=Z!==oe;if(oe=Z,!Ze){We!=="idle"&&L();return}if(j!==Ze){const fe=Dl(Ze);d(fe,q)&&J(Ne)?j=Ze:re(Ze)}te+=be;const G=l()||c()||!oe&&(n.flying()||n.swimming());if(We==="blocked"){P.hidden=G||te>5;return}if(ve){if(oe&&!c())ke();else if(Se(),!oe&&!be)return}if(G){P.hidden=!0,We==="running"&&!l()&&Se(),de(!1);return}if((We==="expired"||We==="finished")&&!oe&&te-ce>5&&(Se(),te=12),We==="running"&&!a.hasAttribute("data-racing")&&de(!0),P.hidden=!1,We==="running"||We==="ready"){if(R.rotation.z=te*.84,R.position.y=.09*$o(te*3),v.opacity=.23+.08*Dh(te*4),We==="running"){ee+=be;const ze=q.seconds-ee;if(D.textContent=qe(q.seconds?ze:ee),D.style.color=q.seconds&&ze<3?"#ffb99b":"white",q.seconds&&ze<=0){k(!0);return}}const fe=Ne[De+1],Ue=fe.x-n.position.x,Xe=fe.z-n.position.z,tt=Nh(Ue,Xe);e.getWorldDirection(Ae);const Y=Math.atan2(Ae.x*Xe-Ae.z*Ue,Ae.x*Ue+Ae.z*Xe);We==="ready"&&!oe&&te>9&&(tt>6||Math.abs(Y)>1)&&(P.hidden=!0),Math.abs(Y)>.78?U.textContent=Y<0?"← Turn left":"Turn right →":We==="running"?U.textContent="Shift to sprint · R to retry":U.textContent="WASD to move · Shift to sprint"+(me?" · Best "+qe(me):""),tt<=q.radius*.92&&Math.abs(n.position.y-fe.y)<1.6&&(ye=te,C.position.copy(w.position),C.rotation.copy(w.rotation),W([0,2,4,7,9,12,14,16][De%8]),n.cast(),We="running",de(!0),N.textContent=++De+" / "+q.count,D.textContent=qe(q.seconds?q.seconds-ee:ee),De===q.count?k(!1):_())}const Q=te-ye;if(C.visible=Q<.54,C.visible){const fe=Q/.54;for(let Ue=0;Ue<C.count;Ue++){const Xe=Ue*ic*2/C.count,tt=q.radius*(.8+fe*(.8+.3*$o(Ue*3)));T.position.set(Dh(Xe)*tt,$o(Xe)*tt-fe*fe*.7,$o(Ue)*fe),T.rotation.set(fe,Xe,Xe+fe),T.scale.set(.17,.035,.06).multiplyScalar(1-fe),T.updateMatrix(),C.setMatrixAt(Ue,T.matrix)}C.instanceMatrix.needsUpdate=!0}}function Ke(){L(),B&&B.close().catch(()=>{}),C.dispose(),I.dispose();for(const be of[M,x,g,S,p,h,m,v])be.dispose()}function Be(){return{phase:We,gate:De,total:q.count,elapsed:ee,best:me}}return{update:_e,state:Be,save:le,resume:Re,dispose:Ke}}const Qa=new z;function qi(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Qa.copy(e),Qa[n]=0,Qa.normalize();const l=.5*o/(o+a),f=1-Qa.angleTo(s)/c;return Math.sign(Qa[t])===1?f*l:a/(o+a)+l+l*(1-f)}class NS extends ur{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,v=new z,M=.5/i;for(let x=0,g=0;x<f.length;x+=3,g+=2)switch(a.fromArray(f,x),c.copy(a),c.x-=Math.sign(c.x)*M,c.y-=Math.sign(c.y)*M,c.z-=Math.sign(c.z)*M,c.normalize(),f[x+0]=l.x*Math.sign(a.x)+c.x*r,f[x+1]=l.y*Math.sign(a.y)+c.y*r,f[x+2]=l.z*Math.sign(a.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/m)){case 0:v.set(1,0,0),p[g+0]=qi(v,c,"z","y",r,n),p[g+1]=1-qi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),p[g+0]=1-qi(v,c,"z","y",r,n),p[g+1]=1-qi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),p[g+0]=1-qi(v,c,"x","z",r,e),p[g+1]=qi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[g+0]=1-qi(v,c,"x","z",r,e),p[g+1]=1-qi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[g+0]=1-qi(v,c,"x","y",r,e),p[g+1]=1-qi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),p[g+0]=qi(v,c,"x","y",r,e),p[g+1]=1-qi(v,c,"y","x",r,t);break}}}const um={fieldstone:2,plaster:2,planks:2,rooftiles:2.6,brick:2,metal:1,concrete:2,paving:1.96},Uh=Math.PI/180;function US([s,e,t,n,i,r,o,a,c=0],l){const f=s==="box",h=f?new NS(i,r,o,1,Math.min(.035,.08*Math.min(i,r,o))):(s==="ball"?new ao(.5,20,12):new es(s==="cone"?0:.5,.5,1,24)).scale(i,r,o).toNonIndexed(),{position:p,normal:m,uv:v}=h.attributes,M=new ft(/^#[0-9a-f]{6}$/i.test(a)?a:"#ffffff"),x=new Float32Array(p.count*3),g=Math.max(1,Math.round(Math.PI*(i+o)*.5/l));for(let S=0;S<p.count;S++){let w=v.getX(S),y=v.getY(S);if(f){const T=Math.floor(S*3/p.count),C=T===0?o:i,I=T===1?o:r;w*=C/l,y*=I/l,a==="planks"&&I>C&&([w,y]=[y,-w])}else s!=="ball"&&Math.abs(m.getY(S))>.9999?(w*=i/l,y*=o/l):(w*=g,y*=r/l);v.setXY(S,w+e*.317,y+n*.413);const R=.88+.12*(p.getY(S)/r+.5);x[3*S]=M.r*R,x[3*S+1]=M.g*R,x[3*S+2]=M.b*R}return h.setAttribute("color",new Sn(x,3)),h.clearGroups(),h.rotateY(c*Uh).translate(e,t,n)}function kS(s){const e=new it;e.name="prop";const t=s.slice().sort((i,r)=>i[2]-r[2]),n=Math.max(1,Math.ceil(t.length/6));for(let i=0;i<t.length;i+=n){const r=new it;r.name="Part "+(e.children.length+1);const o=new Map;for(const a of t.slice(i,i+n)){const c=Object.hasOwn(um,a[7])?a[7]:"paint",l=o.get(c)??[];l.push(US(a,c==="paint"?1:um[c])),o.set(c,l)}for(const[a,c]of o){const l=a==="paint"?new Yn({roughness:.7}):cS(a);l.vertexColors=!0;const f=new ct(c.length===1?c[0]:ew(c),l);f.name=a,f.castShadow=f.receiveShadow=!0,r.add(f)}e.add(r)}return kh.delete(s),e}function FS(s){let e=0;const t=[];for(const[n,i,r,o,a,c,l,,f=0,h]of s){const p=r-c*.5;e=Math.max(e,Math.hypot(i,o)+Math.hypot(a,l)*.5),h!==!1&&t.push({x:i,y:r,z:o,h:c,bottom:p,a:a*.5,b:l*.5,box:n==="box",shape:n,sin:Math.sin(f*Uh),cos:Math.cos(f*Uh)})}return{radius:e,bodies:t}}const kh=new WeakMap;function vg(s){let e=kh.get(s);return e||(e=FS(s),kh.set(s,e)),e}function zS(s){return vg(s).radius}function OS(s,e,t,n,i=0,r=1.62){for(const o of vg(s).bodies){const a=i+r+.1,c=i+.005;if(o.bottom>=a||o.bottom+o.h<=c)continue;let l=1;if(o.shape==="cone"&&(l-=Math.max(0,c-o.bottom)/o.h),o.shape==="ball"){const S=Math.max(0,c-o.y,o.y-a)*2/o.h;l=Math.sqrt(Math.max(0,1-S*S))}const f=e-o.x,h=t-o.z,{sin:p,cos:m}=o,v=o.a*l,M=o.b*l,x=Math.abs(f*m-h*p),g=Math.abs(f*p+h*m);if(!(x>v+n||g>M+n)){if(o.box){if(x<=v&&g<=M||Math.max(0,x-v)**2+Math.max(0,g-M)**2<n*n)return!0}else if(v===M){if(x*x+g*g<=(v+n)**2)return!0}else if((x/(v+n))**2+(g/(M+n))**2<=1)return!0}}return!1}function BS(s,e,t,n,i=-.75,r){const o=lS(),a=new Map;new z,new z,new z,new z,new z;const c=new ly;c.camera=e;let l;const f=()=>{};window.addEventListener("summer:terrain-ready",f),s.addEventListener("childadded",f),s.addEventListener("childremoved",f);function h(x,g,S,w,y=!1){let R=1/0,T=-1/0;const C=y?12:2;for(let A=-C;A<=C;A++){const N=2.76*A/C;for(let D=-C;D<=C;D++){const U=2.15*D/C,B=t(x+w*N+S*U,g-S*N+w*U);R=Math.min(R,B),T=Math.max(T,B)}}const I=t(x+3.14*S,g+3.14*w),P=Math.max(I,T-.2);return{lo:R,hi:T,entry:I,base:P}}function p(x,g,S=g){}function m(x){x.removeFromParent(),x.traverse(g=>{if(g instanceof ct){g.geometry.dispose();for(const S of[g.material].flat())S.dispose()}})}function v(x,g,S,w){if(x!=="bridge"&&x!=="house"&&x!=="tower")return{y:x==="water"||x==="boat"?i:t(g,S),depth:0,drop:0};const y=Math.sin(w),R=Math.cos(w),{lo:T,hi:C,base:I,entry:P}=h(g,S,y,R,!0);let A=I,N=T;if(x==="bridge"){const D=[-5,5].map(U=>t(g+U*y,S+U*R));A=Math.max(i+.06,...D.map(U=>U-.11)),N=Math.min(...D);for(const U of[-1.48,1.48])for(const B of[-5.39,-4.61,4.61,5.39])N=Math.min(N,t(g+U*R+B*y,S-U*y+B*R))}else x==="tower"&&(A=Math.max(t(g,S),C-.5));return{y:A,depth:A-N,drop:I-P}}function M(x=[],g=!0){if(!Array.isArray(x))return;const S=new Set;for(const y of x){if(!(y?.kind==="prop"?Array.isArray(y.pieces)&&y.pieces.length&&y.pieces.every(T=>Array.isArray(T)&&["box","ball","cylinder","cone"].includes(T[0])&&T.length>=8&&T.slice(1,7).every(Number.isFinite)&&Math.min(T[4],T[5],T[6])>0&&typeof T[7]=="string"&&Number.isFinite(T[8]??0)):["house","tower","bridge"].includes(y?.kind))||!y.id||S.has(y.id)||![y.x,y.z,y.yaw??0].every(Number.isFinite))throw new Error("Incomplete build in level. Kept the current world.");S.add(y.id)}const w=new Set(a.keys());for(const y of x){w.delete(y.id);const R=JSON.stringify(y),T=a.get(y.id);if(T?.key===R)continue;const C=JSON.stringify([y.kind,y.x,y.z,y.yaw,y.color,y.pieces,y.anchor]);if(T?.structure===C){ES(T.group,y.style,y.finishes),Object.assign(T.group.userData,{style:y.style,finishes:y.finishes}),g&&n.build(T.group),T.key=R;continue}const{x:I,z:P}=y,A=y.yaw??0,N=y.kind==="prop"?y.pieces:void 0,{y:D,depth:U,drop:B}=v(N&&y.anchor==="water"?"water":y.kind,I,P,A),X=N?kS(N):TS(y.kind,y.color,y.style,y.finishes,U,B);X.userData.summerPart=y.kind,X.userData.summerLevelId=y.id,Object.assign(X.userData,{style:y.style,finishes:y.finishes,stepDrop:B}),N&&(X.userData.pieces=N,X.userData.radius=Math.max(.6,zS(N)+.28)),X.position.set(I,D,P),X.rotation.y=A,T&&m(T.group),s.add(X),a.set(y.id,{key:R,structure:C,group:X}),g&&n.build(X)}for(const y of w)m(a.get(y).group),a.delete(y)}return{sync:M,look:p,foundation:v,target:()=>l,baseHeight:(x,g,S,w=0)=>v(x,g,S,w).y,ids:()=>[...a.keys()],object:x=>a.get(x)?.group,floor(x,g,S){let w;for(const{group:y}of a.values()){const R=x-y.position.x,T=g-y.position.z;if(R*R+T*T>36)continue;const C=Math.sin(y.rotation.y),I=Math.cos(y.rotation.y),P=S===void 0?void 0:S-y.position.y,A=SS(y.name,R*I-T*C,R*C+T*I,y.userData.stepDrop,P);A!==void 0&&(w=Math.max(w??-1/0,y.position.y+A))}return w},update(x){let g=!1;for(const{group:S}of a.values())MS(S,e.position,x)&&(g=!0);return g},blocks(x,g,S,w){for(const{group:y}of a.values()){const R=x-y.position.x,T=g-y.position.z;if(R*R+T*T>(y.userData.radius??6)**2)continue;const C=Math.sin(y.rotation.y),I=Math.cos(y.rotation.y),P=S===void 0?void 0:S-y.position.y;if(y.userData.pieces){if(OS(y.userData.pieces,R*I-T*C,R*C+T*I,.28,P,w))return!0}else if(wS(y.name,R*I-T*C,R*C+T*I,.28,y,P,w))return!0}return!1},dispose(){o(),window.removeEventListener("summer:terrain-ready",f),s.removeEventListener("childadded",f),s.removeEventListener("childremoved",f);for(const{group:x}of a.values())m(x)}}}const HS="Untitled Game",VS=!1,GS=!1,WS="day",XS=[],qS={name:HS,rings:VS,swing:GS,mood:WS,builds:XS};document.documentElement.dataset.summerSketch="true";const{view:Cn,part:pi,commit:hm,current:dm}=QM(),{scene:ai,renderer:Kr,canvas:Rr,camera:yi}=Cn,Nl=pi("sound",RS,Rr.parentElement),Wo="levels/main.level.json",pm=Ww;if(pm!==null){let s=function(o,a){t.setMode(a&&!1),t.update(o),Nl.update(a,!0),n.update(Cn.time+=o,o,a||!n.building())},e=function(o){if(!dm())return;Cn.frame=requestAnimationFrame(e);const a=i.getMode()==="play",c=Math.min(.06,(o-r)/1e3);r=o,a||s(c,!1),i.tick(c,l=>s(l,a))};const t=pi("game",Yw,pm,Cn),n=pi("gameCompanion",fm,ai,yi,void 0,void 0,!1);Cn.ground=()=>0,Cn.collisions=()=>!1,Kr.shadowMap.enabled=Kr.shadowMap.autoUpdate=!0,Uw(Kr);const i=hm(void 0,{activeScene:Wo,getState:()=>({game:t.state(),eye:yi.position.toArray(),direction:yi.getWorldDirection(new z).toArray()}),setMode(o){o==="play"&&t.testing()?t.restart():t.setMode(o==="play"),Nl.update(o==="play",!0)},loadScene(){}},n.build,s);let r=performance.now();e(r)}else{let s=function(A=!1){const N=S.builds??[],D=N.map(B=>`${B.id}:${B.kind}:${B.x}:${B.z}:${B.y??0}`).join("|");if(!A&&y.level===S&&y.signature===D)return;y.level=S,y.signature=D;const U={};S.irrigation=U;for(const B of N)if(B.kind==="plot"&&B.x!==void 0&&B.z!==void 0){const W=Math.hypot(B.x,B.z)<30&&Math.abs((B.y??0)-w)<5;U[B.id]=W;const q=p.object(B.id);q&&(q.traverse(j=>{j.userData&&j.userData.waterDrop&&(j.userData.waterDrop.visible=W),j.userData&&j.userData.glowMat&&(j.material.opacity=W?1:.7,j.material.needsUpdate=!0)}),B.watered=W)}},e=function(){return{player:m.snapshot(),boat:l.snapshot(),rowing:f.snapshot(),relay:M.save(),race:v.save()}},t=function(A){l.restore(A.boat),f.restore(A.rowing);const N=A.relay&&!S.swing?A.relay.home:A.player;m.restore({...N,keys:[],playing:!1,nativeCapture:Cn.nativeCapture}),S.swing&&A.relay&&M.resume(A.relay),!S.swing&&S.rings&&A.race&&v.resume(A.race,S.rings)},n=function(A,N){const D=Cn.time+=A;m.update(A,N,l.control),M.update(A,N,S.swing),p.update(A)&&(Kr.shadowMap.needsUpdate=!0),p.look(D,N||m.captured()||m.walking(),m.captured()),g.update(N),Nl.update(N),v.update(A,!S.swing&&S.rings,N),r.update(D),a.update(D),h.update(D,A,N),l.update(D,N),f.update(D,A,N,m.position,S.rowing),x.update(N,S.mood),o.update(yi.position),c.update(D),s()},i=function(A){if(!dm())return;Cn.frame=requestAnimationFrame(i);const N=T.getMode()==="play";if(!N&&!m.captured()&&!m.walking()&&A>P&&A-P<32.333333333333336)return;const D=Math.min(.06,(A-P)/1e3);P=A,N||n(D,!1),T.tick(D,U=>n(U,!0))};Cn.parts.has("game")&&(yi.copy(new ri(68,yi.aspect,.08,1200),!1),ai.background=ai.environment=ai.fog=null);const r=pi("mountains",tS,ai),o=pi("valley",$w,ai,Kr),a=pi("grass",pS,ai,o.ground),c=pi("water",nS,ai,Kr,yi),l=pi("boat",uS,ai,c.level,Rr.parentElement,o.ground,Cn.blocks),f=pi("rowingChallenge",rS,ai,Rr.parentElement,c.level,l),h=pi("summer",fm,ai,yi,o.ground,o.avoidance),p=pi("site",BS,ai,yi,o.ground,h,c.level,o.clearSite);Cn.ground=(A,N,D)=>p.floor(A,N,D)??o.ground(A,N);const m=pi("player",PS,ai,yi,Rr,Cn.support,Cn.blocks,c.level),v=pi("pulse",DS,ai,yi,Rr,m,Cn.support,Cn.blocks,c.level),M=pi("swing",_S,ai,yi,Rr,m),x=pi("direction",xS,ai,Rr),g=pi("hand",AS,ai,yi,Rr,p,Cn.place,Cn.finish);let S=qS;const w=-.75;p.sync(S.builds,!1);const y={level:void 0,signature:""};s(!0);let R;Cn.bridge?.getMode()==="play"&&(R=e());const T=hm(m,{activeScene:Wo,getState:()=>({swimming:m.swimming(),underwater:m.underwater(),flying:m.flying(),swing:M.state(),mood:x.state(),rowing:f.state(),race:v.state(),player:m.position.toArray(),boat:l.state(),rings:S.rings,builds:p.ids(),eye:yi.position.toArray(),direction:yi.getWorldDirection(new z).toArray(),target:p.target()}),setMode(A){const N=A==="play";Nl.update(N),g.update(N),N&&(R&&(v.update(0,!S.swing&&S.rings,!1),M.update(0,!1,S.swing)),R??=e(),l.reset(),f.reset(),m.reset()),v.update(0,!S.swing&&S.rings,N),M.update(0,N,S.swing),N||(m.update(0,!1),R&&(t(R),R=void 0),p.look(Cn.time,!1))},loadScene:I},h.build,n),C=new AbortController;window.addEventListener("summer:water-plot",()=>{const A=S.builds?.filter(N=>N.kind==="plot")??[];for(const N of A){S.irrigation||(S.irrigation={}),S.irrigation[N.id]=!0;const D=p.object(N.id);D&&D.traverse(U=>{U instanceof ct&&(U.userData&&U.userData.glowMat&&(U.userData.glowMat.opacity=1),U.material&&(U.material.needsUpdate=!0))})}},{signal:C.signal});async function I(A){const N=++Cn.levelVersion;if(A.replace(/^\.\//,"")!==Wo)throw new Error("Unknown level "+A);const D=await fetch("./"+Wo,{cache:"no-store"});if(!D.ok)throw new Error("Cannot load "+Wo);const U=await D.json();if(N===Cn.levelVersion){if(!Array.isArray(U?.builds))throw new Error("Incomplete level. Kept the current world.");if(Cn.options.loadScene!==I)return Cn.options.loadScene?.(Wo);p.sync(U.builds),Kr.shadowMap.needsUpdate=!0,S=U,s(!0)}}let P=performance.now();i(P)}document.querySelector("#summer-loader")?.remove();const YS=document.getElementById("loader-overlay"),jS=document.getElementById("loader-percent");document.getElementById("loader-subtext");const $S=document.getElementById("loader-progress-fill");setTimeout(()=>{YS.classList.add("is-hidden")},1e3);let ec=0;const KS=setInterval(()=>{ec+=Math.random()*15,ec>=95&&(ec=95,clearInterval(KS)),jS.textContent=Math.round(ec)+"%",$S.style.width=ec+"%"},200);
